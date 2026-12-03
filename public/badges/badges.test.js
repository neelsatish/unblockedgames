// Self-check for the badge tracker: node public/badges/badges.test.js
const assert = require('assert');
const store = {};
global.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = String(v)), removeItem: (k) => delete store[k] };
global.window = global;
global.document = undefined; // toasts are skipped: setTimeout never fires before exit
global.setTimeout = () => 0;
require('./badges.js');
const B = window.Badges;
const has = (id) => !!B.state().unlocked[id];

assert.strictEqual(B.LIST.length, 42, 'one achievement per badge picture');
assert.strictEqual(new Set(B.LIST.map((b) => b.id)).size, 42, 'achievement ids are unique');

B.record('rare-run', { mode: 'daily', score: 420, tiers: ['legendary', 'rare', 'textbook'], perfect: false, players: 1, place: 1 }, 'run-1');
assert(has('first') && has('rare-1') && has('rare-legend') && has('rare-deep') && has('rare-rare') && has('rare-honours') && has('rare-answer') && !has('rare-5ok'));
// The same run reported twice (results screen re-render) counts once.
B.record('rare-run', { mode: 'daily', score: 420, tiers: ['legendary'], perfect: false, players: 1, place: 1 }, 'run-1');
assert.strictEqual(B.state().counts['rare.runs'], 1);

B.record('pop-game', { place: 2, players: 4, accepted: 4, heartsEarned: 1, heartsLost: 1, fastestMs: 2500, rarePlus: 0 }, 'pop-1');
assert(has('pop-top3') && has('pop-4') && has('pop-quick') && has('pop-heart') && !has('pop-win') && !has('pop-rare'));

B.record('doodle-game', { place: 1, players: 1 });
assert(has('doodle-1') && !has('doodle-win'), 'a solo game is not a win');
assert(has('triple'));

assert(!B.solve('riddle-keys', 'door'));
assert(B.solve('riddle-keys', 'A keyboard!') && has('riddle-keys'));

for (let i = 0; i < 6; i++) B.record('logo-tap');
assert(!has('secret-title'));
B.record('logo-tap');
assert(has('secret-title'));
console.log('badges: all checks passed');
