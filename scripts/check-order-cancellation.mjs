// Run after `npm run build`: node scripts/check-order-cancellation.mjs
// Starts an isolated server with its own SQLite database and a mocked email
// API, then checks customer order cancellation end to end.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { spawn } from 'node:child_process';
import { mkdtemp, writeFile, readFile, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createServer } from 'node:net';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

await mkdir('.data', { recursive: true });
const directory = await mkdtemp(path.join(process.cwd(), '.data/cancel-check-'));
const outbox = path.join(directory, 'outbox.jsonl');
const failureFlag = path.join(directory, 'fail-email');
const preload = path.join(directory, 'mock-email.cjs');
await writeFile(preload, `const fs=require('node:fs');
const realFetch=globalThis.fetch;
globalThis.fetch=async function(input,options){
 if(String(input)==='https://api.resend.com/emails'){
  if(fs.existsSync(${JSON.stringify(failureFlag)})) return new Response('{}',{status:503});
  fs.appendFileSync(${JSON.stringify(outbox)},JSON.stringify(JSON.parse(options.body))+'\\n');
  return new Response(JSON.stringify({id:'test-only'}),{status:200});
 }
 return realFetch(input,options);
};`);
const socket = createServer();
await new Promise(resolve => socket.listen(0, '127.0.0.1', resolve));
const port = socket.address().port;
await new Promise(resolve => socket.close(resolve));
const base = `http://localhost:${port}`;
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
let server, db;

