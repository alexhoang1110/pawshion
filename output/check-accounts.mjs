import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { database } from '../lib/server/database.ts';
import { nextBoxDates, annualEndDate } from '../data/account.ts';

const base = process.env.PAWSHION_TEST_URL || 'http://localhost:3000';
const run = randomUUID();
const email = `account-test-${run}@example.com`;
const secondEmail = `account-other-${run}@example.com`;
const password = 'Test-only-Pawshion-2908';
function client() {
  let cookie = '';
  return async (body, expected = 200, headers = {}) => {
    const response = await fetch(base + '/api/account', { method: body ? 'POST' : 'GET', headers: { ...(body ? { 'Content-Type': 'application/json', Origin: base } : {}), ...(cookie ? { Cookie: cookie } : {}), ...headers }, ...(body ? { body: JSON.stringify(body) } : {}) });
    const data = await response.json();
    assert.equal(response.status, expected, JSON.stringify(data));
    const setCookie = response.headers.get('set-cookie');
    if (setCookie) { cookie = setCookie.split(';')[0]; if(data.account) assert.ok(setCookie.includes('HttpOnly')); }
    return data;
  };
}
const user = client(), other = client();
const pet = { name: 'Annie', animal: 'Dog', breed: 'Beagle', birthday: '2021-05-17', chest: 48 };
let accountId;
try {
  assert.equal((await user()).account, null);
  await user({action:'savePet',pet},401);
  let result = await user({action:'register',name:'Customer A',email,password});
  accountId = result.account.id;
  assert.equal(result.account.membership.tier,'member');
  assert.equal(result.account.pets.length,0);
  await user({action:'savePet',pet:{...pet,birthday:'2021-02-31'}},400);
  await user({action:'savePet',pet:{...pet,breed:'British Shorthair'}},400);
  const order = {action:'order',requestKey:randomUUID(),items:[{productId:'8',quantity:2,price:1}],pet,shipping:{address:'Test address - not a real shipment',phone:'0901234567'}};
  await user({...order,items:[{productId:'1',quantity:1}]},400);
  assert.equal((await user()).account.pets.length,0,'invalid order should not save pet');
  result = await user(order);
  assert.equal(result.account.pets.length,1);
  assert.equal(result.account.pets[0].name,'Annie');
  assert.equal(result.account.pets[0].breed,'Beagle');
  assert.equal(result.account.orders[0].total,278000,'server must ignore submitted price');
  const petId = result.account.pets[0].id;
  const originalOrder = result.orderId;
  result = await user(order);
  assert.equal(result.orderId,originalOrder);
  assert.equal(result.account.orders.length,1,'retry should not duplicate');
  await other({action:'register',name:'Other account',email:secondEmail,password});
  await other({action:'activePet',petId},404);
  await other({action:'savePet',pet:{...pet,id:petId}},404);
  await other({action:'requestGold',petId},400);
  await user({action:'activePet',petId},403,{Origin:'https://another-site.example'});
  await user({action:'logout'});
  assert.equal((await user()).account,null);
  await user({action:'login',email,password:'incorrect-password'},401);
  result = await user({action:'login',email,password});
  assert.equal(result.account.activePetId,petId);
  assert.equal(result.account.pets[0].name,'Annie');
  result = await user({action:'requestGold',petId});
  assert.equal(result.account.membership.status,'pending');
  assert.equal(result.account.membership.tier,'member');
  assert.equal(result.account.boxes.length,0,'unpaid requests cannot activate Gold');
  const confirmation = spawnSync(process.execPath,['scripts/confirm-gold.mjs',email,`test-payment-${run}`,'699000'],{encoding:'utf8'});
  assert.equal(confirmation.status,0,confirmation.stderr);
  result = await user();
  assert.equal(result.account.membership.status,'active');
  assert.equal(result.account.membership.tier,'gold');
  assert.equal(result.account.boxes.length,3);
  assert.deepEqual(result.account.boxes.map(b=>b.occasion).sort(),['Birthday','Christmas','New Year']);
  await user({action:'savePet',pet:{...pet,id:petId,birthday:'2021-07-20'}},400);
  await user({action:'requestGold',petId},400);
  const duplicate = spawnSync(process.execPath,['scripts/confirm-gold.mjs',email,`test-payment-${run}`,'699000'],{encoding:'utf8'});
  assert.notEqual(duplicate.status,0);
  assert.equal((await user()).account.boxes.length,3);
  for (const birthday of ['2020-02-29','2021-12-25','2021-01-01']) {
    for (const start of ['2026-11-10','2027-01-01','2028-02-29']) {
      const events=nextBoxDates(birthday,start,annualEndDate(start));
      assert.equal(events.length,3,JSON.stringify({birthday,start,events}));
      assert.ok(events.every(e=>e.date>=start));
    }
  }
  for(const path of ['/','/about','/shop','/shop/1','/size-finder','/cart','/account','/membership','/checkout']) {
    const page=await fetch(base+path);assert.equal(page.status,200,path);const html=await page.text();
    assert.equal((html.match(/aria-label="Pawshion Christmas collection"/g)||[]).length,1,'one ribbon: '+path);
    assert.ok(html.includes('href="/lookbook/christmas"'),path);
  }
  console.log('PASS: authentication, first-order pet persistence, current prices, compatibility, ownership isolation, CSRF, idempotency, relogin, Gold pending/verified activation, annual calendar, birthday lock, and global ribbons.');
} finally {
  const db=database();
  for(const testEmail of [email,secondEmail]) {
    const row=(await db.prepare('SELECT id FROM accounts WHERE email = ?').get(testEmail));if(!row)continue;
    (await db.prepare('DELETE FROM secret_boxes WHERE membership_id IN (SELECT id FROM gold_memberships WHERE account_id = ?)').run(row.id));
    for(const table of ['gold_memberships','gold_requests','orders','sessions','pets'])(await db.prepare(`DELETE FROM ${table} WHERE account_id = ?`).run(row.id));
    (await db.prepare('DELETE FROM accounts WHERE id = ?').run(row.id));
  }
}
