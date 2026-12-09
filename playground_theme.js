// =========================================================================
// playground_theme.js — ChemistryPlayground (Light & Dark Tactile STEM UI)
// Clean Light/Dark theme switcher + global HKEAA text scrubber (load LAST)
// =========================================================================
(function () {
  'use strict';
  if (window.__chemPlaygroundTheme) return;
  window.__chemPlaygroundTheme = true;

  const THEME_KEY = 'pg_chem_theme_v1';
  let currentTheme = 'light';
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') currentTheme = saved;
  } catch (e) {}

  document.title = 'ChemistryPlayground — Learn Chemistry by Doing';

  // =======================================================================
  // 1. DUAL LIGHT & DARK TACTILE STYLESHEET
  // =======================================================================
  const CSS = `
    /* ---------------------------------------------------------------------
       SHARED TACTILE GEOMETRY (Applies to both Light & Dark)
       --------------------------------------------------------------------- */
    html { font-size: 16px !important; }
    body { background-image: none !important; transition: background-color 0.2s ease, color 0.2s ease; }

    .glass-card {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.15s ease;
    }
    .glass-card:hover { transform: none !important; }
    .ui-float-on-hover { animation: none !important; }
    .chem-flask { filter: none !important; }

    .pg-card {
      border-radius: 20px;
      border-width: 2px;
      border-style: solid;
      transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.2s ease;
    }
    .pg-card:hover { transform: translateY(-2px); }
    .pg-card:active { transform: translateY(2px); }

    /* Tactile 3D-press Buttons */
    .pg-btn-primary {
      background: #10b981 !important;
      color: #ffffff !important;
      border: 2px solid #059669 !important;
      box-shadow: 0 4px 0 #059669 !important;
      border-radius: 9999px;
      font-weight: 800;
      transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.15s ease;
    }
    .pg-btn-primary:hover { background: #059669 !important; }
    .pg-btn-primary:active { transform: translateY(3px) !important; box-shadow: 0 1px 0 #059669 !important; }

    .pg-btn-secondary {
      border-radius: 9999px;
      font-weight: 700;
      transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.15s ease;
    }
    .pg-btn-secondary:active { transform: translateY(3px) !important; }

    button.bg-gradient-to-r {
      background-image: none !important;
      background-color: #10b981 !important;
      color: #ffffff !important;
      border-bottom: 3px solid #059669 !important;
    }
    button.bg-gradient-to-r:hover { background-color: #059669 !important; }

    .pg-solid, .pg-solid *,
    button.bg-indigo-500, button.bg-purple-500, button.bg-purple-600,
    button.bg-pink-500, button.bg-fuchsia-500, button.bg-rose-500, button.bg-rose-600,
    button.bg-cyan-600, button.bg-emerald-500 { color: #ffffff !important; }

    /* ---------------------------------------------------------------------
       LIGHT THEME (html.pg-light)
       --------------------------------------------------------------------- */
    html.pg-light, html.pg-light body { background-color: #f7f8fa !important; color: #111827 !important; }

    html.pg-light header {
      background: rgba(255, 255, 255, 0.96) !important;
      border-bottom: 2px solid #e5e7eb !important;
      backdrop-filter: blur(8px) !important;
    }

    html.pg-light .glass-card {
      background: #ffffff !important;
      border: 2px solid #e5e7eb !important;
      box-shadow: 0 4px 0 #e5e7eb !important;
      color: #111827 !important;
    }
    html.pg-light .glass-card:hover { box-shadow: 0 4px 0 #d1d5db !important; }

    html.pg-light .pg-hero-box {
      background: #ffffff;
      border: 2px solid #e5e7eb;
      box-shadow: 0 6px 0 #e5e7eb;
    }
    html.pg-light .pg-mini-box {
      background: #f8fafc;
      border: 2px solid #e5e7eb;
    }
    html.pg-light .pg-card {
      background: #ffffff;
      border-color: #e5e7eb;
      box-shadow: 0 4px 0 #e5e7eb;
    }
    html.pg-light .pg-card:hover { border-color: #cbd5e1; box-shadow: 0 6px 0 #cbd5e1; }
    html.pg-light .pg-card:active { box-shadow: 0 2px 0 #cbd5e1; }

    html.pg-light .pg-btn-secondary {
      background: #ffffff !important;
      color: #111827 !important;
      border: 2px solid #e5e7eb !important;
      box-shadow: 0 4px 0 #e5e7eb !important;
    }
    html.pg-light .pg-btn-secondary:hover { border-color: #cbd5e1 !important; }
    html.pg-light .pg-btn-secondary:active { box-shadow: 0 1px 0 #e5e7eb !important; }

    html.pg-light #chem-load-overlay { background: #ffffff !important; color: #111827 !important; }
    html.pg-light .chem-load-title { color: #059669 !important; }
    html.pg-light .chem-load-tip { color: #4b5563 !important; }
    html.pg-light .chem-load-bar { background: #e5e7eb !important; }
    html.pg-light .chem-load-bar-fill { background: #10b981 !important; }

    /* Light-mode overrides for inner screens & modals */
    html.pg-light .bg-slate-950, html.pg-light .bg-slate-950\\/70, html.pg-light .bg-slate-950\\/80, html.pg-light .bg-slate-950\\/90, html.pg-light .bg-slate-950\\/60 { background-color: #f8fafc !important; }
    html.pg-light .bg-slate-900, html.pg-light .bg-slate-900\\/90, html.pg-light .bg-slate-900\\/70, html.pg-light .bg-slate-900\\/60, html.pg-light .bg-slate-900\\/50, html.pg-light .bg-slate-900\\/40 { background-color: #ffffff !important; }
    html.pg-light .bg-slate-800, html.pg-light .bg-slate-800\\/80 { background-color: #f1f5f9 !important; }
    html.pg-light .hover\\:bg-slate-800:hover, html.pg-light .hover\\:bg-slate-700:hover, html.pg-light .hover\\:bg-slate-900\\/50:hover, html.pg-light .hover\\:bg-slate-900\\/40:hover { background-color: #f1f5f9 !important; }

    html.pg-light #weakness-modal, html.pg-light #ref-modal, html.pg-light #account-modal { background-color: rgba(17, 24, 39, 0.55) !important; }

    html.pg-light .border-slate-800, html.pg-light .border-slate-700, html.pg-light .border-slate-600,
    html.pg-light .border-slate-800\\/80, html.pg-light .border-slate-800\\/70, html.pg-light .border-slate-800\\/60 { border-color: #e5e7eb !important; }
    html.pg-light .divide-slate-800\\/60 > :not([hidden]) ~ :not([hidden]),
    html.pg-light .divide-slate-800\\/70 > :not([hidden]) ~ :not([hidden]),
    html.pg-light .divide-slate-800\\/80 > :not([hidden]) ~ :not([hidden]) { border-color: #e5e7eb !important; }

    html.pg-light .text-white { color: #111827 !important; }
    html.pg-light .text-slate-100, html.pg-light .text-slate-200 { color: #1f2937 !important; }
    html.pg-light .text-slate-300 { color: #4b5563 !important; }
    html.pg-light .text-slate-400, html.pg-light .text-slate-500 { color: #6b7280 !important; }
    html.pg-light .hover\\:text-white:hover { color: #111827 !important; }

    html.pg-light button.bg-white.text-slate-950 { background-color: #111827 !important; color: #ffffff !important; }
    html.pg-light button.bg-white.text-slate-950:hover { background-color: #1f2937 !important; }

    html.pg-light .text-cyan-200, html.pg-light .text-cyan-300, html.pg-light .text-cyan-400, html.pg-light .text-sky-300, html.pg-light .text-sky-400 { color: #0284c7 !important; }
    html.pg-light .text-indigo-200, html.pg-light .text-indigo-300, html.pg-light .text-indigo-400 { color: #4f46e5 !important; }
    html.pg-light .text-emerald-200, html.pg-light .text-emerald-300, html.pg-light .text-emerald-400, html.pg-light .text-teal-200, html.pg-light .text-teal-300, html.pg-light .text-teal-400 { color: #059669 !important; }
    html.pg-light .text-amber-200, html.pg-light .text-amber-300, html.pg-light .text-amber-400, html.pg-light .text-yellow-200, html.pg-light .text-yellow-300, html.pg-light .text-yellow-400, html.pg-light .text-orange-300, html.pg-light .text-orange-400 { color: #d97706 !important; }
    html.pg-light .text-rose-200, html.pg-light .text-rose-300, html.pg-light .text-rose-400 { color: #e11d48 !important; }
    html.pg-light .text-purple-200, html.pg-light .text-purple-300, html.pg-light .text-purple-400, html.pg-light .text-fuchsia-300, html.pg-light .text-fuchsia-400, html.pg-light .text-pink-200, html.pg-light .text-pink-300, html.pg-light .text-pink-400 { color: #7c3aed !important; }

    html.pg-light .bg-emerald-950\\/35, html.pg-light .bg-emerald-950\\/40, html.pg-light .bg-emerald-950\\/50, html.pg-light .bg-emerald-950 { background-color: #ecfdf5 !important; border-color: #6ee7b7 !important; }
    html.pg-light .bg-rose-950\\/25, html.pg-light .bg-rose-950\\/35, html.pg-light .bg-rose-950\\/40, html.pg-light .bg-rose-950\\/50, html.pg-light .bg-rose-950\\/60 { background-color: #fff1f2 !important; border-color: #fda4af !important; }
    html.pg-light .bg-amber-950\\/25, html.pg-light .bg-amber-950\\/50, html.pg-light .bg-amber-500\\/10, html.pg-light .bg-amber-500\\/15, html.pg-light .bg-amber-500\\/20, html.pg-light .bg-amber-500\\/25 { background-color: #fffbeb !important; border-color: #fcd34d !important; }
    html.pg-light .bg-cyan-950\\/30, html.pg-light .bg-cyan-950\\/40, html.pg-light .bg-cyan-950\\/50, html.pg-light .bg-cyan-500\\/15, html.pg-light .bg-cyan-500\\/20,
    html.pg-light .bg-sky-950\\/30, html.pg-light .bg-sky-500\\/20, html.pg-light .bg-indigo-950\\/40, html.pg-light .bg-indigo-950\\/60, html.pg-light .bg-indigo-500\\/20,
    html.pg-light .bg-purple-950\\/50, html.pg-light .bg-purple-900\\/80, html.pg-light .bg-purple-500\\/20, html.pg-light .bg-fuchsia-500\\/20,
    html.pg-light .bg-pink-500\\/15, html.pg-light .bg-pink-500\\/20, html.pg-light .bg-pink-950\\/35, html.pg-light .bg-teal-500\\/20, html.pg-light .bg-orange-500\\/20 {
      background-color: #f0f9ff !important;
      border-color: #bae6fd !important;
    }
    html.pg-light .bg-rose-900\\/80 { background-color: #ffe4e6 !important; }
    html.pg-light .bg-amber-900\\/80 { background-color: #fef3c7 !important; }

    html.pg-light input[type="text"], html.pg-light input[type="password"], html.pg-light select {
      background-color: #ffffff !important;
      color: #111827 !important;
      border: 2px solid #e5e7eb !important;
    }
    html.pg-light input[type="text"]:focus, html.pg-light input[type="password"]:focus, html.pg-light select:focus {
      border-color: #10b981 !important;
      box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15) !important;
    }

    /* ---------------------------------------------------------------------
       DARK THEME (html.pg-dark — Tactile Dark Slate, Zero AI Neon Glow)
       --------------------------------------------------------------------- */
    html.pg-dark, html.pg-dark body { background-color: #0b1120 !important; color: #f8fafc !important; }

    html.pg-dark header {
      background: rgba(15, 23, 42, 0.95) !important;
      border-bottom: 2px solid #1e293b !important;
      backdrop-filter: blur(8px) !important;
    }

    html.pg-dark .glass-card {
      background: #111827 !important;
      border: 2px solid #1f2937 !important;
      box-shadow: 0 4px 0 #070b14 !important;
      color: #f8fafc !important;
    }
    html.pg-dark .glass-card:hover { box-shadow: 0 4px 0 #070b14 !important; }

    html.pg-dark .pg-hero-box {
      background: #111827;
      border: 2px solid #1f2937;
      box-shadow: 0 6px 0 #070b14;
    }
    html.pg-dark .pg-mini-box {
      background: #0f172a;
      border: 2px solid #1e293b;
    }
    html.pg-dark .pg-card {
      background: #111827;
      border-color: #1f2937;
      box-shadow: 0 4px 0 #070b14;
    }
    html.pg-dark .pg-card:hover { border-color: #334155; box-shadow: 0 6px 0 #070b14; }
    html.pg-dark .pg-card:active { box-shadow: 0 2px 0 #070b14; }

    html.pg-dark .pg-btn-secondary {
      background: #1e293b !important;
      color: #f8fafc !important;
      border: 2px solid #334155 !important;
      box-shadow: 0 4px 0 #0f172a !important;
    }
    html.pg-dark .pg-btn-secondary:hover { border-color: #475569 !important; }
    html.pg-dark .pg-btn-secondary:active { box-shadow: 0 1px 0 #0f172a !important; }

    html.pg-dark #chem-load-overlay { background: #0b1120 !important; color: #f8fafc !important; }
    html.pg-dark .chem-load-title { color: #34d399 !important; }
    html.pg-dark .chem-load-tip { color: #94a3b8 !important; }
    html.pg-dark .chem-load-bar { background: #1e293b !important; }
    html.pg-dark .chem-load-bar-fill { background: #10b981 !important; }

    html.pg-dark .pg-mini-opt {
      background-color: #111827 !important;
      border-color: #334155 !important;
      color: #f1f5f9 !important;
    }
    html.pg-dark .pg-mini-opt:hover:not(:disabled) { border-color: #10b981 !important; }

    html.pg-dark input[type="text"], html.pg-dark input[type="password"], html.pg-dark select {
      background-color: #0f172a !important;
      color: #f8fafc !important;
      border: 2px solid #334155 !important;
    }
    html.pg-dark input[type="text"]:focus, html.pg-dark input[type="password"]:focus, html.pg-dark select:focus {
      border-color: #10b981 !important;
      box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.2) !important;
    }
  `;

  if (!document.getElementById('pg-theme-css')) {
    const s = document.createElement('style');
    s.id = 'pg-theme-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  // =======================================================================
  // 2. THEME SWITCHER LOGIC
  // =======================================================================
  function applyTheme(theme) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    const root = document.documentElement;
    root.classList.remove('pg-light', 'pg-dark', 'dark');
    if (currentTheme === 'dark') {
      root.classList.add('pg-dark', 'dark');
    } else {
      root.classList.add('pg-light');
    }
    try { localStorage.setItem(THEME_KEY, currentTheme); } catch (e) {}

    updateThemeToggleBtn();
    const grid = document.getElementById('topic-hub-grid');
    if (grid && typeof window.renderTopicGrid === 'function') {
      grid.innerHTML = window.renderTopicGrid();
    }
    if (typeof window.renderMiniPlayground === 'function') {
      window.renderMiniPlayground();
    }
  }

  window.togglePlaygroundTheme = function () {
    applyTheme(currentTheme === 'light' ? 'dark' : 'light');
  };

  function updateThemeToggleBtn() {
    const btn = document.getElementById('pg-theme-toggle');
    if (!btn) return;
    if (currentTheme === 'light') {
      btn.innerHTML = '🌙';
      btn.title = 'Switch to Dark Mode';
      btn.className = 'w-11 h-11 rounded-full flex items-center justify-center border-2 border-slate-200 bg-white hover:border-slate-300 text-lg transition';
    } else {
      btn.innerHTML = '☀️';
      btn.title = 'Switch to Light Mode';
      btn.className = 'w-11 h-11 rounded-full flex items-center justify-center border-2 border-slate-700 bg-slate-800 hover:border-slate-500 text-lg transition';
    }
  }

  // =======================================================================
  // 3. GLOBAL "HKEAA" SCRUBBER
  // =======================================================================
  function scrubHkeaaText(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && /HKEAA/i.test(node.nodeValue)) {
        const cleaned = node.nodeValue
          .replace(/\bHKEAA\s+Alert:/gi, 'Lab Alert:')
          .replace(/\bHKEAA\s+Trap/gi, 'Common Trap')
          .replace(/\bHKEAA-grounded/gi, 'Interactive Labs')
          .replace(/\bHKEAA\s+/gi, '');
        if (cleaned !== node.nodeValue) node.nodeValue = cleaned;
      }
    }
  }

  // =======================================================================
  // 4. ROBLOX-STYLE SINGLE-ROW NAVBAR (Left Nav Tabs + Right Utility Cluster)
  // =======================================================================
  function buildPlaygroundNavbar() {
    const header = document.querySelector('header');
    if (!header || header.dataset.pgDone === '1') return;
    header.dataset.pgDone = '1';

    const wrap = header.firstElementChild;
    if (wrap) {
      wrap.className = 'max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3';
    }

    const brandBtn = header.querySelector('button');
    const oldHudRight = brandBtn?.nextElementSibling;

    // 1. LEFT ZONE: Brand Logo + Inline Roblox-Style Primary Tabs
    if (brandBtn && !document.getElementById('pg-left-cluster')) {
      const leftCluster = document.createElement('div');
      leftCluster.id = 'pg-left-cluster';
      leftCluster.className = 'flex items-center gap-6 lg:gap-8 min-w-0';

      brandBtn.className = 'flex items-center gap-2.5 shrink-0 focus:outline-none';
      brandBtn.innerHTML = `
        <div class="w-9 h-9 rounded-xl bg-[#10b981] border-2 border-[#059669] flex items-center justify-center text-white shadow-sm">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 3h6m-5 0v5.5L5.2 17.8A2 2 0 006.9 21h10.2a2 2 0 001.7-3.2L14 8.5V3"/>
            <path stroke-linecap="round" d="M7.5 15h9"/>
          </svg>
        </div>
        <span class="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
          Chemistry<span class="text-[#10b981]">Playground</span>
        </span>
      `;

      const errCount = document.getElementById('hud-err-count')?.textContent || '0';
      const bmCount = document.getElementById('hud-bm-count')?.textContent || '0';

      const nav = document.createElement('nav');
      nav.id = 'pg-nav-links';
      nav.className = 'hidden md:flex items-center gap-1 lg:gap-2 text-sm font-bold';
      nav.innerHTML = `
        <button type="button" onclick="resetToAllTopics()"
          class="px-3.5 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#10b981] transition">
          Explore
        </button>
        <button type="button" onclick="pgScrollToTopics()"
          class="px-3.5 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#10b981] transition">
          Topics
        </button>
        <button type="button" onclick="openRefModal()"
          class="px-3.5 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#10b981] transition">
          Tables
        </button>
        <button id="hud-err-btn" type="button" onclick="openReviewSection('errors')"
          class="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-rose-500/10 hover:text-rose-500 transition">
          <span>Errors</span>
          <span id="hud-err-count" class="font-mono text-xs font-extrabold text-rose-500 bg-rose-500/15 px-2 py-0.5 rounded-full">${errCount}</span>
        </button>
        <button id="hud-bm-btn" type="button" onclick="openReviewSection('bookmarks')"
          class="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-amber-500/10 hover:text-amber-500 transition">
          <span>Saved</span>
          <span id="hud-bm-count" class="font-mono text-xs font-extrabold text-amber-500 bg-amber-500/15 px-2 py-0.5 rounded-full">${bmCount}</span>
        </button>
      `;

      wrap.insertBefore(leftCluster, brandBtn);
      leftCluster.appendChild(brandBtn);
      leftCluster.appendChild(nav);
    }

    // 2. RIGHT ZONE: Compact Score/Streak Pill + Star Q + Theme Toggle + Account Pill
    if (oldHudRight) {
      oldHudRight.className = 'flex items-center gap-2 sm:gap-2.5 shrink-0';

      // Hide redundant buttons (Tables, Weakness, and duplicate Errors/Saved pills now in Left Nav)
      const refBtn = oldHudRight.querySelector('button[onclick="openRefModal()"]');
      if (refBtn) refBtn.style.display = 'none';
      const weakBtn = oldHudRight.querySelector('button[onclick="openWeaknessModal()"]');
      if (weakBtn) weakBtn.style.display = 'none';
      oldHudRight.querySelectorAll('#hud-err-btn, #hud-bm-btn').forEach(el => el.remove());

      // Combine Score & Streak boxes into one clean Roblox-style currency/stat pill
      const scoreEl = document.getElementById('hud-score');
      const streakEl = document.getElementById('hud-streak');
      const scoreBox = scoreEl?.parentElement;
      const streakBox = streakEl?.parentElement;
      if (scoreBox && streakBox && !document.getElementById('pg-stat-pill')) {
        const statPill = document.createElement('div');
        statPill.id = 'pg-stat-pill';
        statPill.className = 'hidden sm:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/90 text-xs font-extrabold';
        statPill.appendChild(scoreEl);
        const ptsTxt = document.createElement('span');
        ptsTxt.className = 'text-slate-400 -ml-1.5';
        ptsTxt.textContent = 'pts';
        statPill.appendChild(ptsTxt);

        const sep = document.createElement('span');
        sep.className = 'text-slate-300 dark:text-slate-600';
        sep.textContent = '|';
        statPill.appendChild(sep);

        const flameEl = document.getElementById('hud-flame');
        if (flameEl) statPill.appendChild(flameEl);
        statPill.appendChild(streakEl);

        oldHudRight.insertBefore(statPill, scoreBox);
        scoreBox.style.display = 'none';
        streakBox.style.display = 'none';
      }

      // Theme Toggle Circle Button
      const accBtn = document.getElementById('hud-acc-btn');
      if (accBtn && !document.getElementById('pg-theme-toggle')) {
        const themeBtn = document.createElement('button');
        themeBtn.id = 'pg-theme-toggle';
        themeBtn.type = 'button';
        themeBtn.onclick = () => window.togglePlaygroundTheme();
        oldHudRight.insertBefore(themeBtn, accBtn);
        updateThemeToggleBtn();
      }

      // User Account / Login Pill with Avatar Initial
      if (accBtn) {
        const rawLbl = document.getElementById('hud-acc-label')?.textContent || 'Log in';
        const displayLbl = rawLbl === 'Login' ? 'Log in' : rawLbl;
        const initial = displayLbl.charAt(0).toUpperCase();
        accBtn.className = 'pg-solid flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full bg-[#10b981] hover:bg-[#059669] text-white text-sm font-extrabold shadow-sm transition';
        accBtn.innerHTML = `
          <span class="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-xs font-black">${initial}</span>
          <span id="hud-acc-label">${displayLbl}</span>
        `;
      }
    }
  }
  
  // =======================================================================
  // 5. INTERACTIVE HERO WITH LIVE MINI-LAB PREVIEW
  // =======================================================================
  const MINI_PREVIEW_SAMPLES = [
    {
      q: 'MnO₄⁻(aq) / H⁺ + Fe²⁺(aq)',
      opts: ['Purple → Colourless', 'Orange → Green', 'Blue → Colourless'],
      ans: 0,
      light: { bg: '#f3e8ff', fg: '#6b21a8', border: '#e9d5ff' },
      dark:  { bg: 'rgba(126, 34, 206, 0.22)', fg: '#e9d5ff', border: 'rgba(168, 85, 247, 0.4)' }
    },
    {
      q: 'Cr₂O₇²⁻(aq) / H⁺ + SO₃²⁻(aq)',
      opts: ['Yellow → Brown', 'Orange → Green', 'Purple → Colourless'],
      ans: 1,
      light: { bg: '#ffedd5', fg: '#c2410c', border: '#fed7aa' },
      dark:  { bg: 'rgba(234, 88, 12, 0.22)', fg: '#fed7aa', border: 'rgba(249, 115, 22, 0.4)' }
    },
    {
      q: 'Cu²⁺(aq) + excess NH₃(aq)',
      opts: ['Deep blue solution', 'White precipitate', 'Pale green solution'],
      ans: 0,
      light: { bg: '#dbeafe', fg: '#1d4ed8', border: '#bfdbfe' },
      dark:  { bg: 'rgba(37, 99, 235, 0.22)', fg: '#bfdbfe', border: 'rgba(59, 130, 246, 0.4)' }
    }
  ];
  let miniIdx = 0;

  window.renderMiniPlayground = function () {
    const box = document.getElementById('pg-mini-lab');
    if (!box) return;
    const s = MINI_PREVIEW_SAMPLES[miniIdx % MINI_PREVIEW_SAMPLES.length];
    const pal = currentTheme === 'dark' ? s.dark : s.light;
    box.innerHTML = `
      <div class="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
        <span>Interactive Preview</span>
        <span class="font-mono text-[#10b981]">Try 1 Click</span>
      </div>
      <div class="rounded-xl p-4 mb-4 border-2 text-center" style="background:${pal.bg}; color:${pal.fg}; border-color:${pal.border};">
        <div class="text-xs font-bold uppercase opacity-80">Predict the colour shift</div>
        <div class="text-lg sm:text-xl font-extrabold font-mono mt-1">${s.q}</div>
      </div>
      <div class="space-y-2.5">
        ${s.opts.map((o, i) => `
          <button type="button" onclick="checkMiniLab(${i})"
            class="pg-mini-opt w-full px-5 py-3.5 rounded-xl border-2 border-slate-200 bg-white text-left text-base font-bold text-slate-800 transition">
            ${o}
          </button>
        `).join('')}
      </div>
      <div id="pg-mini-res" class="hidden mt-3 text-xs font-bold flex items-center justify-between"></div>
    `;
  };

  window.checkMiniLab = function (idx) {
    const s = MINI_PREVIEW_SAMPLES[miniIdx % MINI_PREVIEW_SAMPLES.length];
    const btns = document.querySelectorAll('.pg-mini-opt');
    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === s.ans) {
        b.style.borderColor = '#10b981';
        b.style.backgroundColor = currentTheme === 'dark' ? 'rgba(16, 185, 129, 0.2)' : '#ecfdf5';
        b.style.color = currentTheme === 'dark' ? '#6ee7b7' : '#047857';
      } else if (i === idx) {
        b.style.borderColor = '#f43f5e';
        b.style.backgroundColor = currentTheme === 'dark' ? 'rgba(244, 63, 94, 0.2)' : '#fff1f2';
        b.style.color = currentTheme === 'dark' ? '#fda4af' : '#be123c';
      }
    });
    const res = document.getElementById('pg-mini-res');
    if (res) {
      res.classList.remove('hidden');
      res.innerHTML = `
        <span class="${idx === s.ans ? 'text-emerald-500' : 'text-rose-500'}">
          ${idx === s.ans ? 'Spot on! Ready for the full lab.' : 'Answer: ' + s.opts[s.ans]}
        </span>
        <button type="button" onclick="nextMiniLab()" class="text-[#10b981] hover:underline font-extrabold">Next sample →</button>
      `;
    }
  };

  window.nextMiniLab = function () {
    miniIdx++;
    window.renderMiniPlayground();
  };

  function buildPlaygroundHero() {
    const mainEl = document.querySelector('main');
    if (mainEl) mainEl.className = 'max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12';

    const homeSec = document.getElementById('screen-home');
    if (!homeSec || !homeSec.children[0]) return;
    homeSec.className = 'space-y-12';

    const hero = homeSec.children[0];
    if (hero.dataset.pgHero !== '1') {
      hero.dataset.pgHero = '1';
      hero.className = 'pg-hero-box rounded-3xl p-7 sm:p-10 lg:p-12';
      hero.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-5">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-extrabold text-emerald-600 dark:text-emerald-300">
              <span>Interactive Science Lab</span>
              <span>•</span>
              <span>4 Units · 19 Modes</span>
            </div>

            <h2 class="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1]">
              Learn Chemistry<br>by <span class="text-[#10b981]">doing.</span>
            </h2>

            <p class="text-base text-slate-600 dark:text-slate-300 max-w-lg leading-relaxed">
              Interactive reaction drills, colour-shift matchers, half-equation builders, and automatic mistake tracking—built to make chemical patterns stick.
            </p>

            <div class="flex flex-wrap items-center gap-4 pt-3">
              <button type="button" onclick="pgScrollToTopics()" class="pg-btn-primary px-9 py-4 text-base sm:text-lg">
                Start Learning
              </button>
              <button type="button" onclick="openAccountModal()" class="pg-btn-secondary px-8 py-4 text-base sm:text-lg">
                Save Progress
              </button>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div id="pg-mini-lab" class="pg-mini-box rounded-2xl p-5"></div>
          </div>
        </div>
      `;
      window.renderMiniPlayground();
    }

    const grid = document.getElementById('topic-hub-grid');
    if (grid && !document.getElementById('pg-topics-heading')) {
      const hdr = document.createElement('div');
      hdr.id = 'pg-topics-heading';
      hdr.className = 'flex flex-col sm:flex-row sm:items-end justify-between gap-2';
      hdr.innerHTML = `
        <div>
          <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Choose your lab</h3>
          <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">Pick a unit to jump straight into matchers, typing drills, and quizzes.</p>
        </div>
      `;
      homeSec.insertBefore(hdr, grid);
    }
  }

  // =======================================================================
  // 6. TACTILE TOPIC CARDS (Adapts to Light & Dark)
  // =======================================================================
  const TOPIC_PALETTE = {
    metals: {
      light: { bg: '#eef2ff', border: '#c7d2fe', icon: '#4f46e5', bar: '#4f46e5' },
      dark:  { bg: 'rgba(79, 70, 229, 0.2)', border: 'rgba(129, 140, 248, 0.35)', icon: '#a5b4fc', bar: '#6366f1' }
    },
    acids: {
      light: { bg: '#fdf2f8', border: '#fbcfe8', icon: '#db2777', bar: '#db2777' },
      dark:  { bg: 'rgba(219, 39, 119, 0.2)', border: 'rgba(244, 114, 182, 0.35)', icon: '#f9a8d4', bar: '#ec4899' }
    },
    redox: {
      light: { bg: '#fffbeb', border: '#fde68a', icon: '#d97706', bar: '#f59e0b' },
      dark:  { bg: 'rgba(217, 119, 6, 0.2)', border: 'rgba(251, 191, 36, 0.35)', icon: '#fcd34d', bar: '#f59e0b' }
    },
    organic: {
      light: { bg: '#ecfdf5', border: '#a7f3d0', icon: '#059669', bar: '#10b981' },
      dark:  { bg: 'rgba(5, 150, 105, 0.2)', border: 'rgba(52, 211, 153, 0.35)', icon: '#6ee7b7', bar: '#10b981' }
    }
  };

  function stripEmoji(str) {
    return String(str || '').replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\s]+/gu, '').trim();
  }

  function overrideTopicCards() {
    if (typeof TOPIC_CATALOG === 'undefined') return;

    window.renderTopicGrid = function () {
      const mode = currentTheme === 'dark' ? 'dark' : 'light';
      return TOPIC_CATALOG.map(t => {
        const c = (TOPIC_PALETTE[t.id] || TOPIC_PALETTE.organic)[mode];
        const prog = typeof getTopicProgress === 'function'
          ? getTopicProgress(t.id, t.submodes.length)
          : { visited: 0, total: t.submodes.length, pct: 0 };

        return `
          <button type="button" onclick="openTopicSubmodes('${t.id}')"
            class="pg-card p-6 text-left flex flex-col justify-between min-h-[220px] group">
            <div class="flex items-start justify-between gap-4">
              <div class="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-2"
                   style="background:${c.bg}; border-color:${c.border}; color:${c.icon};">
                ${t.iconSvg.replace(/w-14 h-14/g, 'w-7 h-7').replace(/text-[a-z]+-300/g, '')}
              </div>
              <span class="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border"
                    style="background:${c.bg}; border-color:${c.border}; color:${c.icon};">
                ${t.code}
              </span>
            </div>

            <div class="mt-4 space-y-1">
              <h3 class="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-[#10b981] transition">${t.title}</h3>
              <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${t.subtitle}</p>
            </div>

            <div class="mt-5 pt-3 border-t border-slate-200/70 dark:border-slate-800 space-y-1.5">
              <div class="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
                <span>${t.submodes.length} interactive modes</span>
                <span style="color:${c.icon};">${prog.pct}% explored</span>
              </div>
              <div class="h-2 rounded-full bg-slate-200/70 dark:bg-slate-800 overflow-hidden">
                <div class="h-full rounded-full transition-all duration-500" style="width:${prog.pct}%; background:${c.bar};"></div>
              </div>
            </div>
          </button>
        `;
      }).join('');
    };

    const _origOpenSub = window.openTopicSubmodes;
    window.openTopicSubmodes = function (topicId) {
      if (typeof _origOpenSub === 'function') _origOpenSub(topicId);
      const topic = TOPIC_CATALOG.find(t => t.id === topicId);
      const subPanel = document.getElementById('topic-submodes-view');
      const hdr = document.getElementById('pg-topics-heading');
      if (hdr) hdr.classList.add('hidden');
      if (!topic || !subPanel) return;

      const mode = currentTheme === 'dark' ? 'dark' : 'light';
      const c = (TOPIC_PALETTE[topic.id] || TOPIC_PALETTE.organic)[mode];
      subPanel.className = 'pg-card p-6 sm:p-8 space-y-6';
      subPanel.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-slate-200/70 dark:border-slate-800">
          <button type="button" onclick="resetToAllTopics()"
            class="px-5 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sm font-extrabold text-slate-700 dark:text-slate-200 transition">
            ← All Labs
          </button>
          <span class="text-xs font-extrabold uppercase px-3.5 py-1.5 rounded-full border"
                style="background:${c.bg}; border-color:${c.border}; color:${c.icon};">
            ${topic.code} · ${topic.submodes.length} Modes
          </span>
        </div>

        <div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">${topic.title}</h2>
          <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">${topic.subtitle}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${topic.submodes.map((sm, idx) => `
            <button type="button" onclick="launchTopicSubmode('${topic.id}', ${idx})"
              class="p-5 rounded-2xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border-2 border-slate-200 dark:border-slate-800 hover:border-[#10b981] text-left flex flex-col justify-between gap-2.5 transition group">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono font-bold text-slate-400">${sm.tag}</span>
                <span class="text-sm font-extrabold text-[#10b981]">Start →</span>
              </div>
              <div>
                <div class="text-base font-extrabold text-slate-900 dark:text-white">${stripEmoji(sm.title)}</div>
                <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">${sm.desc}</p>
              </div>
            </button>
          `).join('')}
        </div>
      `;
      scrubHkeaaText(subPanel);
    };

    const _origReset = window.resetToAllTopics;
    window.resetToAllTopics = function () {
      if (typeof _origReset === 'function') _origReset();
      const hdr = document.getElementById('pg-topics-heading');
      if (hdr) hdr.classList.remove('hidden');
    };
  }

  window.pgScrollToTopics = function () {
    if (typeof window.resetToAllTopics === 'function') window.resetToAllTopics();
    document.getElementById('topic-hub-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  function boot() {
    buildPlaygroundNavbar();
    buildPlaygroundHero();
    overrideTopicCards();
    applyTheme(currentTheme);
    scrubHkeaaText(document.body);

    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(muts => {
        for (const m of muts) {
          if (m.type === 'childList') {
            m.addedNodes.forEach(n => {
              if (n.nodeType === 1 || n.nodeType === 3) {
                scrubHkeaaText(n.nodeType === 3 ? n.parentNode : n);
              }
            });
          } else if (m.type === 'characterData' && m.target && /HKEAA/i.test(m.target.nodeValue || '')) {
            scrubHkeaaText(m.target.parentNode);
          }
        }
      }).observe(document.body, { childList: true, characterData: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
