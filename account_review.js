// =========================================================================
// account_review.js — Accounts, Progress Auto-Save, Error Section & Bookmarks
// Plug-and-play extension for HKDSE Chemistry Master (load LAST)
// =========================================================================
(function () {
  'use strict';
  if (window.__chemAccountReviewLoaded) return;
  window.__chemAccountReviewLoaded = true;

  const ACCOUNTS_KEY = 'hkdse_chem_accounts_v1';
  const SESSION_KEY = 'hkdse_chem_session_v1';
  const GUEST_KEY = 'hkdse_chem_guest_v1';

  const revState = {
    currentUser: null, // null = Guest
    errors: [],        // [{ uid, modeLabel, prompt, options, answerText, explanation }]
    bookmarks: [],     // [{ uid, modeLabel, prompt, options, answerText, explanation }]
    drillMode: null,   // 'errors' | 'bookmarks'
    drillDeck: [],
    drillCurrent: null,
    drillAnswered: false,
    drillCount: 0
  };

  let lastStarSig = '';
  let lastErrCount = -1;
  let lastBmCount = -1;
  let lastUserLabel = null;

  // =========================================================================
  // 1. CRYPTO & STORAGE HELPERS
  // =========================================================================
  async function hashPassword(pw) {
    if (window.crypto && window.crypto.subtle) {
      const buf = new TextEncoder().encode(pw);
      const hash = await crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 2166136261;
    for (let i = 0; i < pw.length; i++) {
      h ^= pw.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'fb_' + (h >>> 0).toString(16);
  }

  function loadAccounts() {
    try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || {}; }
    catch (e) { return {}; }
  }

  function saveAccounts(accs) {
    try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accs)); } catch (e) {}
  }

  function collectTopicProgress() {
    const prog = {};
    ['metals', 'acids', 'redox', 'organic'].forEach(id => {
      try {
        const raw = localStorage.getItem('chem-progress-' + id);
        if (raw) prog[id] = JSON.parse(raw);
      } catch (e) {}
    });
    return prog;
  }

  function applyTopicProgress(prog) {
    ['metals', 'acids', 'redox', 'organic'].forEach(id => {
      try {
        if (prog && Array.isArray(prog[id])) {
          localStorage.setItem('chem-progress-' + id, JSON.stringify(prog[id]));
        } else {
          localStorage.removeItem('chem-progress-' + id);
        }
      } catch (e) {}
    });
  }

  function snapshotProgress() {
    const st = typeof state !== 'undefined' ? state : { score: 0, streak: 0, weaknessQueue: [] };
    return {
      score: Number(st.score) || 0,
      streak: Number(st.streak) || 0,
      weaknessQueue: Array.isArray(st.weaknessQueue) ? st.weaknessQueue : [],
      errors: revState.errors,
      bookmarks: revState.bookmarks,
      topicProgress: collectTopicProgress()
    };
  }

  function applyProgress(data) {
    if (!data) data = {};
    if (typeof state !== 'undefined') {
      state.score = Number(data.score) || 0;
      state.streak = Number(data.streak) || 0;
      state.weaknessQueue = Array.isArray(data.weaknessQueue) ? data.weaknessQueue : [];
    }
    revState.errors = Array.isArray(data.errors) ? data.errors : [];
    revState.bookmarks = Array.isArray(data.bookmarks) ? data.bookmarks : [];
    applyTopicProgress(data.topicProgress || {});
    updateReviewBadges();
    if (typeof window.updateHUD === 'function') window.updateHUD();
    const grid = document.getElementById('topic-hub-grid');
    if (grid && typeof window.renderTopicGrid === 'function') {
      grid.innerHTML = window.renderTopicGrid();
    }
  }

  function persistCurrentProgress() {
    const snap = snapshotProgress();
    if (revState.currentUser) {
      const accs = loadAccounts();
      if (accs[revState.currentUser]) {
        accs[revState.currentUser].data = snap;
        saveAccounts(accs);
      }
    } else {
      try { localStorage.setItem(GUEST_KEY, JSON.stringify(snap)); } catch (e) {}
    }
  }

  // =========================================================================
  // 2. EXTRACT CURRENT ACTIVE QUESTION ACROSS ALL 12 MODES
  // =========================================================================
  function isVis(id) {
    const el = document.getElementById(id);
    return !!(el && !el.classList.contains('hidden'));
  }

  function getCurrentActiveQuestion() {
    const m = typeof state !== 'undefined' ? state.mode : null;
    if (!m) return null;

    if ((m === 1 || m === 2 || m === 3) && state.currentQ && isVis('screen-game')) {
      const q = state.currentQ;
      const ans = m === 1
        ? `${q.modelObs} (Ox: ${q.oxidized}, Red: ${q.reduced})`
        : m === 2 ? q.model : (q.type === 'mcq' ? q.answer : q.model);
      return {
        uid: `m${m}:${q.id || q.prompt}`,
        modeLabel: m === 1 ? 'Mode 1: Color-Shift' : m === 2 ? 'Mode 2: Half-Eq' : 'Mode 3: Boss Rush',
        prompt: q.prompt,
        options: (m === 3 && q.type === 'mcq') ? [...q.options] : null,
        answerText: ans,
        explanation: q.explanation || q.note || ''
      };
    }

    if (m === 4 && typeof m4State !== 'undefined' && isVis('screen-mode4')) {
      if (m4State.subMode === 'drill' && m4State.drillCurrent) {
        const sp = m4State.drillCurrent;
        return {
          uid: `m4d:${sp.id}`,
          modeLabel: 'Mode 4: Color Drill',
          prompt: `State the exact HKEAA colour of ${sp.formula}${sp.state} (${sp.name}).`,
          options: [sp.color, ...sp.traps.slice(0, 3)],
          answerText: sp.color,
          explanation: `${sp.formula}${sp.state} (${sp.name}) is ${sp.color} (Table ${sp.table}).`
        };
      }
      if (m4State.subMode === 'typing' && m4State.typeCurrent) {
        const sp = m4State.typeCurrent;
        return {
          uid: `m4t:${sp.id}`,
          modeLabel: 'Mode 4: Color Typing',
          prompt: `Type the exact HKEAA colour of ${sp.formula}${sp.state} (${sp.name}).`,
          options: [sp.color, ...sp.traps.slice(0, 3)],
          answerText: sp.color,
          explanation: `${sp.formula}${sp.state} (${sp.name}) is ${sp.color} (Table ${sp.table}).`
        };
      }
    }

    if (m === 5 && typeof m5State !== 'undefined' && m5State.current && isVis('m5-panel-duel')) {
      const q = m5State.current;
      return {
        uid: `m5:${q.prompt}`,
        modeLabel: 'Mode 5: E.C.S. Arena',
        prompt: q.prompt,
        options: [...q.options],
        answerText: q.answer,
        explanation: q.explanation.replace(/<[^>]+>/g, '')
      };
    }

    const quizSources = [
      { mode: 6, panel: 'm6-panel-drill', obj: () => typeof m6State !== 'undefined' && m6State.current, label: 'Mode 6: Electrolysis' },
      { mode: 7, panel: 'm7-panel-blitz', obj: () => typeof m7State !== 'undefined' && m7State.blitzCurrent, label: 'Mode 7: Rule Blitz' },
      { mode: 8, panel: 'm8-panel-quiz',  obj: () => typeof m8State !== 'undefined' && m8State.current, label: 'Mode 8: Three Acids' },
      { mode: 9, panel: 'm9-panel-quiz',  obj: () => typeof m9State !== 'undefined' && m9State.current, label: 'Mode 9: Organic Lab' },
      { mode: 10, panel: 'm10-panel-quiz', obj: () => typeof m10State !== 'undefined' && m10State.current, label: 'Mode 10: Hazard Safety' },
      { mode: 11, panel: 'm11-panel-quiz', obj: () => typeof m11State !== 'undefined' && m11State.qCurrent, label: 'Mode 11: Metals Quiz' },
      { mode: 12, panel: 'm12-panel-quiz', obj: () => typeof m12State !== 'undefined' && m12State.qCurrent, label: 'Mode 12: Acids Quiz' }
    ];

    for (const src of quizSources) {
      if (m === src.mode && isVis(src.panel)) {
        const q = src.obj();
        if (q) {
          return {
            uid: `m${src.mode}:${q.id || q.prompt}`,
            modeLabel: src.label,
            prompt: q.prompt,
            options: Array.isArray(q.options) ? [...q.options] : null,
            answerText: Array.isArray(q.options) ? q.options[q.ans] : '',
            explanation: q.exp || ''
          };
        }
      }
    }

    if (m === 11 && isVis('m11-panel-extractor') && typeof m11State !== 'undefined' && m11State.extCurrent) {
      const c = m11State.extCurrent;
      const map = { electrolysis: 'Electrolysis of Molten Ore', carbon: 'Carbon Reduction', heating: 'Direct Heating' };
      return {
        uid: `m11ext:${c.metal}`,
        modeLabel: 'Mode 11: Extraction Sorter',
        prompt: `What is the industrial extraction method for ${c.metal}?`,
        options: ['Electrolysis of Molten Ore', 'Carbon Reduction', 'Direct Heating'],
        answerText: map[c.method],
        explanation: c.note
      };
    }
    if (m === 11 && isVis('m11-panel-typing') && typeof m11TypeState !== 'undefined' && m11TypeState.current) {
      const it = m11TypeState.current;
      return {
        uid: `m11type:${it.id}`,
        modeLabel: 'Mode 11: Metals Typing',
        prompt: `State the exact HKEAA colour/observation for ${it.item} (${it.sub}).`,
        options: null,
        answerText: it.color,
        explanation: `${it.item} (${it.sub}) → ${it.color}.`
      };
    }

    if (m === 12 && isVis('m12-panel-cations') && typeof m12State !== 'undefined' && m12State.catCurrent) {
      const { c, reagent, correct } = m12State.catCurrent;
      return {
        uid: `m12cat:${c.ion}:${reagent}`,
        modeLabel: 'Mode 12: Cation Lab',
        prompt: `${reagent} is added dropwise, then in EXCESS, to ${c.ion}. What is observed?`,
        options: [correct, 'White ppt → Insoluble (no change)', 'White ppt → Redissolves (colourless)', 'No observable change → No observable change'].filter((v, i, a) => a.indexOf(v) === i),
        answerText: correct,
        explanation: c.note
      };
    }
    if (m === 12 && isVis('m12-panel-salts') && typeof m12State !== 'undefined' && m12State.saltCurrent) {
      const s = m12State.saltCurrent;
      const map = { A: 'Method A: Precipitation', B: 'Method B: Acid + Excess Insoluble Base', C: 'Method C: Titration + Crystallisation' };
      return {
        uid: `m12salt:${s.salt}`,
        modeLabel: 'Mode 12: Salt Prep',
        prompt: `Choose the correct preparation method for ${s.salt}.`,
        options: [map.A, map.B, map.C],
        answerText: map[s.method],
        explanation: s.note
      };
    }

    return null;
  }

  // =========================================================================
  // 3. BOOKMARK & ERROR BANK OPERATIONS
  // =========================================================================
  function isBookmarked(uid) {
    return revState.bookmarks.some(b => b.uid === uid);
  }

  window.toggleStarCurrentQuestion = function () {
    const q = getCurrentActiveQuestion();
    if (!q) return;
    const idx = revState.bookmarks.findIndex(b => b.uid === q.uid);
    if (idx === -1) {
      revState.bookmarks.unshift(q);
    } else {
      revState.bookmarks.splice(idx, 1);
    }
    persistCurrentProgress();
    updateReviewBadges();
  };

  function recordErrorQuestion(q) {
    if (!q || !q.uid) return;
    if (!revState.errors.some(e => e.uid === q.uid)) {
      revState.errors.unshift(q);
      persistCurrentProgress();
      updateReviewBadges();
    }
  }

  window.removeErrorItem = function (uid) {
    revState.errors = revState.errors.filter(e => e.uid !== uid);
    persistCurrentProgress();
    updateReviewBadges();
    renderReviewScreen('errors');
  };

  window.removeBookmarkItem = function (uid) {
    revState.bookmarks = revState.bookmarks.filter(b => b.uid !== uid);
    persistCurrentProgress();
    updateReviewBadges();
    renderReviewScreen('bookmarks');
  };

  function updateReviewBadges() {
    const errBadge = document.getElementById('hud-err-count');
    const bmBadge = document.getElementById('hud-bm-count');
    const accLabel = document.getElementById('hud-acc-label');
    const starBtn = document.getElementById('hud-star-btn');

    if (errBadge && lastErrCount !== revState.errors.length) {
      lastErrCount = revState.errors.length;
      errBadge.textContent = lastErrCount;
    }
    if (bmBadge && lastBmCount !== revState.bookmarks.length) {
      lastBmCount = revState.bookmarks.length;
      bmBadge.textContent = lastBmCount;
    }
    const userText = revState.currentUser ? revState.currentUser : 'Login';
    if (accLabel && lastUserLabel !== userText) {
      lastUserLabel = userText;
      accLabel.textContent = userText;
    }

    if (starBtn) {
      const q = getCurrentActiveQuestion();
      const nextSig = !q ? 'none' : (isBookmarked(q.uid) ? 'starred' : 'unstarred');
      if (nextSig !== lastStarSig) {
        lastStarSig = nextSig;
        if (nextSig === 'none') {
          starBtn.className = 'hidden';
        } else if (nextSig === 'starred') {
          starBtn.innerHTML = '<span>★</span><span>Starred</span>';
          starBtn.className = 'flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500/25 border border-amber-400 text-amber-300 font-bold transition';
        } else {
          starBtn.innerHTML = '<span>☆</span><span>Star Q</span>';
          starBtn.className = 'flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-amber-300 font-semibold transition';
        }
      }
    }
  }

  // =========================================================================
  // 4. INJECT HUD BUTTONS, ACCOUNT MODAL & ERROR/BOOKMARK SCREENS
  // =========================================================================
  function injectUI() {
    const hudRight = document.querySelector('header .flex.flex-wrap.items-center.gap-2');
    if (hudRight && !document.getElementById('hud-acc-btn')) {
      const starBtn = document.createElement('button');
      starBtn.id = 'hud-star-btn';
      starBtn.type = 'button';
      starBtn.className = 'hidden';
      starBtn.onclick = () => window.toggleStarCurrentQuestion();

      const errBtn = document.createElement('button');
      errBtn.id = 'hud-err-btn';
      errBtn.type = 'button';
      errBtn.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/35 text-rose-200 transition';
      errBtn.innerHTML = '<span>❌ Errors</span><span id="hud-err-count" class="font-mono font-bold text-rose-300 bg-rose-900/80 px-1.5 rounded">0</span>';
      errBtn.onclick = () => openReviewSection('errors');

      const bmBtn = document.createElement('button');
      bmBtn.id = 'hud-bm-btn';
      bmBtn.type = 'button';
      bmBtn.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-950/50 hover:bg-amber-900/60 border border-amber-500/35 text-amber-200 transition';
      bmBtn.innerHTML = '<span>⭐ Bookmarks</span><span id="hud-bm-count" class="font-mono font-bold text-amber-300 bg-amber-900/80 px-1.5 rounded">0</span>';
      bmBtn.onclick = () => openReviewSection('bookmarks');

      const accBtn = document.createElement('button');
      accBtn.id = 'hud-acc-btn';
      accBtn.type = 'button';
      accBtn.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-950/60 hover:bg-indigo-900/70 border border-indigo-500/40 text-indigo-200 font-semibold transition';
      accBtn.innerHTML = '<span>👤</span><span id="hud-acc-label">Login</span>';
      accBtn.onclick = () => openAccountModal();

      hudRight.appendChild(starBtn);
      hudRight.appendChild(errBtn);
      hudRight.appendChild(bmBtn);
      hudRight.appendChild(accBtn);
    }

    const mainEl = document.querySelector('main');
    if (mainEl && !document.getElementById('screen-review-hub')) {
      const sec = document.createElement('section');
      sec.id = 'screen-review-hub';
      sec.className = 'hidden space-y-5';
      sec.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-3">
          <button onclick="goHome()" class="text-sm text-slate-300 hover:text-white flex items-center gap-1.5 transition">← Back to Hub</button>
          <div class="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-sm gap-1">
            <button id="rev-tab-errors" onclick="openReviewSection('errors')" class="px-3.5 py-1.5 rounded-lg font-bold transition">❌ Error Section</button>
            <button id="rev-tab-bookmarks" onclick="openReviewSection('bookmarks')" class="px-3.5 py-1.5 rounded-lg font-bold transition">⭐ Bookmarks</button>
          </div>
        </div>

        <div id="rev-list-view" class="glass-card rounded-2xl p-6 sm:p-7 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div>
              <h2 id="rev-title" class="text-xl sm:text-2xl font-extrabold text-white"></h2>
              <p id="rev-subtitle" class="text-sm text-slate-300 mt-0.5"></p>
            </div>
            <button id="rev-start-drill-btn" onclick="startReviewDrill()" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 hover:opacity-95 text-slate-950 font-extrabold text-sm transition">
              🎯 Practice These Questions →
            </button>
          </div>
          <div id="rev-items-container" class="space-y-3"></div>
        </div>

        <div id="rev-drill-view" class="hidden glass-card rounded-2xl p-6 sm:p-7 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <button onclick="exitReviewDrill()" class="text-xs px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold">← Back to List</button>
              <span id="rev-drill-mode-tag" class="text-xs font-bold uppercase px-2.5 py-1 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40"></span>
            </div>
            <span id="rev-drill-count" class="text-xs font-mono text-slate-300 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">Q1</span>
          </div>
          <div class="rounded-2xl bg-slate-950/70 border border-slate-800 p-6 space-y-2">
            <p id="rev-drill-prompt" class="text-lg sm:text-xl font-bold text-white leading-snug"></p>
          </div>
          <div id="rev-drill-options" class="grid grid-cols-1 gap-3"></div>
          <div id="rev-drill-reveal-wrap" class="hidden">
            <button onclick="revealOpenEndedReview()" class="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm transition">Reveal Model Answer</button>
          </div>
          <div id="rev-drill-fb" class="hidden rounded-xl p-5 border space-y-3">
            <div class="flex items-center gap-3">
              <span id="rev-drill-fb-icon" class="text-2xl"></span>
              <h4 id="rev-drill-fb-title" class="font-bold text-base"></h4>
            </div>
            <div id="rev-drill-fb-details" class="text-sm sm:text-base text-slate-200 space-y-1.5"></div>
            <div class="flex flex-wrap gap-2.5 pt-1">
              <button id="rev-drill-clear-btn" onclick="markErrorMasteredAndNext()" class="hidden px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition">✓ Mastered (Remove from Errors)</button>
              <button onclick="nextReviewDrillQuestion()" class="px-6 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-slate-200 font-bold text-sm transition">Next Question →</button>
            </div>
          </div>
        </div>
      `;
      mainEl.appendChild(sec);
    }

    if (!document.getElementById('account-modal')) {
      const modal = document.createElement('div');
      modal.id = 'account-modal';
      modal.className = 'hidden fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4';
      modal.innerHTML = `
        <div class="glass-card rounded-2xl max-w-md w-full overflow-hidden">
          <div class="p-5 border-b border-slate-800 flex items-center justify-between">
            <div>
              <h3 class="font-bold text-white text-lg">👤 Student Account &amp; Progress</h3>
              <p class="text-xs text-slate-300">Auto-saves score, errors, bookmarks &amp; topic progress.</p>
            </div>
            <button onclick="closeAccountModal()" class="text-slate-400 hover:text-white text-2xl font-bold px-2">&times;</button>
          </div>
          <div id="acc-modal-body" class="p-5 space-y-4 text-sm"></div>
        </div>
      `;
      document.body.appendChild(modal);
    }
  }

  // =========================================================================
  // 5. ACCOUNT MODAL ACTIONS (LOGIN / REGISTER / LOGOUT / EXPORT / IMPORT)
  // =========================================================================
  window.openAccountModal = function () {
    const modal = document.getElementById('account-modal');
    const body = document.getElementById('acc-modal-body');
    if (!modal || !body) return;

    if (revState.currentUser) {
      body.innerHTML = `
        <div class="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/35 space-y-1">
          <div class="text-xs uppercase font-bold text-indigo-300">Signed In As</div>
          <div class="text-xl font-extrabold text-white">${revState.currentUser}</div>
          <div class="text-xs text-slate-300 pt-1">
            Score: <strong class="text-cyan-300 font-mono">${state.score}</strong> •
            Errors: <strong class="text-rose-300 font-mono">${revState.errors.length}</strong> •
            Bookmarks: <strong class="text-amber-300 font-mono">${revState.bookmarks.length}</strong>
          </div>
        </div>
        <div class="space-y-2">
          <div class="text-xs font-bold uppercase text-slate-400">Backup / Transfer Progress (JSON)</div>
          <div class="grid grid-cols-2 gap-2">
            <button onclick="exportAccountJSON()" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-semibold text-xs border border-slate-700">📋 Copy Save Code</button>
            <button onclick="importAccountJSON()" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 font-semibold text-xs border border-slate-700">📥 Import Save Code</button>
          </div>
        </div>
        <div id="acc-msg" class="hidden text-xs font-semibold px-3 py-2 rounded-lg"></div>
        <button onclick="logoutAccount()" class="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold transition">Log Out</button>
      `;
    } else {
      body.innerHTML = `
        <div class="space-y-3">
          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-1">Username</label>
            <input id="acc-user" type="text" placeholder="e.g. huss_huss_huss" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-indigo-400 focus:outline-none" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-1">Password / PIN</label>
            <input id="acc-pass" type="password" placeholder="At least 4 characters" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-indigo-400 focus:outline-none" />
          </div>
          <div id="acc-msg" class="hidden text-xs font-semibold px-3 py-2 rounded-lg"></div>
          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <button onclick="handleAuth('login')" class="py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold transition">Log In</button>
            <button onclick="handleAuth('register')" class="py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition">Create Account</button>
          </div>
        </div>
      `;
    }
    modal.classList.remove('hidden');
  };

  window.closeAccountModal = function () {
    document.getElementById('account-modal')?.classList.add('hidden');
  };

  function showAccMsg(text, isErr) {
    const el = document.getElementById('acc-msg');
    if (!el) return;
    el.textContent = text;
    el.className = isErr
      ? 'text-xs font-semibold px-3 py-2 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300'
      : 'text-xs font-semibold px-3 py-2 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300';
    el.classList.remove('hidden');
  }

  window.handleAuth = async function (type) {
    const u = (document.getElementById('acc-user')?.value || '').trim();
    const p = (document.getElementById('acc-pass')?.value || '').trim();
    if (u.length < 2 || p.length < 4) {
      showAccMsg('Username (2+ chars) and Password (4+ chars) required.', true);
      return;
    }
    const accs = loadAccounts();
    const hash = await hashPassword(p);

    if (type === 'register') {
      if (accs[u]) { showAccMsg('Username already exists. Please log in.', true); return; }
      accs[u] = { hash, data: snapshotProgress() };
      saveAccounts(accs);
      revState.currentUser = u;
      localStorage.setItem(SESSION_KEY, u);
      updateReviewBadges();
      showAccMsg('Account created & current progress saved!', false);
      setTimeout(() => closeAccountModal(), 650);
    } else {
      if (!accs[u] || accs[u].hash !== hash) {
        showAccMsg('Invalid username or password.', true);
        return;
      }
      revState.currentUser = u;
      localStorage.setItem(SESSION_KEY, u);
      applyProgress(accs[u].data);
      showAccMsg(`Welcome back, ${u}! Progress loaded.`, false);
      setTimeout(() => closeAccountModal(), 650);
    }
  };

  window.logoutAccount = function () {
    persistCurrentProgress();
    revState.currentUser = null;
    localStorage.removeItem(SESSION_KEY);
    let guestData = {};
    try { guestData = JSON.parse(localStorage.getItem(GUEST_KEY)) || {}; } catch (e) {}
    applyProgress(guestData);
    closeAccountModal();
  };

  window.exportAccountJSON = function () {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(snapshotProgress()))));
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => showAccMsg('Save code copied to clipboard!', false));
    } else {
      window.prompt('Copy your save code:', code);
    }
  };

  window.importAccountJSON = function () {
    const code = window.prompt('Paste your exported save code:');
    if (!code) return;
    try {
      const parsed = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
      applyProgress(parsed);
      persistCurrentProgress();
      showAccMsg('Progress imported successfully!', false);
    } catch (e) {
      showAccMsg('Invalid save code format.', true);
    }
  };

  // =========================================================================
  // 6. ERROR SECTION & BOOKMARK SECTION ENGINE
  // =========================================================================
  window.openReviewSection = function (type) {
    revState.drillMode = type;
    if (typeof state !== 'undefined') state.mode = null;
    if (typeof window.showScreen === 'function') window.showScreen('screen-review-hub');
    renderReviewScreen(type);
    updateReviewBadges();
  };

  function renderReviewScreen(type) {
    const isErr = (type === 'errors');
    document.getElementById('rev-tab-errors').className = isErr
      ? 'px-3.5 py-1.5 rounded-lg font-bold bg-rose-500 text-white transition'
      : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
    document.getElementById('rev-tab-bookmarks').className = !isErr
      ? 'px-3.5 py-1.5 rounded-lg font-bold bg-amber-400 text-slate-950 transition'
      : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';

    document.getElementById('rev-list-view').classList.remove('hidden');
    document.getElementById('rev-drill-view').classList.add('hidden');

    const items = isErr ? revState.errors : revState.bookmarks;
    document.getElementById('rev-title').textContent = isErr ? `❌ Error Section (${items.length})` : `⭐ Bookmarked Questions (${items.length})`;
    document.getElementById('rev-subtitle').textContent = isErr
      ? 'Focus strictly on questions you got wrong. Clear them once mastered.'
      : 'Questions you starred to review before exams.';

    const startBtn = document.getElementById('rev-start-drill-btn');
    startBtn.classList.toggle('hidden', items.length === 0);

    const container = document.getElementById('rev-items-container');
    if (items.length === 0) {
      container.innerHTML = `<div class="p-8 text-center rounded-2xl bg-slate-900/60 border border-slate-800 text-slate-400">
        ${isErr ? 'No errors recorded yet! Any question you miss in any mode will appear here.' : 'No bookmarked questions yet! Tap "☆ Star Q" in the top bar while playing any mode.'}
      </div>`;
      return;
    }

    container.innerHTML = items.map(item => `
      <div class="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold uppercase px-2.5 py-0.5 rounded bg-slate-950 border border-slate-700 ${isErr ? 'text-rose-300' : 'text-amber-300'}">${item.modeLabel}</span>
          <button onclick="${isErr ? 'removeErrorItem' : 'removeBookmarkItem'}('${item.uid.replace(/'/g, "\\'")}')" class="text-xs text-slate-400 hover:text-rose-300 font-semibold">✕ Remove</button>
        </div>
        <p class="text-sm sm:text-base font-bold text-white">${item.prompt}</p>
        <div class="text-xs sm:text-sm text-emerald-300 font-mono"><strong>Model Answer:</strong> ${item.answerText}</div>
        ${item.explanation ? `<p class="text-xs text-slate-400">${item.explanation}</p>` : ''}
      </div>
    `).join('');
  }

  window.startReviewDrill = function () {
    const items = revState.drillMode === 'errors' ? revState.errors : revState.bookmarks;
    if (items.length === 0) return;
    revState.drillDeck = typeof shuffle === 'function' ? shuffle(items) : [...items];
    revState.drillCount = 0;
    document.getElementById('rev-list-view').classList.add('hidden');
    document.getElementById('rev-drill-view').classList.remove('hidden');
    nextReviewDrillQuestion();
  };

  window.exitReviewDrill = function () {
    renderReviewScreen(revState.drillMode || 'errors');
  };

  window.nextReviewDrillQuestion = function () {
    if (revState.drillDeck.length === 0) {
      exitReviewDrill();
      return;
    }
    const q = revState.drillDeck.pop();
    revState.drillCurrent = q;
    revState.drillCount++;
    revState.drillAnswered = false;

    document.getElementById('rev-drill-mode-tag').textContent = q.modeLabel;
    document.getElementById('rev-drill-count').textContent = `Review #${revState.drillCount} (${revState.drillDeck.length} left)`;
    document.getElementById('rev-drill-prompt').textContent = q.prompt;
    document.getElementById('rev-drill-fb').classList.add('hidden');
    document.getElementById('rev-drill-clear-btn').classList.add('hidden');

    const optWrap = document.getElementById('rev-drill-options');
    const revWrap = document.getElementById('rev-drill-reveal-wrap');
    optWrap.innerHTML = '';

    if (Array.isArray(q.options) && q.options.length > 1) {
      revWrap.classList.add('hidden');
      const opts = typeof shuffle === 'function' ? shuffle(q.options) : q.options;
      opts.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'rev-opt-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-left text-sm text-slate-100 transition';
        btn.textContent = opt;
        btn.onclick = () => gradeReviewDrillMCQ(btn, opt, q);
        optWrap.appendChild(btn);
      });
    } else {
      revWrap.classList.remove('hidden');
    }
  };

  function gradeReviewDrillMCQ(clickedBtn, chosen, q) {
    if (revState.drillAnswered) return;
    revState.drillAnswered = true;
    const isCorrect = (chosen === q.answerText);
    document.querySelectorAll('.rev-opt-btn').forEach(btn => {
      btn.disabled = true;
      if (btn.textContent === q.answerText) btn.classList.add('border-emerald-400', 'bg-emerald-950/50', 'text-emerald-300');
      else if (btn === clickedBtn && !isCorrect) btn.classList.add('border-rose-400', 'bg-rose-950/50', 'text-rose-300');
    });

    const fb = document.getElementById('rev-drill-fb');
    if (isCorrect) {
      if (typeof state !== 'undefined') { state.score += 10; state.streak++; }
      fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-3';
      document.getElementById('rev-drill-fb-icon').textContent = '✅';
      document.getElementById('rev-drill-fb-title').textContent = 'Nailed It! (+10 pts)';
      document.getElementById('rev-drill-fb-title').className = 'font-bold text-base text-emerald-300';
      if (revState.drillMode === 'errors') {
        document.getElementById('rev-drill-clear-btn').classList.remove('hidden');
      }
    } else {
      if (typeof state !== 'undefined') state.streak = 0;
      fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-3';
      document.getElementById('rev-drill-fb-icon').textContent = '❌';
      document.getElementById('rev-drill-fb-title').textContent = 'Still Tricky — Keep Reviewing';
      document.getElementById('rev-drill-fb-title').className = 'font-bold text-base text-rose-300';
    }
    document.getElementById('rev-drill-fb-details').innerHTML = `<div><strong class="text-emerald-300">Model Answer:</strong> ${q.answerText}</div><div class="text-slate-300">${q.explanation}</div>`;
    if (typeof window.updateHUD === 'function') window.updateHUD();
    fb.classList.remove('hidden');
  }

  window.revealOpenEndedReview = function () {
    const q = revState.drillCurrent;
    if (!q) return;
    revState.drillAnswered = true;
    document.getElementById('rev-drill-reveal-wrap').classList.add('hidden');
    const fb = document.getElementById('rev-drill-fb');
    fb.className = 'rounded-xl p-5 border border-cyan-500/40 bg-cyan-950/30 space-y-3';
    document.getElementById('rev-drill-fb-icon').textContent = '💡';
    document.getElementById('rev-drill-fb-title').textContent = 'Check Your Answer Against Model';
    document.getElementById('rev-drill-fb-title').className = 'font-bold text-base text-cyan-300';
    document.getElementById('rev-drill-fb-details').innerHTML = `<div class="font-mono text-white">${q.answerText}</div><div class="text-slate-300">${q.explanation}</div>`;
    if (revState.drillMode === 'errors') {
      document.getElementById('rev-drill-clear-btn').classList.remove('hidden');
    }
    fb.classList.remove('hidden');
  };

  window.markErrorMasteredAndNext = function () {
    if (revState.drillCurrent) {
      revState.errors = revState.errors.filter(e => e.uid !== revState.drillCurrent.uid);
      persistCurrentProgress();
      updateReviewBadges();
    }
    nextReviewDrillQuestion();
  };

  // =========================================================================
  // 7. HOOK NAVIGATION, AUTO-SAVE & AUTOMATIC WRONG-ANSWER CAPTURE
  // =========================================================================
  function hookGlobals() {
    const _prevShow = window.showScreen;
    window.showScreen = function (id) {
      const rev = document.getElementById('screen-review-hub');
      if (rev) rev.classList.add('hidden');
      if (id === 'screen-review-hub') {
        ['screen-home', 'screen-game', 'screen-mode4', 'screen-mode5', 'screen-mode6', 'screen-mode7', 'screen-mode8', 'screen-mode9', 'screen-mode10', 'screen-mode11', 'screen-mode12', 'screen-summary'].forEach(s => {
          document.getElementById(s)?.classList.add('hidden');
        });
        if (rev) rev.classList.remove('hidden');
      } else if (typeof _prevShow === 'function') {
        _prevShow(id);
      }
      setTimeout(updateReviewBadges, 40);
    };

    const _prevHUD = window.updateHUD;
    window.updateHUD = function () {
      if (typeof _prevHUD === 'function') _prevHUD();
      persistCurrentProgress();
      updateReviewBadges();
    };

    const FEEDBACK_IDS = new Set([
      'feedback-box', 'm4-drill-feedback', 'm4-type-feedback', 'm5-duel-feedback',
      'm6-feedback', 'm7-blitz-feedback', 'm8-feedback', 'm9-feedback', 'm10-feedback',
      'm11-q-fb', 'm11-ext-fb', 'm11-type-fb', 'm12-cat-fb', 'm12-salt-fb', 'm12-q-fb'
    ]);

    const mo = new MutationObserver(muts => {
      let shouldCheckStar = false;
      for (const m of muts) {
        const el = m.target;
        if (!el || el.nodeType !== 1) continue;
        if (el.id === 'hud-star-btn' || el.id === 'chem-load-overlay') continue;

        if (m.type === 'attributes' && m.attributeName === 'class') {
          if (FEEDBACK_IDS.has(el.id) && !el.classList.contains('hidden')) {
            const cls = el.className || '';
            if (cls.includes('rose') || cls.includes('red')) {
              const q = getCurrentActiveQuestion();
              if (q) recordErrorQuestion(q);
            }
          }
          shouldCheckStar = true;
        } else if (m.type === 'childList') {
          shouldCheckStar = true;
        }
      }
      if (shouldCheckStar) updateReviewBadges();
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'], childList: true, subtree: true });
  }

  // =========================================================================
  // 8. BOOT & RESTORE SESSION
  // =========================================================================
  function boot() {
    injectUI();
    hookGlobals();
    const savedUser = localStorage.getItem(SESSION_KEY);
    const accs = loadAccounts();
    if (savedUser && accs[savedUser]) {
      revState.currentUser = savedUser;
      applyProgress(accs[savedUser].data);
    } else {
      let guestData = {};
      try { guestData = JSON.parse(localStorage.getItem(GUEST_KEY)) || {}; } catch (e) {}
      applyProgress(guestData);
    }
    updateReviewBadges();

    // Failsafe: ensure loading overlay never blocks the screen past 1.5s
    setTimeout(() => {
      const ov = document.getElementById('chem-load-overlay');
      if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
    }, 1500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();