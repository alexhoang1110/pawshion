// Run after npm run build: node scripts/check-membership-cancellation.mjs
// Isolated local data only. Set BROWSER_EXECUTABLE to also exercise the account UI.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, writeFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

await mkdir('.data', { recursive: true });
const directory = await mkdtemp(path.join(process.cwd(), '.data/gold-cancel-check-'));
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
async function unusedPort() {
  const listener = createServer();
  await new Promise(resolve => listener.listen(0, '127.0.0.1', resolve));
  const port = listener.address().port;
  await new Promise(resolve => listener.close(resolve));
  return port;
}
const port = await unusedPort();
const base = `http://localhost:${port}`;
const env = { ...process.env, DATABASE_URL: '', VERCEL: '', PAWSHION_DATA_DIR: directory, RESEND_API_KEY: '' };
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', 'localhost', '--port', String(port)], { windowsHide: true, env, stdio: ['ignore', 'pipe', 'pipe'] });
let logs = '', db, browser, socket;
server.stdout.on('data', chunk => { logs += chunk; });
server.stderr.on('data', chunk => { logs += chunk; });
function client() {
  let cookie = '';
  return {
    get cookie() { return cookie; },
    async call(body, expected = 200) {
      const response = await fetch(base + '/api/account', {
        method: body ? 'POST' : 'GET',
        headers: { Cookie: cookie, ...(body ? { Origin: base, 'Content-Type': 'application/json' } : {}) },
        ...(body ? { body: JSON.stringify(body) } : {}),
      });
      const result = await response.json();
      assert.equal(response.status, expected, JSON.stringify(result));
      if (response.headers.has('set-cookie')) cookie = response.headers.get('set-cookie').split(';')[0];
      return result;
    },
  };
}

