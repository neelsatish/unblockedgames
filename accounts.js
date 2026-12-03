// Accounts: username + password (no email), a session cookie, and badge progress saved per account.
// Storage: Postgres when DATABASE_URL is set (Neon), memory for local development, off on Render without a database.
const crypto = require('crypto');
const express = require('express');
const { cleanName } = require('./games/party/server').internals;

const COOKIE = 'ua_session';
const DEVICE = 'ua_device'; // long-lived random id for this browser, used to allow one account per device
const MAX_PER_DEVICE = 1; // shortcut: clearing cookies or a private window gets around it; a real block needs a verified phone or email
const USERNAME = /^[A-Za-z0-9_]{3,16}$/;
const RESERVED = /^(player|guest|admin|host|you)$/i;
const MAX_PROGRESS = 20000; // bytes of JSON per account
const MAX_BADGES = 42; // badges in public/badges/badges.js; raise it when badges are added

const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const hashPassword = (password, salt) =>
  new Promise((ok, fail) => crypto.scrypt(password, salt, 64, (err, key) => (err ? fail(err) : ok(key.toString('hex')))));

function memoryStore() {
  const users = new Map(); // key -> user
  const sessions = new Map(); // token hash -> user key
  let nextId = 1;
  return {
    kind: 'memory',
    async init() {},
    async createUser(u) {
      if (users.has(u.key)) return null;
      const user = { ...u, id: nextId++, progress: u.progress || {}, badges: u.badges || 0, device: u.device || null };
      users.set(u.key, user);
      return user;
    },
    async userByKey(key) { return users.get(key) || null; },
    async setProgress(id, progress, badges) {
      for (const u of users.values()) if (u.id === id) Object.assign(u, { progress, badges });
    },
    async createSession(tokenHash, user) { sessions.set(tokenHash, user.key); },
    async sessionUser(tokenHash) { return users.get(sessions.get(tokenHash)) || null; },
    async deleteSession(tokenHash) { sessions.delete(tokenHash); },
    async leaderboard(limit) {
      return [...users.values()].filter((u) => u.badges > 0).sort((a, b) => b.badges - a.badges || a.id - b.id).slice(0, limit).map((u) => ({ name: u.name, badges: u.badges }));
    },
    async allKeys() { return [...users.keys()]; },
    async accountsOnDevice(device) { return [...users.values()].filter((u) => u.device === device).map((u) => u.name); },
  };
}

function pgStore(url) {
  const { Pool } = require('pg');
  const pool = new Pool({ connectionString: url, max: 5, connectionTimeoutMillis: 20000, idleTimeoutMillis: 30000 });
  pool.on('error', (err) => console.error('accounts: idle database connection dropped:', err.message)); // without this, Neon closing an idle connection crashes the server
  const q = (text, params) => pool.query(text, params);
  const row = (r) => r.rows[0] || null;
  return {
    kind: 'postgres',
    async init() {
      await q(`CREATE TABLE IF NOT EXISTS users (
        id serial PRIMARY KEY, key text UNIQUE NOT NULL, name text NOT NULL, salt text NOT NULL, hash text NOT NULL,
        progress jsonb NOT NULL DEFAULT '{}', badges int NOT NULL DEFAULT 0, created_at timestamptz NOT NULL DEFAULT now())`);
      await q(`CREATE TABLE IF NOT EXISTS sessions (
        token text PRIMARY KEY, user_id int NOT NULL REFERENCES users(id) ON DELETE CASCADE, created_at timestamptz NOT NULL DEFAULT now())`);
      await q('ALTER TABLE users ADD COLUMN IF NOT EXISTS device text');
      await q('CREATE INDEX IF NOT EXISTS users_device ON users (device)');
    },
    async createUser(u) {
      return row(await q(`INSERT INTO users (key, name, salt, hash, progress, badges, device) VALUES ($1,$2,$3,$4,$5,$6,$7)
        ON CONFLICT (key) DO NOTHING RETURNING *`, [u.key, u.name, u.salt, u.hash, u.progress || {}, u.badges || 0, u.device || null]));
    },
    async userByKey(key) { return row(await q('SELECT * FROM users WHERE key = $1', [key])); },
    async setProgress(id, progress, badges) { await q('UPDATE users SET progress = $2, badges = $3 WHERE id = $1', [id, progress, badges]); },
    async createSession(tokenHash, user) { await q('INSERT INTO sessions (token, user_id) VALUES ($1,$2)', [tokenHash, user.id]); },
    async sessionUser(tokenHash) {
      return row(await q('SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = $1', [tokenHash]));
    },
    async deleteSession(tokenHash) { await q('DELETE FROM sessions WHERE token = $1', [tokenHash]); },
    async leaderboard(limit) {
      return (await q('SELECT name, badges FROM users WHERE badges > 0 ORDER BY badges DESC, id ASC LIMIT $1', [limit])).rows;
    },
    async allKeys() { return (await q('SELECT key FROM users')).rows.map((r) => r.key); },
    async accountsOnDevice(device) { return (await q('SELECT name FROM users WHERE device = $1 ORDER BY id', [device])).rows.map((r) => r.name); },
  };
}

