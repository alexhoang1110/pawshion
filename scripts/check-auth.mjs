import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { spawn } from 'node:child_process';
import { mkdtemp, writeFile, readFile, mkdir } from 'node:fs/promises';
import { createServer } from 'node:net';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

await mkdir('.data', { recursive: true });
const directory = await mkdtemp(path.join(process.cwd(), '.data/auth-check-'));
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
async function start(emailConfigured, dataDirectory = directory, vercel = '', databaseUrl = '') {
  let logs = '';
  server = spawn(process.execPath, ['--require', preload, 'node_modules/next/dist/bin/next', 'start', '--hostname', 'localhost', '--port', String(port)], {
    windowsHide: true,
    env: { ...process.env, DATABASE_URL: databaseUrl, VERCEL: vercel, PAWSHION_DATA_DIR: dataDirectory, RESEND_API_KEY: emailConfigured ? 'mock-only-no-real-key' : '', PAWSHION_EMAIL_FROM: 'Pawshion <test@example.com>', PAWSHION_APP_URL: 'https://shop.example.test' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  server.stdout.on('data', chunk => { logs += chunk; });
  server.stderr.on('data', chunk => { logs += chunk; });
  for (let attempt = 0; attempt < 100; attempt++) {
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
    get cookie() { return cookie; },
    async call(body, status = 200, headers = {}) {
      const response = await fetch(base + '/api/account', { method: body ? 'POST' : 'GET', headers: { ...(body ? { 'Content-Type': 'application/json', Origin: base } : {}), ...(cookie ? { Cookie: cookie } : {}), ...headers }, ...(body ? { body: JSON.stringify(body) } : {}) });
      const result = await response.json();
      assert.equal(response.status, status, JSON.stringify(result));
      const setCookie = response.headers.get('set-cookie');
      if (setCookie) {
        cookie = setCookie.split(';')[0];
        if (result.account) { assert.match(setCookie, /HttpOnly/i); assert.match(setCookie, /SameSite=lax/i); assert.match(setCookie, /Secure/i); }
      }
      return result;
    },
  };
}
const hash = value => createHash('sha256').update(value).digest('hex');
const email = `auth-${randomUUID()}@example.com`;
const password = 'Test-only-password-2967';
const newPassword = 'Changed-test-password-5821';
const emails = async () => (await readFile(outbox, 'utf8')).trim().split('\n').map(line => JSON.parse(line));
const tokenFromEmail = message => new URL(message.text.match(/https:\/\/[^\s]+/)[0]).hash.slice('#reset='.length);
try {
  await start(true);
  const user = client(), second = client(), anonymous = client();
  assert.equal((await user.call()).account, null);
  await user.call({ action: 'savePet' }, 401);
  await user.call({ action: 'register', email: 'invalid', name: 'Test', password }, 400);
  const created = await user.call({ action: 'register', email: email.toUpperCase(), name: 'Test Customer', password });
  assert.equal(created.account.email, email);
  db = new DatabaseSync(path.join(directory, 'pawshion.sqlite'));
  await second.call({ action: 'register', email, name: 'Duplicate', password }, 409);
  await user.call({ action: 'logout' });
  await user.call({ action: 'logout' });
  await user.call({ action: 'login', email, password: 'wrong-password' }, 401);
  await user.call({ action: 'login', email: 'unknown@example.com', password }, 404);
  await user.call({ action: 'login', email, password });
  await second.call({ action: 'login', email, password });
  const oldCookie = user.cookie, secondCookie = second.cookie;
  await anonymous.call({ action: 'resetPassword', email, password: newPassword }, 400);
  await user.call({ action: 'requestPasswordReset', email }, 403, { Origin: 'https://untrusted.example' });
  await user.call({ action: 'requestPasswordReset', email: 'bad-email' }, 400);
  const known = await anonymous.call({ action: 'requestPasswordReset', email }, 202);
  const unknown = await anonymous.call({ action: 'requestPasswordReset', email: 'nobody@example.com' }, 202);
  assert.deepEqual(known, unknown);
  assert.equal((await emails()).length, 1);
  let token = tokenFromEmail((await emails()).at(-1));
  assert.match(token, /^[a-f0-9]{64}$/);
  assert.equal(db.prepare('SELECT token_hash FROM password_resets').get().token_hash, hash(token));
  assert.equal(JSON.stringify(known).includes(token), false);
  await anonymous.call({ action: 'resetPassword', token: '0'.repeat(64), password: newPassword }, 400);
  db.prepare('UPDATE password_resets SET expires_at = ?').run(Date.now() - 1);
  await anonymous.call({ action: 'resetPassword', token, password: newPassword }, 400);
  await anonymous.call({ action: 'requestPasswordReset', email }, 202);
  token = tokenFromEmail((await emails()).at(-1));
  await anonymous.call({ action: 'resetPassword', token, password: 'short' }, 400);
  const results = await Promise.all([1, 2].map(async () => {
    const response = await fetch(base + '/api/account', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: base }, body: JSON.stringify({ action: 'resetPassword', token, password: newPassword }) });
    return response.status;
  }));
  assert.deepEqual(results.sort(), [200, 400], 'A reset token must be consumed only once, even concurrently.');
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM password_resets').get().count, 0);
  for (const cookie of [oldCookie, secondCookie]) {
    const response = await fetch(base + '/api/account', { headers: { Cookie: cookie } });
    assert.equal((await response.json()).account, null, 'Reset must revoke all old sessions.');
  }
  await anonymous.call({ action: 'resetPassword', token, password: newPassword }, 400);
  await user.call({ action: 'login', email, password }, 401);
  await user.call({ action: 'login', email, password: newPassword });
  const loggedInCookie = user.cookie;
  await user.call({ action: 'logout' });
  const revoked = await fetch(base + '/api/account', { headers: { Cookie: loggedInCookie } });
  assert.equal((await revoked.json()).account, null);
  await user.call({ action: 'login', email, password: newPassword });
  db.prepare('UPDATE sessions SET expires_at = ?').run(Date.now() - 1);
  assert.equal((await user.call()).account, null, 'Expired sessions cannot authenticate.');
  await writeFile(failureFlag, 'Fail mocked delivery.');
  await anonymous.call({ action: 'requestPasswordReset', email }, 503);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM password_resets').get().count, 0, 'Failed email delivery must remove the token.');
  for (let i = 0; i < 10; i++) await anonymous.call({ action: 'requestPasswordReset', email: 'rate-limit@example.com' }, 202);
  await anonymous.call({ action: 'requestPasswordReset', email: 'rate-limit@example.com' }, 429);
  for (let i = 0; i < 10; i++) await anonymous.call({ action: 'login', email: 'login-rate@example.com', password }, 404);
  await anonymous.call({ action: 'login', email: 'login-rate@example.com', password }, 429);
  const contact = await (await fetch(base + '/contact')).text();
  assert.ok(contact.includes('We have no physical store.'));
  assert.ok(!contact.includes('Pawshion Fitting Studio') && !contact.includes('District 1'));
  const home = await (await fetch(base)).text();
  for (const place of [' · Seoul', ' · Bangkok', ' · Monaco', ' · New York', ' · Los Angeles']) assert.ok(!home.includes(place));
  await stop();
  await start(false);
  await anonymous.call({ action: 'requestPasswordReset', email }, 503);
  await anonymous.call({ action: 'login', email, password: newPassword });
  await stop();
  const invalidDirectory = path.join(directory, 'not-a-directory');
  await writeFile(invalidDirectory, 'Test-only database initialization failure.');
  await start(false, invalidDirectory, '1');
  const unavailable = await anonymous.call({ action: 'login', email, password: newPassword }, 503);
  assert.match(unavailable.error, /Account storage is not configured/);
  assert.ok(!unavailable.error.includes('Something went wrong'));
  assert.ok(!unavailable.error.includes(invalidDirectory), 'Do not reveal internal filesystem paths.');
  const unavailableSession = await anonymous.call(undefined, 503);
  assert.equal(unavailableSession.error, unavailable.error);
  await stop();
  const databaseSocket = createServer();
  await new Promise(resolve => databaseSocket.listen(0, '127.0.0.1', resolve));
  const databasePort = databaseSocket.address().port;
  await new Promise(resolve => databaseSocket.close(resolve));
  const unreachableUrl = `postgresql://diagnostic:fake-password@127.0.0.1:${databasePort}/missing`;
  await start(false, directory, '1', unreachableUrl);
  const unreachable = await anonymous.call({ action: 'login', email, password: newPassword }, 503);
  assert.match(unreachable.error, /Account storage is unavailable/);
  assert.ok(!unreachable.error.includes('fake-password') && !unreachable.error.includes(unreachableUrl));
  console.log('PASS: sign-up, duplicate emails, sign-in/out, cookies, expiry, CSRF, secure recovery, email failures, single-use/expired/concurrent reset tokens, session revocation, rate limits, online-only content and actionable database outage errors. Email delivery was mocked.');
} finally {
  db?.close();
  await stop();
}
