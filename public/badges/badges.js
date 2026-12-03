// Badges (test): face badges unlocked by achievements across the arcade.
// Progress lives in this browser's localStorage only. Games call Badges.record(event, data, runId).
(function () {
  const KEY = 'ua-badges';
  const IMG = '/badges/img/';

  // Badge pictures, in the order they are handed out. Names are placeholders for now.
  const PICS = [
    '00a', '02a', '02b', '03a', '05a', '06a', '07a', '08a', '09a', '10a', '11a', '12a', '13a', '20a', '24a', '25a', '26a', '27a',
    '28a', '30ab', '31a', '32a', '33a', '34a', '35a', '36a', '37a', '38a', '40a', '42a', '42e', '42f', '42g', '43a', '44a',
    '45a', '46a', '47a', '48a', '49a', '50a', '51a',
  ];
  // Badge names, keyed by picture (map number in the comment). Pictures without a name show as "Badge N".
  const NAMES = {
    '00a': "Bisleri", // #1
    '02b': "Santa Thomas", // #3
    '03a': "Dark Knight", // #4
    '05a': "Just Woke Up", // #5
    '06a': "Tuju", // #6
    '08a': "Mariachi Band", // #8
    '09a': "SEPOY", // #9
    '11a': "Masked Fart", // #11
    '13a': "The Bends", // #13
    '20a': "Straight Teeth", // #14
    '24a': "Smeagle", // #15
    '25a': "Goggled Fart", // #16
    '27a': "Ramagondanahalli", // #18
    '28a': "Scuba", // #19
    '30ab': "Something", // #20
    '31a': "Ball Right", // #21
    '32a': "Marine Creature", // #22
    '33a': "Acid", // #23
    '34a': "Hostage", // #24
    '35a': "Samosa", // #25
    '36a': "Muttu", // #26
    '37a': "BEAT", // #27
    '38a': "Creamy Cake", // #28
    '40a': "Mogish", // #29
    '42a': "Karmerkar", // #30
    '42e': "Drowning 1", // #31
    '42f': "Drowning 2", // #32
    '42g': "Drowning 3", // #33
    '43a': "Glazed", // #34
    '44a': "Alfie", // #35
    '45a': "Autowala", // #36
    '47a': "Congress Peanut", // #38
    '48a': "Tragic Moments", // #39
    '49a': "Sudhir 1", // #40
    '50a': "Sudhir 2", // #41
    '51a': "Sudhir 3", // #42
  };

  // Riddles for the puzzle badges. Answers are compared after lower-casing and dropping spaces and punctuation.
  const RIDDLES = {
    'riddle-keys': { q: 'I have keys but open no locks. I have space but no room. You can enter, but you can never go inside. What am I?', a: ['keyboard', 'akeyboard', 'computerkeyboard'] },
    'riddle-steps': { q: 'The more of me you take, the more of me you leave behind. What am I?', a: ['footsteps', 'steps', 'footprints', 'footstep', 'footprint'] },
    'riddle-bottle': { q: 'I have a neck but no head, and I wear a cap. What am I?', a: ['bottle', 'abottle', 'waterbottle'] },
    'riddle-sponge': { q: 'I am full of holes, yet I still hold water. What am I?', a: ['sponge', 'asponge'] },
  };

  const c = (s, k) => s.counts[k] || 0;
  // Achievement list: one per badge, in PICS order. test(s) gets the saved stats; goal/now drive the progress bar.
  const ACH = [
    // Everywhere
    { id: 'first', group: 'Everywhere', text: 'Finish a game of anything', now: (s) => c(s, 'games'), goal: 1 },
    { id: 'games5', group: 'Everywhere', text: 'Play 5 games in total', now: (s) => c(s, 'games'), goal: 5 },
    { id: 'rounds10', group: 'Everywhere', text: 'Win 10 rounds: guess a drawing or get an answer accepted', now: (s) => c(s, 'doodle.guesses') + c(s, 'rare.accepted') + c(s, 'pop.accepted'), goal: 10 },
    { id: 'triple', group: 'Everywhere', text: 'Try all three games', now: (s) => ['doodle.games', 'rare.runs', 'pop.games'].filter((k) => c(s, k)).length, goal: 3 },
    { id: 'days2', group: 'Everywhere', text: 'Play on 2 different days', now: (s) => (s.days || []).length, goal: 2 },
    { id: 'weekend', group: 'Everywhere', text: 'Finish a game on a Saturday or Sunday', now: (s) => c(s, 'weekend'), goal: 1 },
    { id: 'answers20', group: 'Everywhere', text: 'Get 20 answers accepted in Rare Finds and Pop Quiz', now: (s) => c(s, 'rare.accepted') + c(s, 'pop.accepted'), goal: 20 },
    { id: 'collector', group: 'Everywhere', text: 'Unlock 10 other badges', now: (s) => Object.keys(s.unlocked).filter((id) => id !== 'collector' && id !== 'all').length, goal: 10 },
    { id: 'all', group: 'Everywhere', text: 'Unlock every other badge', now: (s) => Object.keys(s.unlocked).filter((id) => id !== 'all').length, goal: 41 },
    // Doodle Dash
    { id: 'doodle-1', group: 'Doodle Dash', text: 'Finish a Doodle Dash game', now: (s) => c(s, 'doodle.games'), goal: 1 },
    { id: 'doodle-guess1', group: 'Doodle Dash', text: 'Guess a drawing', now: (s) => c(s, 'doodle.guesses'), goal: 1 },
    { id: 'doodle-guess10', group: 'Doodle Dash', text: 'Guess 10 drawings', now: (s) => c(s, 'doodle.guesses'), goal: 10 },
    { id: 'doodle-drawn1', group: 'Doodle Dash', text: 'Get one of your drawings guessed', now: (s) => c(s, 'doodle.drawnGuessed'), goal: 1 },
    { id: 'doodle-drawn5', group: 'Doodle Dash', text: 'Get your drawings guessed 5 times', now: (s) => c(s, 'doodle.drawnGuessed'), goal: 5 },
    { id: 'doodle-win', group: 'Doodle Dash', text: 'Win a Doodle Dash game with a friend', now: (s) => c(s, 'doodle.wins'), goal: 1 },
    // Rare Finds
    { id: 'rare-1', group: 'Rare Finds', text: 'Finish a Rare Finds run', now: (s) => c(s, 'rare.runs'), goal: 1 },
    { id: 'rare-3', group: 'Rare Finds', text: 'Finish 3 runs', now: (s) => c(s, 'rare.runs'), goal: 3 },
    { id: 'rare-daily', group: 'Rare Finds', text: 'Finish a daily run', now: (s) => c(s, 'rare.daily'), goal: 1 },
    { id: 'rare-answer', group: 'Rare Finds', text: 'Get an answer accepted', now: (s) => c(s, 'rare.accepted'), goal: 1 },
    { id: 'rare-honours', group: 'Rare Finds', text: 'Find an HONOURS answer or better', now: (s) => c(s, 'rare.honours') + c(s, 'rare.rare') + c(s, 'rare.deep') + c(s, 'rare.legendary'), goal: 1 },
    { id: 'rare-rare', group: 'Rare Finds', text: 'Find a RARE answer or better', now: (s) => c(s, 'rare.rare') + c(s, 'rare.deep') + c(s, 'rare.legendary'), goal: 1 },
    { id: 'rare-deep', group: 'Rare Finds', text: 'Find a DEEP LORE answer or better', now: (s) => c(s, 'rare.deep') + c(s, 'rare.legendary'), goal: 1 },
    { id: 'rare-legend', group: 'Rare Finds', text: 'Find a LEGENDARY answer', now: (s) => c(s, 'rare.legendary'), goal: 1 },
    { id: 'rare-5ok', group: 'Rare Finds', text: 'Get 5 answers accepted in one run', now: (s) => c(s, 'rare.bestAccepted'), goal: 5 },
    { id: 'rare-150', group: 'Rare Finds', text: 'Score 150 or more in one run', now: (s) => c(s, 'rare.best'), goal: 150 },
    { id: 'rare-party', group: 'Rare Finds', text: 'Finish a friends game', now: (s) => c(s, 'rare.party'), goal: 1 },
    { id: 'rare-partywin', group: 'Rare Finds', text: 'Win a friends game', now: (s) => c(s, 'rare.partyWins'), goal: 1 },
    // Pop Quiz
    { id: 'pop-1', group: 'Pop Quiz', text: 'Finish a Pop Quiz game', now: (s) => c(s, 'pop.games'), goal: 1 },
    { id: 'pop-3', group: 'Pop Quiz', text: 'Finish 3 games', now: (s) => c(s, 'pop.games'), goal: 3 },
    { id: 'pop-answer', group: 'Pop Quiz', text: 'Pass the flask with a right answer', now: (s) => c(s, 'pop.accepted'), goal: 1 },
    { id: 'pop-10ok', group: 'Pop Quiz', text: 'Give 10 right answers', now: (s) => c(s, 'pop.accepted'), goal: 10 },
    { id: 'pop-top3', group: 'Pop Quiz', text: 'Finish in the top 3', now: (s) => c(s, 'pop.top3'), goal: 1 },
    { id: 'pop-win', group: 'Pop Quiz', text: 'Win a Pop Quiz game', now: (s) => c(s, 'pop.wins'), goal: 1 },
    { id: 'pop-quick', group: 'Pop Quiz', text: 'Answer in under 3 seconds', now: (s) => c(s, 'pop.quick'), goal: 1 },
    { id: 'pop-heart', group: 'Pop Quiz', text: 'Earn a spare heart', now: (s) => c(s, 'pop.heartsEarned'), goal: 1 },
    { id: 'pop-rare', group: 'Pop Quiz', text: 'Give a RARE answer or better', now: (s) => c(s, 'pop.rarePlus'), goal: 1 },
    { id: 'pop-4', group: 'Pop Quiz', text: 'Play a game with 4 or more players', now: (s) => c(s, 'pop.bigGames'), goal: 1 },
    // Puzzles
    { id: 'riddle-keys', group: 'Puzzles', text: 'Solve the keys riddle', now: (s) => c(s, 'riddle-keys'), goal: 1 },
    { id: 'riddle-steps', group: 'Puzzles', text: 'Solve the footsteps riddle', now: (s) => c(s, 'riddle-steps'), goal: 1 },
    { id: 'riddle-bottle', group: 'Puzzles', text: 'Solve the neck riddle', now: (s) => c(s, 'riddle-bottle'), goal: 1 },
    { id: 'riddle-sponge', group: 'Puzzles', text: 'Solve the holes riddle', now: (s) => c(s, 'riddle-sponge'), goal: 1 },
    { id: 'secret-title', group: 'Puzzles', text: 'Secret: the front page title hides something', now: (s) => (c(s, 'logoTaps') >= 7 ? 1 : 0), goal: 1, secret: true },
  ];
  const LIST = ACH.slice(0, PICS.length).map((a, i) => ({ ...a, pic: IMG + `badge-${PICS[i]}.webp`, name: NAMES[PICS[i]] || `Badge ${i + 1}` }));
  const ALL_GOAL = LIST.length - 1;
  LIST.forEach((b) => b.id === 'all' && (b.goal = ALL_GOAL));

  const load = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.counts) return { seen: [], days: [], unlocked: {}, ...s };
    } catch {}
    return { counts: {}, seen: [], days: [], unlocked: {} };
  };
  const save = (s) => {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
    window.dispatchEvent?.(new Event('badges-change')); // account.js saves it to the signed-in account
  };
  // Combine two progress records (this browser + the account): keep the best of each counter and every unlock.
  function merge(remote) {
    const s = load();
    const r = remote && remote.counts ? remote : { counts: {} };
    for (const [k, v] of Object.entries(r.counts)) if (typeof v === 'number') s.counts[k] = Math.max(s.counts[k] || 0, v);
    s.days = [...new Set([...(s.days || []), ...(r.days || [])])].slice(-400);
    s.seen = [...new Set([...(s.seen || []), ...(r.seen || [])])].slice(-200);
    for (const [id, t] of Object.entries(r.unlocked || {})) s.unlocked[id] = Math.min(s.unlocked[id] || Infinity, t);
    unlockNew(s);
    save(s);
    return s;
  }
  const add = (s, k, n = 1) => (s.counts[k] = (s.counts[k] || 0) + n);
  const max = (s, k, v) => (s.counts[k] = Math.max(s.counts[k] || 0, v));

  // Turn a game event into counter changes.
  function apply(s, ev, d) {
    const gameDone = () => {
      add(s, 'games');
      const now = new Date();
      const day = now.toISOString().slice(0, 10);
      if (!s.days.includes(day)) s.days.push(day);
      if (now.getDay() === 0 || now.getDay() === 6) add(s, 'weekend');
    };
    switch (ev) {
      case 'doodle-guess': add(s, 'doodle.guesses'); break;
      case 'doodle-drawn': add(s, 'doodle.drawnGuessed'); break;
      case 'doodle-game':
        gameDone(); add(s, 'doodle.games');
        if (d.place === 1 && d.players >= 2) add(s, 'doodle.wins');
        break;
      case 'rare-run': {
        gameDone(); add(s, 'rare.runs');
        if (d.mode === 'daily') add(s, 'rare.daily');
        if (d.mode === 'party') add(s, 'rare.party');
        if (d.mode === 'party' && d.players >= 2 && d.place === 1) add(s, 'rare.partyWins');
        for (const t of d.tiers) if (t) add(s, 'rare.' + t);
        const ok = d.tiers.filter(Boolean).length;
        add(s, 'rare.accepted', ok);
        max(s, 'rare.bestAccepted', ok);
        if (d.perfect) add(s, 'rare.perfect');
        max(s, 'rare.best', d.score);
        break;
      }
      case 'pop-game': {
        gameDone(); add(s, 'pop.games');
        add(s, 'pop.accepted', d.accepted); add(s, 'pop.heartsEarned', d.heartsEarned); add(s, 'pop.rarePlus', d.rarePlus);
        if (d.fastestMs !== null && d.fastestMs < 3000) add(s, 'pop.quick');
        if (d.place <= 3) add(s, 'pop.top3');
        if (d.place === 1) add(s, 'pop.wins');
        if (d.players >= 4) add(s, 'pop.bigGames');
        break;
      }
      case 'logo-tap': add(s, 'logoTaps'); break;
      default: if (RIDDLES[ev]) s.counts[ev] = 1;
    }
  }

  function unlockNew(s) {
    const fresh = [];
    for (let pass = 0; pass < 2; pass++) // collector / all depend on other unlocks
      for (const b of LIST) if (!s.unlocked[b.id] && b.now(s) >= b.goal) { s.unlocked[b.id] = Date.now(); fresh.push(b); }
    return fresh;
  }

  function record(ev, data = {}, runId) {
    const s = load();
    if (runId) {
      if (s.seen.includes(runId)) return [];
      s.seen = [...s.seen.slice(-199), runId];
    }
    apply(s, ev, data);
    const fresh = unlockNew(s);
    save(s);
    fresh.forEach((b, i) => setTimeout(() => toast(b), 900 + i * 1800));
    return fresh;
  }

  function toast(b) {
    const t = document.createElement('div');
    t.setAttribute('role', 'status');
    t.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translate(-50%,20px);opacity:0;z-index:9999;display:flex;align-items:center;gap:12px;' +
      'padding:10px 18px 10px 10px;border-radius:999px;background:#fff;color:#1F1A3D;font:700 15px/1.3 "DM Sans","Nunito",system-ui,sans-serif;' +
      'box-shadow:0 18px 32px -14px rgba(76,29,149,.45),inset 0 -5px 10px rgba(76,29,149,.08),inset 0 5px 8px #fff;transition:transform .35s cubic-bezier(.34,1.56,.64,1),opacity .25s';
    const img = new Image(); img.src = b.pic; img.alt = ''; img.width = img.height = 52;
    const txt = document.createElement('div');
    txt.innerHTML = '<div style="font-size:12px;letter-spacing:1px;color:#7C3AED">BADGE UNLOCKED</div>';
    txt.append(b.name);
    t.append(img, txt);
    document.body.append(t);
    requestAnimationFrame(() => { t.style.transform = 'translate(-50%,0)'; t.style.opacity = '1'; });
    setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 400); }, 3200);
  }

  const norm = (x) => String(x).toLowerCase().replace(/[^a-z0-9]/g, '');
  function solve(id, answer) {
    const r = RIDDLES[id];
    if (!r || !r.a.includes(norm(answer))) return false;
    record(id);
    return true;
  }

  window.Badges = { LIST, RIDDLES, record, solve, merge, state: load, reset: () => localStorage.removeItem(KEY) };
})();