async function start(emailConfigured) {
  let logs = '';
  server = spawn(process.execPath, ['--require', preload, 'node_modules/next/dist/bin/next', 'start', '--hostname', 'localhost', '--port', String(port)], {
    windowsHide: true,
    env: { ...process.env, DATABASE_URL: '', VERCEL: '', PAWSHION_DATA_DIR: directory, RESEND_API_KEY: emailConfigured ? 'mock-only-no-real-key' : '', PAWSHION_EMAIL_FROM: 'Pawshion <test@example.com>', PAWSHION_APP_URL: 'https://shop.example.test' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  server.stdout.on('data', chunk => { logs += chunk; });
  server.stderr.on('data', chunk => { logs += chunk; });
  for (let attempt = 0; attempt < 150; attempt++) {
    if (server.exitCode !== null) throw Error(logs);
    try { if ((await fetch(base + '/api/account')).ok) return; } catch { /* Starting. */ }
    await pause(100);
  }
  throw Error('Test server did not start: ' + logs);
}
async function stop() {
  if (!server || server.exitCode !== null) return;
  const exited = new Promise(resolve => server.once('exit', resolve));
  server.kill();
  await exited;
}
function client() {
  let cookie = '';
  return {
    async call(body, status = 200) {
      const response = await fetch(base + '/api/account', { method: body ? 'POST' : 'GET', headers: { ...(body ? { 'Content-Type': 'application/json', Origin: base } : {}), ...(cookie ? { Cookie: cookie } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) });
      const result = await response.json();
      assert.equal(response.status, status, JSON.stringify(result));
      const setCookie = response.headers.get('set-cookie');
      if (setCookie) cookie = setCookie.split(';')[0];
      return result;
    },
  };
}
const emails = async () => existsSync(outbox) ? (await readFile(outbox, 'utf8')).trim().split('\n').filter(Boolean).map(line => JSON.parse(line)) : [];
const pet = { name: 'Mochi', animal: 'Dog', breed: 'Pomeranian', chest: 30 };
const placeOrder = async (user, paymentMethod) => (await user.call({
  action: 'order', requestKey: randomUUID(), pet,
  items: [{ productId: '1', size: 'S', quantity: 2 }],
  shipping: { address: '1 Test Street, District 1, HCMC', phone: '090 123 4567', paymentMethod },
})).orderId;
const orderIn = (result, id) => result.account.orders.find(order => order.id === id);

try {
  await start(true);
  const email = `cancel-${randomUUID()}@example.com`;
  const user = client(), other = client();
  await user.call({ action: 'register', email, name: 'Test Customer', password: 'Test-only-password-2967' });
  await other.call({ action: 'register', email: `other-${randomUUID()}@example.com`, name: 'Other', password: 'Test-only-password-2967' });
  db = new DatabaseSync(path.join(directory, 'pawshion.sqlite'));

  // Checkout must store the chosen payment method and reject unknown ones.
  await user.call({ action: 'order', requestKey: randomUUID(), pet, items: [{ productId: '1', size: 'S', quantity: 1 }], shipping: { address: 'x street', phone: '090 123 4567', paymentMethod: 'crypto' } }, 400);
  await user.call({ action: 'order', requestKey: randomUUID(), pet, items: [{ productId: '1', quantity: 1 }], shipping: { address: 'x street', phone: '090 123 4567', paymentMethod: 'cod' } }, 400);
  const paidId = await placeOrder(user, 'ewallet');
  let state = await user.call();
  assert.equal(orderIn(state, paidId).paymentMethod, 'E-Wallet (MoMo / ZaloPay)');
  assert.equal(orderIn(state, paidId).paymentState, 'paid');
  assert.equal(orderIn(state, paidId).cancellable, true);
  assert.equal(orderIn(state, paidId).lines[0].size, 'S');

  // Only the owner can cancel, and only orders that exist.
  await other.call({ action: 'cancelOrder', orderId: paidId }, 404);
  await user.call({ action: 'cancelOrder', orderId: 'missing-order' }, 404);
  await client().call({ action: 'cancelOrder', orderId: paidId }, 401);

  // Paid order: cancelled, refund recorded, email includes refund details.
  const paid = await user.call({ action: 'cancelOrder', orderId: paidId });
  assert.equal(paid.cancellation.emailStatus, 'sent');
  assert.equal(orderIn(paid, paidId).status, 'Cancelled');
  assert.equal(orderIn(paid, paidId).cancellable, false);
  assert.equal(orderIn(paid, paidId).cancellation.refundAmount, 318000);
  assert.equal(orderIn(paid, paidId).paymentStatus, 'Refund in progress');
  let sent = (await emails()).at(-1);
  assert.deepEqual(sent.to, [email]);
  assert.match(sent.subject, new RegExp(`#${paidId.slice(0, 8).toUpperCase()} has been cancelled`));
  assert.match(sent.text, /Refund information/);
  assert.match(sent.text, /refund the full .*318,000.* to the same e-wallet account within 3–5 business days/);
  assert.match(sent.text, /2 × Pawshion Rainbow Knit Sweater · Size S/);
  assert.equal(db.prepare('SELECT email_status FROM order_cancellations WHERE order_id = ?').get(paidId).email_status, 'sent');
  await user.call({ action: 'cancelOrder', orderId: paidId }, 409);

  // Cash on delivery: no refund section.
  const codId = await placeOrder(user, 'cod');
  const cod = await user.call({ action: 'cancelOrder', orderId: codId });
  assert.equal(orderIn(cod, codId).cancellation.refundAmount, 0);
  sent = (await emails()).at(-1);
  assert.doesNotMatch(sent.text, /Refund information/);
  assert.match(sent.text, /no payment was taken/);

  // Bank transfer: conditional refund wording.
  const transferId = await placeOrder(user, 'transfer');
  await user.call({ action: 'cancelOrder', orderId: transferId });
  assert.match((await emails()).at(-1).text, /If your transfer of .* has already reached us/);

  // Shipped orders cannot be cancelled.
  const shippedId = await placeOrder(user, 'ewallet');
  db.prepare("UPDATE orders SET status = 'Shipping' WHERE id = ?").run(shippedId);
  const refused = await user.call({ action: 'cancelOrder', orderId: shippedId }, 409);
  assert.match(refused.error, /can no longer be cancelled/);
  assert.equal(orderIn(await user.call(), shippedId).cancellable, false);

  // Concurrent requests cancel once and send one email.
  const raceId = await placeOrder(user, 'ewallet');
  const before = (await emails()).length;
  const results = await Promise.allSettled([1, 2].map(() => user.call({ action: 'cancelOrder', orderId: raceId })));
  assert.equal(results.filter(result => result.status === 'fulfilled').length, 1, 'Exactly one cancellation must succeed.');
  assert.equal((await emails()).length, before + 1);

  // Email failure: the order is still cancelled and the failure is reported, not hidden.
  await writeFile(failureFlag, '1');
  const failedId = await placeOrder(user, 'ewallet');
  const failed = await user.call({ action: 'cancelOrder', orderId: failedId });
  assert.equal(failed.cancellation.emailStatus, 'failed');
  assert.equal(orderIn(failed, failedId).status, 'Cancelled');
  assert.equal(db.prepare('SELECT email_status FROM order_cancellations WHERE order_id = ?').get(failedId).email_status, 'failed');
  await rm(failureFlag);

  // Email not configured: reported as unconfigured.
  await stop();
  await start(false);
  const unconfiguredId = await placeOrder(user, 'cod');
  const unconfigured = await user.call({ action: 'cancelOrder', orderId: unconfiguredId });
  assert.equal(unconfigured.cancellation.emailStatus, 'unconfigured');

  console.log('PASS: payment method stored, owner-only cancellation, paid/COD/transfer emails with correct refund details, shipped orders refused, double cancellation refused, concurrent cancellation safe, email failure and missing email configuration reported. Email delivery was mocked.');
} finally {
  db?.close();
  await stop();
}
