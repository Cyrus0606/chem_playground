// =========================================================================
// TOPIC HUB LAUNCHER (4 Big Topic Cards → Submode Selector)
// Plug-and-play extension for ChemistryPlayground
// Submodes sorted ASCENDING by topic number (1, 2, 3, ..., 10, 11, 12)
// =========================================================================

const TOPIC_CATALOG = [
  {
    id: 'metals',
    code: 'Topic 3',
    num: 3,
    title: 'Metals and Reactivity',
    subtitle: 'Explore the reactivity series, metal extraction, oxide colours, and rust prevention.',
    border: 'border-t-indigo-400 hover:border-indigo-400',
    glow: 'from-indigo-500/20 to-blue-600/10',
    badge: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
    accentText: 'text-indigo-300',
    hoverText: 'group-hover:text-indigo-300',
    iconSvg: `
      <svg class="w-14 h-14 text-indigo-300" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6">
        <path stroke-linecap="round" stroke-linejoin="round" d="M26 10h12l3 8 8 4 5 11-5 11-8 4-3 8H26l-3-8-8-4-5-11 5-11 8-4 3-8z"/>
        <circle cx="32" cy="32" r="9"/>
        <path stroke-linecap="round" d="M32 18v5M32 41v5M18 32h5M41 32h5"/>
      </svg>`,
    submodes: [
      { type: 'practice', title: 'Oxide, flame & indicator colours', desc: 'Apply colour observations to identify heated oxides, flame tests, and rust indicators.', tag: 'Mode 11A', action: () => startMode11('matcher') },
      { type: 'practice', title: 'Colour recall practice', desc: 'Write the exact colour changes for metal oxides, flames, and insoluble layers from memory.', tag: 'Mode 11B', action: () => startMode11('typing') },
      { type: 'practice', title: 'Metal extraction methods', desc: 'Classify metals into electrolysis of molten ore, carbon reduction, or direct heating.', tag: 'Mode 11C', action: () => startMode11('extractor') },
      { type: 'boss',     title: 'Metals & rusting practice quiz', desc: 'Test your understanding of displacement, steam reactions, and rusting conditions.', tag: 'Mode 11D', action: () => startMode11('quiz') }
    ]
  },
  {
    id: 'acids',
    code: 'Topic 4',
    num: 4,
    title: 'Acids, Bases and Salts',
    subtitle: 'Identify cations with alkalis, prepare soluble and insoluble salts, and analyse titrations.',
    border: 'border-t-fuchsia-400 hover:border-fuchsia-400',
    glow: 'from-fuchsia-500/20 to-pink-600/10',
    badge: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40',
    accentText: 'text-fuchsia-300',
    hoverText: 'group-hover:text-fuchsia-300',
    iconSvg: `
      <svg class="w-14 h-14 text-fuchsia-300" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6">
        <path stroke-linecap="round" stroke-linejoin="round" d="M24 10h16M27 10v13L15 47a5 5 0 004.5 7h25a5 5 0 004.5-7L37 23V10"/>
        <path stroke-linecap="round" d="M19 40h26"/>
        <circle cx="28" cy="46" r="2" fill="currentColor"/>
        <circle cx="36" cy="44" r="1.5" fill="currentColor"/>
      </svg>`,
    submodes: [
      { type: 'practice', title: 'Cation identification with alkalis', desc: 'Predict precipitate colours and solubility in dropwise and excess NaOH(aq) or NH₃(aq).', tag: 'Mode 12A', action: () => startMode12('cations') },
      { type: 'practice', title: 'Salt preparation methods', desc: 'Select precipitation, excess insoluble base, or titration based on salt solubility rules.', tag: 'Mode 12B', action: () => startMode12('salts') },
      { type: 'boss',     title: 'Acids & titrations practice quiz', desc: 'Apply pH concepts, gas drying rules, indicator choices, and dilution calculations.', tag: 'Mode 12C', action: () => startMode12('quiz') },
      { type: 'learn',    title: 'Comparing sulphuric, nitric & hydrochloric acids', desc: 'Understand how dilute and concentrated acids differ in reactions with metals and non-metals.', tag: 'Mode 8A', action: () => startMode8('guide') },
      { type: 'boss',     title: 'Concentrated vs. dilute acids quiz', desc: 'Identify evolved gases and chemical tests that distinguish common laboratory acids.', tag: 'Mode 8B', action: () => startMode8('quiz') }
    ]
  },
  {
    id: 'redox',
    code: 'Topic 7',
    num: 7,
    title: 'Redox Reactions and Electrolysis',
    subtitle: 'Track electron transfer, balance half-equations, and predict electrolytic cell products.',
    border: 'border-t-cyan-400 hover:border-cyan-400',
    glow: 'from-cyan-500/20 to-purple-600/10',
    badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    accentText: 'text-cyan-300',
    hoverText: 'group-hover:text-cyan-300',
    iconSvg: `
      <svg class="w-14 h-14 text-cyan-300" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6">
        <path stroke-linecap="round" stroke-linejoin="round" d="M35 8L17 35h14l-2 21 18-27H33l2-21z"/>
        <path stroke-linecap="round" d="M12 20a22 22 0 0134-6M52 44a22 22 0 01-34 6"/>
      </svg>`,
    // SORTED ASCENDING: Mode 1 → 2 → 3 → 4 → 5 → 6 → 7 → 10
    submodes: [
      { type: 'practice', title: 'Observable colour changes in redox', desc: 'Identify solution colour shifts and determine which species is oxidized or reduced.', tag: 'Mode 1', action: () => startMode(1) },
      { type: 'practice', title: 'Balancing half-equations', desc: 'Construct balanced ionic half-equations for common oxidizing and reducing agents.', tag: 'Mode 2', action: () => startMode(2) },
      { type: 'boss',     title: 'Oxidation numbers & redox quiz', desc: 'Calculate oxidation numbers and apply acid selection and reagent storage rules.', tag: 'Mode 3', action: () => startMode(3) },
      { type: 'practice', title: 'Ion, gas & solid colours', desc: 'Recognize the standard colours of aqueous ions, halogen solutions, gases, and solids.', tag: 'Mode 4', action: () => startMode4() },
      { type: 'practice', title: 'Electrochemical series & reaction feasibility', desc: 'Compare oxidizing and reducing strengths to predict whether a reaction occurs.', tag: 'Mode 5', action: () => startMode5() },
      { type: 'practice', title: 'Electrolysis & chemical cells', desc: 'Predict electrode products using ion position, concentration, and electrode material.', tag: 'Mode 6', action: () => startMode6() },
      { type: 'learn',    title: 'Reactivity & power reference chains', desc: 'Review the core ordering sequences for metals, oxidizing agents, and anions.', tag: 'Mode 7', action: () => startMode7('sheet') },
      { type: 'learn',    title: 'Chemical hazard labels & lab safety', desc: 'Match hazardous reagents with their warning symbols and safe handling procedures.', tag: 'Mode 10', action: () => startMode10('guide') }
    ]
  },
  {
    id: 'organic',
    code: 'Topic 11',
    num: 11,
    title: 'Organic Chemistry',
    subtitle: 'Connect functional groups across alkanes, alkenes, alcohols, carbonyls, esters, and amides.',
    border: 'border-t-teal-400 hover:border-teal-400',
    glow: 'from-teal-500/20 to-emerald-600/10',
    badge: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
    accentText: 'text-teal-300',
    hoverText: 'group-hover:text-teal-300',
    iconSvg: `
      <svg class="w-14 h-14 text-teal-300" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6">
        <polygon points="32,10 50,21 50,43 32,54 14,43 14,21" stroke-linejoin="round"/>
        <circle cx="32" cy="32" r="10"/>
        <path stroke-linecap="round" d="M50 21l8-5M50 43l8 5M14 21l-8-5"/>
      </svg>`,
    submodes: [
      { type: 'learn', title: 'Organic reactions overview', desc: 'Review reagents, reaction conditions, and products across all 19 core conversions.', tag: 'Mode 9A', action: () => startMode9('sheet') },
      { type: 'boss',  title: 'Organic synthesis practice quiz', desc: 'Select appropriate reagents and conditions for oxidation, reduction, and hydrolysis.', tag: 'Mode 9B', action: () => startMode9('quiz') },
      { type: 'practice', title: 'Organic reaction flashcards', desc: 'Flip through past-paper reaction cards and test your recall.', tag: 'Mode 9C', exclusiveOnly: true, action: () => startMode9('exclusive') }
    ]
  }
];