function pickStore(env = process.env) {
  if (env.DATABASE_URL) return pgStore(env.DATABASE_URL);
  if (env.RENDER) return null; // live site without a database: accounts stay off rather than vanish on restart
  return memoryStore(); // shortcut: local dev only, accounts are lost when the server restarts
}

const cookieValue = (header, name) => {
  const m = String(header || '').match(new RegExp(`(?:^|;\\s*)${name}=([a-f0-9]{64})`));
  return m ? m[1] : null;
};
const cookieToken = (header) => cookieValue(header, COOKIE);
// shortcut: the count comes from the browser, so a determined player can fake it with dev tools; fine for a fun board.
const badgeCount = (p) => Math.min(MAX_BADGES, Object.keys((p && p.unlocked) || {}).length);
function cleanProgress(p) {
  if (!p || typeof p !== 'object' || Array.isArray(p)) return null;
  const json = JSON.stringify(p);
  return json.length <= MAX_PROGRESS ? JSON.parse(json) : null;
}

module.exports = function accounts(app, store = pickStore()) {
  const router = express.Router();
  const names = new Set(); // registered usernames (lower case), so guests can't play under them
  // Connect on start, and try again on the next request if that failed (a sleeping Neon database can miss the first try).
  let readyP = null;
  const ready = () => readyP || (readyP = !store ? Promise.resolve() : store.init()
    .then(() => store.allKeys())
    .then((keys) => keys.forEach((k) => names.add(k)))
    .catch((err) => {
      readyP = null;
      console.error('accounts: database not ready:', err.message);
      throw err;
    }));
  ready().catch(() => {});
  const attempts = new Map(); // bucket -> recent times; a whole class shares one school IP, so only failures and sign-ups count

  router.use(express.json({ limit: '32kb' }));
  router.use((req, res, next) => {
    if (!store && req.method === 'GET' && req.path === '/me') return res.json({ user: null, off: true }); // quiet check for pages
    if (!store) return res.status(503).json({ error: 'Accounts are not switched on yet.' });
    if (req.method !== 'GET' && !req.is('application/json')) return res.status(415).json({ error: 'Send JSON.' }); // blocks form-based CSRF
    ready().then(() => next(), () => res.status(503).json({ error: 'Accounts are not available right now.' }));
  });
  const wrap = (fn) => (req, res) => fn(req, res).catch((err) => {
    console.error('accounts error:', err);
    res.status(500).json({ error: 'Something went wrong. Try again.' });
  });
  const limited = (bucket, max, ms) => (attempts.get(bucket) || []).filter((t) => Date.now() - t < ms).length >= max;
  const note = (bucket, ms) => {
    const now = Date.now();
    attempts.set(bucket, [...(attempts.get(bucket) || []).filter((t) => now - t < ms), now]);
    if (attempts.size > 5000) attempts.clear();
  };
  const FAIL_MS = 5 * 60000, SIGNUP_MS = 60 * 60000;
  const setCookie = (req, res, name, value, maxAge) =>
    res.append('Set-Cookie', `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${req.secure ? '; Secure' : ''}`);
  // This browser's device id, made on first visit; stored hashed.
  const deviceOf = (req, res) => {
    let id = cookieValue(req.headers.cookie, DEVICE);
    if (!id) {
      id = crypto.randomBytes(32).toString('hex');
      setCookie(req, res, DEVICE, id, 63072000);
    }
    return sha(id);
  };
  const current = async (req) => {
    const token = cookieToken(req.headers.cookie);
    return token ? store.sessionUser(sha(token)) : null;
  };
  const startSession = async (req, res, user) => {
    const token = crypto.randomBytes(32).toString('hex');
    await store.createSession(sha(token), user);
    setCookie(req, res, COOKIE, token, 31536000);
  };
  const out = (user) => ({ user: { name: user.name }, progress: user.progress || {} });

  router.get('/me', wrap(async (req, res) => {
    deviceOf(req, res);
    const user = await current(req);
    res.json(user ? out(user) : { user: null });
  }));

  router.post('/signup', wrap(async (req, res) => {
    if (limited('s|' + req.ip, 40, SIGNUP_MS)) return res.status(429).json({ error: 'Too many new accounts from here. Try again later.' });
    const username = String(req.body.username || '').trim();
    const password = String(req.body.password || '');
    if (!USERNAME.test(username)) return res.status(400).json({ error: 'Usernames are 3 to 16 letters, numbers or _.' });
    if (RESERVED.test(username) || cleanName(username) !== username) return res.status(400).json({ error: 'Pick a different username.' });
    if (password.length < 6 || password.length > 72) return res.status(400).json({ error: 'Passwords are 6 to 72 characters.' });
    const device = deviceOf(req, res);
    const mine = await store.accountsOnDevice(device);
    if (mine.length >= MAX_PER_DEVICE) return res.status(409).json({ error: `This device already has an account (${mine[0]}). Sign in to it instead.` });
    const salt = crypto.randomBytes(16).toString('hex');
    const progress = cleanProgress(req.body.progress) || {};
    const user = await store.createUser({ key: username.toLowerCase(), name: username, salt, hash: await hashPassword(password, salt), progress, badges: badgeCount(progress), device });
    if (!user) return res.status(409).json({ error: 'That username is taken.' });
    names.add(user.key);
    note('s|' + req.ip, SIGNUP_MS);
    await startSession(req, res, user);
    res.json(out(user));
  }));

  router.post('/login', wrap(async (req, res) => {
    const key = String(req.body.username || '').trim().toLowerCase();
    const bucket = `f|${req.ip}|${key}`;
    if (limited(bucket, 8, FAIL_MS)) return res.status(429).json({ error: 'Too many wrong tries. Wait 5 minutes.' });
    const user = await store.userByKey(key);
    const given = await hashPassword(String(req.body.password || ''), user ? user.salt : 'no-such-user');
    if (!user || !crypto.timingSafeEqual(Buffer.from(given, 'hex'), Buffer.from(user.hash, 'hex'))) {
      note(bucket, FAIL_MS);
      return res.status(401).json({ error: 'Wrong username or password.' });
    }
    await startSession(req, res, user);
    res.json(out(user));
  }));

  router.post('/logout', wrap(async (req, res) => {
    const token = cookieToken(req.headers.cookie);
    if (token) await store.deleteSession(sha(token));
    setCookie(req, res, COOKIE, '', 0);
    res.json({ ok: true });
  }));

  router.put('/progress', wrap(async (req, res) => {
    const user = await current(req);
    if (!user) return res.status(401).json({ error: 'Sign in first.' });
    const progress = cleanProgress(req.body.progress);
    if (!progress) return res.status(400).json({ error: 'Progress is too big.' });
    await store.setProgress(user.id, progress, badgeCount(progress));
    res.json({ ok: true });
  }));

  router.get('/leaderboard', wrap(async (req, res) => res.json({ top: await store.leaderboard(20) })));

  app.use('/api', router);

  // Socket side: who is signed in, and the name they may play under.
  const socketAuth = (socket, next) => {
    const token = store && cookieToken(socket.handshake.headers.cookie);
    if (!token) return next();
    ready().then(() => store.sessionUser(sha(token)))
      .then((u) => { if (u) socket.data.account = { id: u.id, name: u.name }; })
      .catch(() => {})
      .then(() => next());
  };
  const nameFor = (socket, name) => {
    if (socket.data.account) return socket.data.account.name;
    if (name && names.has(String(name).toLowerCase())) return `${String(name).slice(0, 12)} (guest)`;
    return name;
  };
  return { socketAuth, nameFor, ready, enabled: !!store, kind: store ? store.kind : 'off' };
};
module.exports.memoryStore = memoryStore;
