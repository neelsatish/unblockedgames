// Accounts self-check (memory store, real HTTP): node accounts.test.js
const assert = require('assert');
const http = require('http');
const express = require('express');
const accounts = require('./accounts');

(async () => {
  const app = express();
  const acct = accounts(app, accounts.memoryStore());
  const server = http.createServer(app).listen(0);
  const base = `http://localhost:${server.address().port}/api`;
  let jar = new Map(); // cookie name -> value, like one browser
  const cookieHeader = () => [...jar].map(([k, v]) => `${k}=${v}`).join('; ');
  const call = async (method, path, body, opts = {}) => {
    const r = await fetch(base + path, {
      method,
      headers: { ...(body !== undefined ? { 'Content-Type': opts.type || 'application/json' } : {}), ...(jar.size ? { Cookie: cookieHeader() } : {}) },
      body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
    });
    for (const c of r.headers.getSetCookie()) {
      const [k, v] = c.split(';')[0].split('=');
      if (v) jar.set(k, v); else jar.delete(k);
    }
    return { status: r.status, body: await r.json() };
  };

  assert.deepStrictEqual((await call('GET', '/me')).body, { user: null });
  assert.strictEqual((await call('POST', '/signup', { username: 'ab', password: 'secret1' })).status, 400, 'username too short');
  assert.strictEqual((await call('POST', '/signup', { username: 'Neel_9', password: '123' })).status, 400, 'password too short');
  assert.strictEqual((await call('POST', '/signup', { username: 'bitchface', password: 'secret1' })).status, 400, 'rude name blocked');
  assert.strictEqual((await call('POST', '/signup', 'username=x', { type: 'application/x-www-form-urlencoded' })).status, 415, 'form posts refused');

  const progress = { counts: { games: 1 }, unlocked: { first: 1 }, days: [], seen: [] };
  const made = await call('POST', '/signup', { username: 'Sam_K', password: 'secret1', progress });
  assert.strictEqual(made.status, 200);
  assert.strictEqual(made.body.user.name, 'Sam_K');
  assert(jar.has('ua_session') && jar.has('ua_device'), 'signup signs you in and marks the device');
  assert.strictEqual((await call('GET', '/me')).body.progress.unlocked.first, 1, 'guest progress kept on signup');

  const saved = { ...progress, unlocked: { first: 1, triple: 2, games5: 3 } };
  assert.strictEqual((await call('PUT', '/progress', { progress: saved })).status, 200);
  assert.deepStrictEqual((await call('GET', '/leaderboard')).body.top, [{ name: 'Sam_K', badges: 3 }]);

  await call('POST', '/logout', {});
  assert(!jar.has('ua_session') && jar.has('ua_device'), 'sign out keeps the device id');
  assert.deepStrictEqual((await call('GET', '/me')).body, { user: null });
  assert.strictEqual((await call('PUT', '/progress', { progress: saved })).status, 401);
  const second = await call('POST', '/signup', { username: 'Riya_2', password: 'other12' });
  assert.strictEqual(second.status, 409, 'one account per device');
  assert(second.body.error.includes('Sam_K'), 'tells you which account this device has');
  const deviceA = jar;
  jar = new Map(); // another device
  assert.strictEqual((await call('POST', '/signup', { username: 'sam_k', password: 'other12' })).status, 409, 'usernames are unique ignoring case');
  assert.strictEqual((await call('POST', '/signup', { username: 'Riya_2', password: 'other12' })).status, 200, 'a different device can make its own account');
  jar = deviceA;
  assert.strictEqual((await call('POST', '/login', { username: 'Sam_K', password: 'wrong!!' })).status, 401);
  const back = await call('POST', '/login', { username: 'sam_k', password: 'secret1' });
  assert.strictEqual(back.status, 200);
  assert.strictEqual(back.body.progress.unlocked.games5, 3, 'progress comes back on login');

  // Reserved names: a guest can't play as Sam_K; the signed-in owner always plays under it.
  assert.strictEqual(acct.nameFor({ data: {} }, 'sam_k'), 'sam_k (guest)');
  assert.strictEqual(acct.nameFor({ data: {} }, 'Riya'), 'Riya');
  const sock = { data: {}, handshake: { headers: { cookie: cookieHeader() } } };
  await new Promise((ok) => acct.socketAuth(sock, ok));
  assert.strictEqual(acct.nameFor(sock, 'anything'), 'Sam_K');

  for (let i = 0; i < 12; i++) await call('POST', '/login', { username: 'x', password: 'y' });
  assert.strictEqual((await call('POST', '/login', { username: 'x', password: 'y' })).status, 429, 'wrong guesses on one username are rate limited');
  assert.strictEqual((await call('POST', '/login', { username: 'sam_k', password: 'secret1' })).status, 200, 'other players on the same Wi-Fi can still sign in');
  for (let i = 0; i < 15; i++) assert.strictEqual((await call('POST', '/login', { username: 'sam_k', password: 'secret1' })).status, 200, 'correct logins never count');

  server.close();

  // A database that misses the first connection (asleep, slow network) is retried on the next request.
  const flaky = accounts.memoryStore();
  let fails = 1;
  const realInit = flaky.init;
  flaky.init = async () => { if (fails-- > 0) throw new Error('connection timeout'); return realInit(); };
  const app2 = express();
  accounts(app2, flaky);
  const server2 = http.createServer(app2).listen(0);
  await new Promise((ok) => setTimeout(ok, 20));
  const r = await fetch(`http://localhost:${server2.address().port}/api/me`);
  assert.strictEqual(r.status, 200, 'accounts recover after a failed first connection');
  server2.close();
  console.log('accounts: all checks passed');
})().catch((e) => { console.error(e); process.exit(1); });
