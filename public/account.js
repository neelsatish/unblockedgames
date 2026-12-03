// Accounts on the client: sign in / create account, and keep badge progress saved to the account.
// Pages call Account.mount(element) for the sign-in box and Account.onChange(fn) to react to sign in / out.
(function () {
  const A = { user: null, off: false, listeners: [] };
  const api = async (method, path, body) => {
    const r = await fetch('/api' + path, {
      method, credentials: 'same-origin',
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
    let j = {};
    try { j = await r.json(); } catch {}
    if (!r.ok) throw Object.assign(new Error(j.error || 'Something went wrong. Try again.'), { status: r.status });
    return j;
  };
  const emit = () => A.listeners.forEach((fn) => fn(A));

  let saveTimer = 0;
  let merging = false;
  const push = () => {
    if (!A.user || !window.Badges) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => api('PUT', '/progress', { progress: Badges.state() }).catch(() => {}), 800);
  };
  window.addEventListener('badges-change', () => { if (!merging) push(); });

  function adopt(j) {
    A.off = !!j.off; // accounts not switched on for this site yet
    A.user = j.user || null;
    if (A.user) {
      try { localStorage.setItem('dd-name', A.user.name); } catch {}
      if (window.Badges) {
        merging = true;
        Badges.merge(j.progress); // badges earned here before signing in are kept too
        merging = false;
        push();
      }
    }
    emit();
  }

  A.ready = api('GET', '/me').then(adopt, (e) => { A.off = e.status === 503 || e.status === 404; emit(); });
  A.signup = (username, password) => api('POST', '/signup', { username, password, progress: window.Badges ? Badges.state() : {} }).then(adopt);
  A.login = (username, password) => api('POST', '/login', { username, password }).then(adopt);
  A.logout = () => api('POST', '/logout', {}).then(() => {
    A.user = null;
    window.Badges?.reset(); // the next person on this computer starts fresh
    try { localStorage.removeItem('dd-name'); } catch {}
    emit();
  });
  A.leaderboard = () => api('GET', '/leaderboard').then((j) => j.top || []);
  A.onChange = (fn) => { A.listeners.push(fn); fn(A); };

  // ---------- UI ----------
  const CSS = `
  .acct { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; font: 500 .95rem/1.4 'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif; color: #5B5578; }
  .acct b { color: #1F1A3D; }
  .acct-btn { border: 0; border-radius: 16px; min-height: 40px; padding: 6px 14px; cursor: pointer; font: 800 .95rem 'Outfit', 'Nunito', system-ui, sans-serif; color: #5B21B6; background: #F1ECFC;
    box-shadow: 0 8px 14px -8px rgba(76,29,149,.5), inset 0 -3px 6px rgba(76,29,149,.12), inset 0 3px 5px #fff; transition: transform .2s cubic-bezier(.34,1.56,.64,1); }
  .acct-btn:hover { transform: translateY(-2px); }
  .acct-btn.main { color: #fff; background: linear-gradient(180deg,#7C3AED,#6D28D9); box-shadow: 0 10px 18px -8px rgba(109,40,217,.7), inset 0 -4px 8px rgba(46,16,101,.35), inset 0 4px 6px rgba(255,255,255,.3); }
  .acct-dlg { border: 0; border-radius: 28px; padding: 24px; width: min(380px, calc(100vw - 32px)); color: #1F1A3D; background: linear-gradient(160deg,#fff,#FBF8FF);
    box-shadow: 0 30px 60px -20px rgba(76,29,149,.5), inset 0 -7px 14px rgba(76,29,149,.09), inset 0 7px 12px #fff; font: 500 1rem/1.5 'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif; }
  .acct-dlg::backdrop { background: rgba(31,26,61,.35); }
  .acct-dlg h2 { font: 900 1.6rem/1.2 'Outfit', 'Nunito', system-ui, sans-serif; margin: 0 0 4px; color: #7C3AED; }
  .acct-dlg p { margin: 0 0 14px; color: #5B5578; font-size: .92rem; }
  .acct-dlg label { display: grid; gap: 6px; font-weight: 700; margin-bottom: 12px; }
  .acct-dlg input { border: 0; border-radius: 16px; min-height: 46px; padding: 8px 14px; font: inherit; background: #F1ECFC; box-shadow: inset 4px 4px 10px rgba(76,29,149,.13), inset -4px -4px 10px rgba(255,255,255,.85); }
  .acct-dlg input:focus { background: #fff; outline: 3px solid #7C3AED; outline-offset: 2px; }
  .acct-row { display: flex; gap: 10px; flex-wrap: wrap; }
  .acct-row .acct-btn { flex: 1; min-height: 46px; }
  .acct-err { color: #B91C1C; font-weight: 700; min-height: 1.4em; margin: 0 0 8px; font-size: .9rem; }
  .acct-x { position: absolute; top: 14px; right: 16px; border: 0; background: none; font-size: 1.4rem; cursor: pointer; color: #5B5578; min-width: 44px; min-height: 44px; }`;
  let dlg = null;
  function dialog() {
    if (dlg) return dlg;
    const st = document.createElement('style');
    st.textContent = CSS;
    document.head.append(st);
    dlg = document.createElement('dialog');
    dlg.className = 'acct-dlg';
    dlg.innerHTML = `<button class="acct-x" type="button" aria-label="Close">&times;</button>
      <h2>Your account</h2><p>Keep your badges on any device and save your name so nobody else can use it. No email needed.</p>
      <form method="dialog" novalidate>
        <label>Username<input name="u" autocomplete="username" maxlength="16" required></label>
        <label>Password<input name="p" type="password" autocomplete="current-password" maxlength="72" required></label>
        <p class="acct-err" role="alert"></p>
        <div class="acct-row"><button class="acct-btn main" value="login">Sign in</button><button class="acct-btn" value="signup">Create account</button></div>
      </form>`;
    document.body.append(dlg);
    const form = dlg.querySelector('form');
    const err = dlg.querySelector('.acct-err');
    dlg.querySelector('.acct-x').onclick = () => dlg.close();
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const mode = e.submitter?.value || 'login';
      err.textContent = '';
      form.querySelectorAll('button').forEach((b) => (b.disabled = true));
      try {
        await (mode === 'signup' ? A.signup : A.login)(form.u.value.trim(), form.p.value);
        form.reset();
        dlg.close();
      } catch (x) {
        err.textContent = x.message;
      } finally {
        form.querySelectorAll('button').forEach((b) => (b.disabled = false));
      }
    });
    return dlg;
  }
  A.open = () => { const d = dialog(); d.showModal(); d.querySelector('input').focus(); };

  A.mount = (el) => {
    if (!el) return;
    dialog(); // also injects the styles
    A.onChange(() => {
      el.replaceChildren();
      el.hidden = A.off;
      if (A.off) return;
      el.className = 'acct';
      const msg = document.createElement('span');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'acct-btn';
      if (A.user) {
        msg.innerHTML = 'Signed in as <b></b>';
        msg.querySelector('b').textContent = A.user.name;
        btn.textContent = 'Sign out';
        btn.onclick = () => A.logout().catch(() => {});
      } else {
        msg.textContent = 'Save your badges and name on any device.';
        btn.textContent = 'Sign in or create account';
        btn.classList.add('main');
        btn.onclick = A.open;
      }
      el.append(msg, btn);
    });
  };

  window.Account = A;
})();