// -------------------------------------------------------------------------
// HELPERS — progress tracking (localStorage) + type labels
// -------------------------------------------------------------------------
const SUBMODE_TYPES = {
  learn:    { label: 'Learn',    cls: 'text-sky-300 bg-sky-500/15 border-sky-500/35' },
  practice: { label: 'Practice', cls: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/35' },
  boss:     { label: 'Quiz',     cls: 'text-rose-300 bg-rose-500/15 border-rose-500/35' }
};

function getTopicProgress(topicId, total) {
  let visited = [];
  try {
    const raw = localStorage.getItem('chem-progress-' + topicId);
    if (raw) visited = JSON.parse(raw);
    if (!Array.isArray(visited)) visited = [];
  } catch (e) { visited = []; }
  const pct = total > 0 ? Math.round(100 * visited.length / total) : 0;
  return { visited: visited.length, total, pct };
}

function markSubmodeVisited(topicId, subIdx) {
  try {
    const key = 'chem-progress-' + topicId;
    let arr = [];
    const raw = localStorage.getItem(key);
    if (raw) arr = JSON.parse(raw);
    if (!Array.isArray(arr)) arr = [];
    if (!arr.includes(subIdx)) {
      arr.push(subIdx);
      localStorage.setItem(key, JSON.stringify(arr));
      // Sync updated unit progress to the active account snapshot
      if (typeof window.updateHUD === 'function') window.updateHUD();
    }
  } catch (e) { /* localStorage unavailable — silently ignore */ }
}

// -------------------------------------------------------------------------
// RENDER — Topic Hub Grid (4 big cards with progress bars)
// -------------------------------------------------------------------------
function renderTopicGrid() {
  return TOPIC_CATALOG.map(t => {
    const prog = getTopicProgress(t.id, t.submodes.length);
    const barClass = prog.pct === 100
      ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
      : 'bg-gradient-to-r from-slate-500 to-slate-400';
    return `
      <button type="button" onclick="openTopicSubmodes('${t.id}')"
        class="glass-card neon-btn rounded-3xl p-6 sm:p-7 text-left border-t-4 ${t.border} relative overflow-hidden group flex flex-col justify-between min-h-[230px]">
        <div class="absolute inset-0 bg-gradient-to-br ${t.glow} opacity-60 group-hover:opacity-100 transition pointer-events-none"></div>
        <div class="relative flex items-start justify-between gap-3">
          <div class="w-20 h-20 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:rotate-3 transition-transform duration-300">
            ${t.iconSvg}
          </div>
          <div class="flex flex-col items-end gap-1.5">
            <span class="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${t.badge}">
              ${t.code}
            </span>
            <span class="text-[11px] font-mono text-slate-400">${t.submodes.length} modes</span>
          </div>
        </div>
        <div class="relative mt-4 space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-2xl font-extrabold text-white ${t.hoverText} transition">${t.title}</h3>
            <span class="text-lg font-bold ${t.accentText} group-hover:translate-x-1 transition">→</span>
          </div>
          <p class="text-sm text-slate-300 leading-relaxed">${t.subtitle}</p>
        </div>
        <div class="relative mt-3.5 space-y-1.5">
          <div class="flex items-center justify-between text-[11px] font-mono">
            <span class="text-slate-400">${prog.visited}/${prog.total} explored</span>
            <span class="${t.accentText} font-bold">${prog.pct}%</span>
          </div>
          <div class="h-1.5 rounded-full bg-slate-800/80 overflow-hidden">
            <div class="h-full rounded-full ${barClass} transition-all duration-500" style="width:${prog.pct}%"></div>
          </div>
        </div>
      </button>
    `;
  }).join('');
}

// -------------------------------------------------------------------------
// INIT
// -------------------------------------------------------------------------
let activeTopicId = null;

(function initTopicHub() {
  const homeSec = document.getElementById('screen-home');
  if (!homeSec || document.getElementById('topic-hub-grid')) return;

  // Hide all individual mode cards on #screen-home except the hero (idx 0)
  Array.from(homeSec.children).forEach((child, idx) => {
    if (idx > 0) child.classList.add('hidden');
  });

  // 1. Topic hub grid
  const grid = document.createElement('div');
  grid.id = 'topic-hub-grid';
  grid.className = 'grid grid-cols-1 sm:grid-cols-2 gap-5';
  grid.innerHTML = renderTopicGrid();

  // 2. Submode picker panel
  const subPanel = document.createElement('div');
  subPanel.id = 'topic-submodes-view';
  subPanel.className = 'hidden glass-card rounded-3xl p-6 sm:p-7 space-y-6';

  homeSec.appendChild(grid);
  homeSec.appendChild(subPanel);

  // Reset header brand button
  const brandBtn = document.querySelector('header button[onclick="goHome()"]');
  if (brandBtn) brandBtn.setAttribute('onclick', 'resetToAllTopics()');

  // Override goHome() so "← Back to Modes" returns to the last topic's submodes
  const _origGoHome = window.goHome;
  window.goHome = function () {
    if (typeof _origGoHome === 'function') _origGoHome();
    if (activeTopicId) openTopicSubmodes(activeTopicId);
    else resetToAllTopics();
  };
})();

function resetToAllTopics() {
  activeTopicId = null;
  if (typeof state !== 'undefined') {
    state.mode = null;
    state.retryingMissedOnly = false;
  }
  if (typeof updateHUD === 'function') updateHUD();
  if (typeof showScreen === 'function') showScreen('screen-home');

  const grid = document.getElementById('topic-hub-grid');
  const subPanel = document.getElementById('topic-submodes-view');
  if (grid) {
    grid.innerHTML = renderTopicGrid(); // refresh progress bars
    grid.classList.remove('hidden');
  }
  if (subPanel) subPanel.classList.add('hidden');
}

function openTopicSubmodes(topicId) {
  const topic = TOPIC_CATALOG.find(t => t.id === topicId);
  if (!topic) return;
  activeTopicId = topicId;

  if (typeof state !== 'undefined') {
    state.mode = null;
    state.retryingMissedOnly = false;
  }
  if (typeof updateHUD === 'function') updateHUD();
  // Ensure #screen-home is visible even if navigating from Errors/Bookmarks
  if (typeof showScreen === 'function') showScreen('screen-home');

  const grid = document.getElementById('topic-hub-grid');
  const subPanel = document.getElementById('topic-submodes-view');
  if (!grid || !subPanel) return;

  grid.classList.add('hidden');
  subPanel.classList.remove('hidden');

  const prog = getTopicProgress(topic.id, topic.submodes.length);

  subPanel.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
      <button type="button" onclick="resetToAllTopics()"
        class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sm font-bold text-slate-200 flex items-center gap-1.5 transition">
        ← All Topics
      </button>
      <div class="flex items-center gap-2">
        <span class="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${topic.badge}">
          ${topic.code}
        </span>
        <span class="text-xs font-mono text-slate-400">${prog.visited}/${prog.total} explored</span>
      </div>
    </div>

    <div class="flex items-center gap-4">
      <div class="w-16 h-16 rounded-2xl bg-slate-950/90 border border-slate-800 flex items-center justify-center shrink-0">
        ${topic.iconSvg}
      </div>
      <div class="min-w-0">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-white truncate">${topic.title}</h2>
        <p class="text-sm text-slate-300 mt-0.5">${topic.subtitle}</p>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
      ${topic.submodes.map((sm, idx) => {
        const type = SUBMODE_TYPES[sm.type] || SUBMODE_TYPES.practice;
        return `
          <button type="button" onclick="launchTopicSubmode('${topic.id}', ${idx})"
            class="p-4 sm:p-5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-left flex flex-col justify-between gap-2.5 transition group">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-950 border border-slate-800 ${topic.accentText}">${sm.tag}</span>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${type.cls}">
                ${type.label}
              </span>
            </div>
            <div>
              <div class="text-base font-extrabold text-white group-hover:text-cyan-200 transition leading-tight">${sm.title}</div>
              <p class="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">${sm.desc}</p>
            </div>
            <div class="flex items-center justify-end pt-1">
              <span class="text-xs font-bold text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition">Play →</span>
            </div>
          </button>
        `;
      }).join('')}
    </div>
  `;
}

function launchTopicSubmode(topicId, subIdx) {
  const topic = TOPIC_CATALOG.find(t => t.id === topicId);
  if (!topic || !topic.submodes[subIdx]) return;
  markSubmodeVisited(topicId, subIdx); // record progress
  topic.submodes[subIdx].action();
}