try {
  let ready = false;
  for (let i = 0; i < 150; i++) {
    if (server.exitCode !== null) throw Error(logs);
    try { ready = (await fetch(base + '/api/account')).ok; } catch { /* Starting. */ }
    if (ready) break;
    await pause(100);
  }
  assert.ok(ready, logs);
  const user = client(), other = client(), anonymous = client();
  const register = async (session, name) => (await session.call({ action: 'register', name, email: `${randomUUID()}@example.com`, password: 'Test-only-password-2967' })).account;
  const account = await register(user, 'Gold Tester');
  await register(other, 'Other Customer');
  let state = await user.call({ action: 'savePet', pet: { name: 'Biscuit', animal: 'Dog', breed: 'Dachshund', birthday: '2021-03-12', chest: 42 } });
  const petId = state.account.pets[0].id;
  db = new DatabaseSync(path.join(directory, 'pawshion.sqlite'));

  await anonymous.call({ action: 'cancelGoldRequest' }, 401);
  await user.call({ action: 'cancelGoldRequest' }, 409);
  state = await user.call({ action: 'requestGold', petId });
  assert.equal(state.account.membership.status, 'pending');
  await other.call({ action: 'cancelGoldRequest', accountId: account.id }, 409);
  state = await user.call({ action: 'cancelGoldRequest' });
  assert.equal(state.account.membership.status, 'free');
  assert.equal(state.account.pets[0].id, petId);
  assert.equal((await user.call()).account.membership.status, 'free');
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM gold_requests').get().count, 0);
  await user.call({ action: 'cancelGoldRequest' }, 409);
  await user.call({ action: 'requestGold', petId });

  // Exercise the actual staff activation script after a cancelled and resubmitted request.
  const activation = spawnSync(process.execPath, ['scripts/confirm-gold.mjs', account.email, `test-${randomUUID()}`, '699000'], { windowsHide: true, env, encoding: 'utf8' });
  assert.equal(activation.status, 0, activation.stderr);
  state = await user.call();
  assert.equal(state.account.membership.status, 'active');
  const membershipId = state.account.membership.id;
  const benefits = { membership: state.account.membership, boxes: state.account.boxes };
  assert.equal(benefits.boxes.length, 3);
  await user.call({ action: 'cancelGoldRequest' }, 409);
  await anonymous.call({ action: 'requestGoldCancellation', membershipId }, 401);
  await other.call({ action: 'requestGoldCancellation', membershipId }, 404);
  await user.call({ action: 'requestGoldCancellation', membershipId: 'missing' }, 404);
  await user.call({ action: 'requestGoldCancellation' }, 400);
  const results = await Promise.all([1, 2].map(() => user.call({ action: 'requestGoldCancellation', membershipId })));
  assert.ok(results.every(result => result.account.membership.cancellationRequestedAt));
  state = await user.call();
  const requestedAt = state.account.membership.cancellationRequestedAt;
  assert.equal(state.account.membership.status, 'active');
  assert.equal(state.account.membership.tier, 'gold');
  assert.equal(state.account.membership.expiresAt, benefits.membership.expiresAt);
  assert.deepEqual(state.account.boxes, benefits.boxes);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM gold_cancellation_requests').get().count, 1);
  assert.equal((await user.call({ action: 'requestGoldCancellation', membershipId })).account.membership.cancellationRequestedAt, requestedAt);
  const queue = spawnSync(process.execPath, ['scripts/list-gold-cancellations.mjs'], { windowsHide: true, env, encoding: 'utf8' });
  assert.equal(queue.status, 0, queue.stderr);
  assert.equal(JSON.parse(queue.stdout)[0].membership_id, membershipId);

  // Expired memberships cannot create cancellation requests.
  db.prepare("UPDATE gold_memberships SET expires_at = '2000-01-01' WHERE id = ?").run(membershipId);
  await user.call({ action: 'requestGoldCancellation', membershipId }, 404);
  db.prepare('UPDATE gold_memberships SET expires_at = ? WHERE id = ?').run(benefits.membership.expiresAt, membershipId);

  if (process.env.BROWSER_EXECUTABLE) {
    const debugPort = await unusedPort();
    browser = spawn(process.env.BROWSER_EXECUTABLE, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-proxy-server', `--remote-debugging-port=${debugPort}`, `--user-data-dir=${path.join(directory, 'browser')}`, 'about:blank'], { windowsHide: true, stdio: 'ignore' });
    let page;
    for (let i = 0; i < 100; i++) {
      try { page = (await (await fetch(`http://127.0.0.1:${debugPort}/json`)).json()).find(item => item.type === 'page'); } catch { /* Starting. */ }
      if (page) break;
      await pause(100);
    }
    assert.ok(page, 'Browser debugging endpoint unavailable.');
    socket = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise(resolve => socket.addEventListener('open', resolve, { once: true }));
    let sequence = 0;
    const pending = new Map();
    socket.addEventListener('message', event => {
      const message = JSON.parse(event.data), task = pending.get(message.id);
      if (!task) return;
      clearTimeout(task.timer); pending.delete(message.id);
      if (message.error) task.reject(Error(JSON.stringify(message.error)));
      else task.resolve(message.result);
    });
    const cdp = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++sequence;
      const timer = setTimeout(() => { pending.delete(id); reject(Error(`${method} timeout`)); }, 15000);
      pending.set(id, { resolve, reject, timer });
      socket.send(JSON.stringify({ id, method, params }));
    });
    const js = async expression => {
      const result = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (result.exceptionDetails) throw Error(JSON.stringify(result.exceptionDetails));
      return result.result.value;
    };
    const wait = async expression => {
      for (let i = 0; i < 100; i++) { if (await js(expression)) return; await pause(100); }
      throw Error(`Not ready: ${expression}`);
    };
    const button = text => js(`Array.from(document.querySelectorAll('button')).find(b=>b.textContent.trim()===${JSON.stringify(text)}).click()`);
    await cdp('Network.setCookie', { name: 'pawshion-session', value: user.cookie.split('=')[1], url: base });
    await cdp('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
    const go = async () => { await cdp('Page.navigate', { url: base + '/account' }); await wait('document.body.innerText.includes("Hello, Gold Tester.")'); };
    await go();
    await wait('document.body.innerText.includes("Gold cancellation requested")');
    assert.equal(await js('document.body.innerText.includes("Gold active")'), true);
    db.prepare('DELETE FROM gold_cancellation_requests WHERE membership_id = ?').run(membershipId);
    await go();
    await button('Request Gold cancellation');
    await wait('document.body.innerText.includes("Request to cancel Gold?")');
    await button('Keep Gold');
    assert.equal(db.prepare('SELECT COUNT(*) AS count FROM gold_cancellation_requests').get().count, 0);
    await button('Request Gold cancellation');
    await button('Submit cancellation request');
    await wait('document.body.innerText.includes("Gold cancellation requested")');
    await go();
    await wait('document.body.innerText.includes("Gold cancellation requested")');
    await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await pause(200);
    assert.equal(await js('document.documentElement.scrollWidth <= innerWidth'), true);
    const screenshot = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
    await writeFile(path.join(directory, 'gold-cancellation-mobile.png'), Buffer.from(screenshot.data, 'base64'));

    // Move the isolated fixture back to unpaid status to exercise withdrawal controls.
    db.prepare("UPDATE gold_memberships SET expires_at = '2000-01-01' WHERE id = ?").run(membershipId);
    await user.call({ action: 'requestGold', petId });
    await go();
    await button('Cancel Gold request'); await button('Keep Gold');
    assert.equal(db.prepare('SELECT COUNT(*) AS count FROM gold_requests').get().count, 1);
    await button('Cancel Gold request'); await button('Yes, cancel Gold request');
    await wait('document.body.innerText.includes("Your Gold request has been cancelled.")');
    await go();
    assert.equal(await js('document.body.innerText.includes("Cancel Gold request")'), false);
    await button('Request Gold Membership');
    await wait('document.body.innerText.includes("Awaiting fee confirmation")');
    console.log('PASS: desktop/mobile account UI, keep/confirm paths, active request persistence after reload, unpaid withdrawal and rejoining. Screenshot: ' + path.join(directory, 'gold-cancellation-mobile.png'));
  }
  console.log('PASS: unpaid withdrawal and rejoining, staff activation, authenticated owner-only cancellation, active benefits and boxes preserved, retries and concurrent requests deduplicated, staff review queue, expired membership rejected.');
} finally {
  db?.close(); socket?.close(); browser?.kill();
  if (server.exitCode === null) {
    const exited = new Promise(resolve => server.once('exit', resolve));
    server.kill(); await exited;
  }
}
