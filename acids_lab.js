// =========================================================================
// MODE 12: ACIDS & ALKALIS LAB (Topic 4) + MODE 11 TYPING MODE PATCH
// Auto-injects into index.html without modifying app.js or metals_lab.js
// =========================================================================

// =========================================================================
// 1. DATASETS FOR MODE 12 (Topic 4 — Acids & Alkalis)
// =========================================================================

const CATION_TESTS = [
  { ion: 'Ca²⁺(aq)', naohDrop: 'White ppt', naohEx: 'Insoluble (no change)', nh3Drop: 'No observable change', nh3Ex: 'No observable change', note: 'NH₃(aq) is a weak alkali (low [OH⁻]); Ca(OH)₂ is slightly soluble so precipitation threshold is not reached.' },
  { ion: 'Mg²⁺(aq)', naohDrop: 'White ppt', naohEx: 'Insoluble (no change)', nh3Drop: 'White ppt', nh3Ex: 'Insoluble (no change)', note: 'Mg(OH)₂(s) is a white precipitate that does not redissolve in either excess NaOH or excess NH₃.' },
  { ion: 'Al³⁺(aq)', naohDrop: 'White ppt', naohEx: 'Redissolves (colourless)', nh3Drop: 'White ppt', nh3Ex: 'Insoluble (no change)', note: 'Amphoteric Al(OH)₃ redissolves in excess NaOH(aq) to form a colourless solution, but NOT in excess NH₃(aq).' },
  { ion: 'Zn²⁺(aq)', naohDrop: 'White ppt', naohEx: 'Redissolves (colourless)', nh3Drop: 'White ppt', nh3Ex: 'Redissolves (colourless)', note: 'Zn(OH)₂ is the ONLY white precipitate that redissolves to a colourless solution in BOTH excess NaOH(aq) and excess NH₃(aq).' },
  { ion: 'Pb²⁺(aq)', naohDrop: 'White ppt', naohEx: 'Redissolves (colourless)', nh3Drop: 'White ppt', nh3Ex: 'Insoluble (no change)', note: 'Like Al³⁺, Pb(OH)₂ redissolves in excess NaOH(aq) only. (Distinguish Pb²⁺ from Al³⁺ using Cl⁻/I⁻/SO₄²⁻).' },
  { ion: 'Fe²⁺(aq)', naohDrop: 'Green ppt', naohEx: 'Insoluble (no change)', nh3Drop: 'Green ppt', nh3Ex: 'Insoluble (no change)', note: 'Dirty/pale green Fe(OH)₂(s) precipitate; insoluble in excess of both alkalis.' },
  { ion: 'Fe³⁺(aq)', naohDrop: 'Brown ppt', naohEx: 'Insoluble (no change)', nh3Drop: 'Brown ppt', nh3Ex: 'Insoluble (no change)', note: 'Reddish-brown Fe(OH)₃(s) precipitate; insoluble in excess of both alkalis.' },
  { ion: 'Cu²⁺(aq)', naohDrop: 'Blue ppt', naohEx: 'Insoluble (no change)', nh3Drop: 'Blue ppt', nh3Ex: 'Redissolves (deep blue)', note: 'Blue Cu(OH)₂(s) redissolves in excess NH₃(aq) to give a deep blue solution.' },
  { ion: 'Ag⁺(aq)', naohDrop: 'Brown ppt', naohEx: 'Insoluble (no change)', nh3Drop: 'Brown ppt', nh3Ex: 'Redissolves (colourless)', note: 'Forms brown Ag₂O(s) ppt; redissolves in excess NH₃(aq) to give a colourless solution.' }
];

const SALT_PREP_ITEMS = [
  { salt: 'BaSO₄(s) — Barium sulphate', method: 'A', note: 'Insoluble sulphate (CaSO₄, BaSO₄, PbSO₄ are insoluble) → Method A: Precipitation (e.g. BaCl₂(aq) + Na₂SO₄(aq)).' },
  { salt: 'AgCl(s) — Silver chloride', method: 'A', note: 'Insoluble halide (Ag⁺ and Pb²⁺ halides are insoluble) → Method A: Precipitation (AgNO₃(aq) + NaCl(aq)).' },
  { salt: 'PbI₂(s) — Lead(II) iodide', method: 'A', note: 'Insoluble halide (yellow ppt) → Method A: Precipitation (Pb(NO₃)₂(aq) + KI(aq)).' },
  { salt: 'CaCO₃(s) — Calcium carbonate', method: 'A', note: 'Insoluble carbonate (all carbonates except Group I & NH₄⁺ are insoluble) → Method A: Precipitation.' },
  { salt: 'CuSO₄·5H₂O(s) — Copper(II) sulphate', method: 'B', note: 'Soluble salt of non-Group I/NH₄⁺ metal → Method B: Acid + excess insoluble base (CuO/CuCO₃ + dil. H₂SO₄), then crystallisation.' },
  { salt: 'MgCl₂(s) — Magnesium chloride', method: 'B', note: 'Soluble salt of Mg → Method B: Dilute HCl + excess Mg / MgO / MgCO₃, filter, then crystallisation.' },
  { salt: 'Zn(NO₃)₂(s) — Zinc nitrate', method: 'B', note: 'All nitrates are soluble; Zn is not Group I/NH₄⁺ → Method B: Acid + excess insoluble base/carbonate, then crystallisation.' },
  { salt: 'KNO₃(s) — Potassium nitrate', method: 'C', note: 'Soluble Group I salt (K⁺) → Method C: Titration (KOH + HNO₃), repeat without indicator, then crystallisation.' },
  { salt: 'NaCl(s) — Sodium chloride', method: 'C', note: 'Soluble Group I salt (Na⁺) → Method C: Titration (NaOH + HCl), repeat without indicator, then crystallisation.' },
  { salt: '(NH₄)₂SO₄(s) — Ammonium sulphate', method: 'C', note: 'Soluble NH₄⁺ salt → Method C: Titration (NH₃(aq) + H₂SO₄(aq)), repeat without indicator, then crystallisation.' }
];

const MODE12_QUIZ = [
  { id: 'm12-1', cat: 'Drying Agents (4.1.3)', prompt: 'Which drying agent is suitable for drying ALKALINE ammonia gas, NH₃(g)?', sub: 'Section 4.1.3 Drying Agents table.', options: ['Calcium oxide, CaO(s) (quicklime)', 'Concentrated H₂SO₄(l)', 'Anhydrous CaCl₂(s)', 'Both conc. H₂SO₄(l) and anhydrous CaCl₂(s)'], ans: 0, exp: 'Conc. H₂SO₄ reacts with alkaline NH₃; anhydrous CaCl₂ forms a complex with NH₃. Only CaO(s) dries NH₃(g).' },
  { id: 'm12-2', cat: 'Drying Setup Trap (4.1.3)', prompt: 'In a gas drying bottle containing conc. H₂SO₄(l), where must the gas-in (inlet) delivery tube end?', sub: 'Section 4.1.3 Common Drawing Trap.', options: ['Inserted down INTO the drying agent (below the liquid surface)', 'Stopped well above the liquid surface', 'Attached to the side arm only', 'Both inlet and outlet tubes must dip below the liquid'], ans: 0, exp: 'The gas-in tube must reach down into the drying agent; otherwise the gas bypasses it and exits still wet. (The outlet tube stays above).' },
  { id: 'm12-3', cat: 'Drying vs Dehydrating (4.1.3)', prompt: 'What is the difference between anhydrous CaCl₂(s) and concentrated H₂SO₄(l)?', sub: 'Section 4.1.3 Common Misconception.', options: ['Conc. H₂SO₄ is BOTH a drying and dehydrating agent; anhydrous CaCl₂ is ONLY a drying agent', 'Anhydrous CaCl₂ is both a drying and dehydrating agent', 'Conc. H₂SO₄ only dries gases and cannot remove H and O in a 2:1 ratio', 'They have identical chemical properties'], ans: 0, exp: 'Not all drying agents are dehydrating agents. Conc. H₂SO₄ removes H and O in a 2:1 ratio (e.g. glucose → black C); CaCl₂ only absorbs water.' },
  { id: 'm12-4', cat: 'Cation Test Trap (4.1.4)', prompt: 'Why does Ca²⁺(aq) show NO observable change when aqueous ammonia, NH₃(aq), is added?', sub: 'Section 4.1.4 Tip.', options: ['NH₃(aq) is a weak alkali with low [OH⁻], so slightly soluble Ca(OH)₂ does not reach precipitation threshold', 'Ca²⁺ forms a soluble deep blue complex with NH₃', 'Ca(OH)₂ is completely soluble like NaOH', 'NH₃(aq) is acidic'], ans: 0, exp: 'NH₃(aq) only partially ionizes, giving a low [OH⁻] that is insufficient to precipitate slightly soluble Ca(OH)₂.' },
  { id: 'm12-5', cat: 'pH & Temperature (4.2.5)', prompt: 'Pure water at 100°C has a pH of about 6.1. Is pure water at 100°C acidic, neutral, or alkaline?', sub: 'Section 4.2.5 Common Misconception.', options: ['Neutral, because [H⁺(aq)] still equals [OH⁻(aq)]', 'Acidic, because pH < 7 always means acidic', 'Alkaline, because boiling drives off H⁺ ions', 'Cannot be determined without methyl orange'], ans: 0, exp: 'pH = 7 is neutral ONLY at 25°C. Self-ionization of water is endothermic, so higher T increases [H⁺] and [OH⁻] equally — still neutral!' },
  { id: 'm12-6', cat: 'Strong vs Weak (4.3.2)', prompt: 'A student dilutes 10 M HCl(aq) to 0.01 M HCl(aq) and calls it a "weak acid". Why is this wrong?', sub: 'Section 4.3.2 Common Misconception.', options: ['Strength depends on extent of ionization (HCl still ionizes completely), not concentration', '0.01 M HCl has a higher [H⁺] than 10 M HCl', 'Diluting HCl turns it into a weak alkali', 'HCl is always a weak acid regardless of concentration'], ans: 0, exp: 'Diluting a strong acid lowers [H⁺], but it remains completely ionized — so it is a dilute STRONG acid.' },
  { id: 'm12-7', cat: 'Comparing Acid Strength (4.3.3)', prompt: 'Why should you use SOLID Na₂CO₃(s) instead of AQUEOUS Na₂CO₃(aq) when comparing the strength of two acids by gas evolution rate?', sub: 'Section 4.3.3 Tip.', options: ['Reaction with aqueous Na₂CO₃(aq) is too fast (massive bubbles form instantly), making rates hard to differentiate', 'Aqueous Na₂CO₃(aq) does not react with weak acids', 'Solid Na₂CO₃(s) does not produce CO₂', 'Aqueous Na₂CO₃(aq) is insoluble'], ans: 0, exp: 'Use solid Na₂CO₃(s), CaCO₃(s), or Mg(s) at equal acid concentration and volume so the rate difference is clearly observable.' },
  { id: 'm12-8', cat: 'Salt Preparation (4.4.3)', prompt: 'In Method B (Acid + excess insoluble base), why is the base added in EXCESS instead of using an exact mole ratio?', sub: 'Section 4.4.3 Remarks.', options: ['To ensure all acid is reacted (no acid contamination); excess insoluble solid is easily removed by filtration', 'Excess base makes the crystals larger', 'Exact mole ratios do not react', 'To make the solution acidic'], ans: 0, exp: 'Excess insoluble solid is easily filtered off; if acid were left in excess, it would contaminate the final salt.' },
  { id: 'm12-9', cat: 'Salt Washing (4.4.3)', prompt: 'Why are crystals washed with a SMALL amount of COLD distilled water before drying?', sub: 'Section 4.4.3 Remarks.', options: ['Removes soluble impurities while minimising the loss of salt by dissolving', 'Cold water makes the crystals insoluble forever', 'Hot water causes the crystals to decompose', 'To dilute the impurities into the crystal lattice'], ans: 0, exp: 'Cold water = lower solubility; small amount = less contact, minimising loss of the desired soluble salt.' },
  { id: 'm12-10', cat: 'Dilution Trap (4.5.3)', prompt: '25.0 cm³ of 2.0 M HCl is diluted to 0.50 M HCl. What volume of distilled water must be FURTHER ADDED?', sub: 'Section 4.5.3 "Further added" trap (M₁V₁ = M₂V₂).', options: ['75.0 cm³ (V₂ − V₁ = 100 − 25)', '100.0 cm³ (V₂)', '50.0 cm³', '125.0 cm³'], ans: 0, exp: 'M₁V₁ = M₂V₂ → 2.0 × 25.0 = 0.50 × V₂ → V₂ = 100.0 cm³. Volume FURTHER ADDED = 100.0 − 25.0 = 75.0 cm³.' },
  { id: 'm12-11', cat: 'Primary Standard (4.6.2)', prompt: 'Why CANNOT solid NaOH(s) be weighed accurately to prepare a standard solution directly?', sub: 'Section 4.6.2.', options: ['NaOH(s) is deliquescent/hygroscopic — it absorbs water vapour and CO₂ from air during weighing', 'NaOH(s) is insoluble in water', 'NaOH(s) is a volatile liquid at room temperature', 'NaOH(s) decomposes in sunlight'], ans: 0, exp: 'NaOH(s) absorbs moisture and CO₂ from air, so its weighed mass is inaccurate.' },
  { id: 'm12-12', cat: 'Rinsing Apparatus (4.6.4)', prompt: 'In an acid-alkali titration, how should the (1) Burette, (2) Pipette, and (3) Conical flask be rinsed before use?', sub: 'Section 4.6.4 Rinsing Apparatus.', options: ['(1) & (2) Distilled water then reagent it will hold; (3) Distilled water ONLY', '(1), (2), and (3) all rinsed with distilled water then reagent', '(1) & (2) Distilled water ONLY; (3) Distilled water then reagent', 'None of them should be rinsed with distilled water'], ans: 0, exp: 'Rinsing the conical flask with reagent adds extra moles of solute! Only distilled water is used for the conical flask.' },
  { id: 'm12-13', cat: 'Indicator Choice (4.6.4)', prompt: 'Which indicator is suitable for titrating a WEAK ACID (e.g. CH₃COOH) with a STRONG ALKALI (e.g. NaOH)?', sub: 'Section 4.6.4 Indicator Choices.', options: ['Phenolphthalein (end point pH > 7; changes at pH 8.3–10)', 'Methyl orange (changes at pH 3.1–4.4)', 'No suitable indicator exists', 'Litmus paper'], ans: 0, exp: 'Weak acid + strong alkali forms a basic salt (pH > 7 at equivalence point), matching phenolphthalein. (Strong acid + weak alkali uses methyl orange).' },
  { id: 'm12-14', cat: 'Indicator Choice (4.6.4)', prompt: 'Which indicator should be used for a WEAK ACID + WEAK ALKALI titration?', sub: 'Section 4.6.4 Indicator Choices.', options: ['No suitable indicator (no sharp pH jump — use a pH meter / data logger)', 'Phenolphthalein', 'Methyl orange', 'Universal indicator'], ans: 0, exp: 'Weak acid + weak alkali has a gradual pH change with no sharp jump, so no acid-base indicator works.' },
  { id: 'm12-15', cat: 'Back Titration (4.6.5)', prompt: 'When determining NH₄⁺ content by back titration with excess NaOH(aq), why MUST the mixture be warmed before titrating with HCl(aq)?', sub: 'Section 4.6.5 Tip.', options: ['Warming drives off NH₃(g) so the reaction goes to completion; otherwise dissolved NH₃ reacts with HCl and underestimates NH₄⁺', 'Warming neutralizes the excess NaOH', 'Warming prevents HCl from evaporating', 'NH₄⁺ only dissolves in hot water'], ans: 0, exp: 'Heating removes NH₃(g) from solution, preventing leftover dissolved NH₃ from neutralizing the titrant HCl(aq).' }
];

// Section 4.6.6: Dilution of Concentrated Sulphuric Acid (appended with IDs)
MODE12_QUIZ.push(
  {
    id: 'm12-16',
    cat: 'Conc. H₂SO₄ Dilution (4.6.6)',
    prompt: 'What is the correct procedure for diluting concentrated sulphuric acid, conc. H₂SO₄(l)?',
    sub: 'Section 4.6.6 HKEAA Answer Framework.',
    options: [
      'Add conc. H₂SO₄ slowly in small portions to a large amount of cold water with constant stirring, waiting between additions for heat to dissipate',
      'Pour a large amount of cold water quickly into conc. H₂SO₄ in a beaker',
      'Add conc. H₂SO₄ to hot water without stirring so it sinks to the bottom',
      'Mix equal volumes of water and conc. H₂SO₄ in a sealed volumetric flask'
    ],
    ans: 0,
    exp: 'Always add conc. H₂SO₄ slowly in small portions into a large amount of cold water with constant stirring, waiting between additions for the heat to dissipate.'
  },
  {
    id: 'm12-17',
    cat: 'Conc. H₂SO₄ Dilution Trap (4.6.6)',
    prompt: 'Why must you NEVER add water directly to concentrated sulphuric acid?',
    sub: 'Section 4.6.6 Safety & Enthalpy Trap.',
    options: [
      'It releases a large amount of heat (highly exothermic) and causes corrosive acid to splash out',
      'Water reacts with H₂SO₄ to produce explosive H₂(g)',
      'Conc. H₂SO₄ freezes into an insoluble solid on contact with water',
      'Adding water decomposes H₂SO₄ into toxic SO₂(g)'
    ],
    ans: 0,
    exp: 'Dilution of conc. H₂SO₄ is highly exothermic — adding water to the acid releases a large amount of heat locally, boiling the water and causing corrosive acid to splash out.'
  }
);

// =========================================================================
// 1b. SHARED SCORE HELPER  (defensive against uninitialised state.score)
// =========================================================================
function awardPoints(n) {
  var st;
  try { st = state; } catch (e) { return; }
  if (!st) return;
  var s = (typeof st.score === 'number' && isFinite(st.score)) ? st.score : Number(st.score);
  if (!isFinite(s)) s = 0;
  var k = (typeof st.streak === 'number' && isFinite(st.streak)) ? st.streak : Number(st.streak);
  if (!isFinite(k)) k = 0;
  st.score = s + n;
  st.streak = k + 1;
}

// =========================================================================
// 2. PATCH MODE 11 (METALS LAB) WITH ⌨️ TYPING MODE
// =========================================================================

const m11TypeState = { deck: [], count: 0, current: null, answered: false };

function getMetalsAcceptedAnswers(item) {
  const map = {
    'mc-zno': ['yellow when hot, white when cold', 'yellow (hot) / white (cold)', 'yellow when hot white when cold', 'yellow/white'],
    'mc-pbo': ['orange when hot, yellow when cold', 'orange (hot) / yellow (cold)', 'orange when hot yellow when cold', 'orange/yellow'],
    'mc-cuo': ['black', 'black solid'],
    'mc-fe3o4': ['black', 'black solid'],
    'mc-hgo': ['red', 'red solid'],
    'mc-rust': ['reddish-brown', 'reddish brown', 'reddish-brown solid', 'reddish brown solid', 'brown'],
    'mc-k-flame': ['lilac', 'lilac flame'],
    'mc-na-flame': ['golden yellow', 'golden yellow flame', 'yellow'],
    'mc-ca-flame': ['brick red', 'brick-red', 'brick red flame'],
    'mc-mg-flame': ['bright white', 'dazzling white', 'bright white (dazzling)', 'white'],
    'mc-fe2-ind': ['blue', 'yellow to blue', 'yellow -> blue', 'yellow → blue'],
    'mc-oh-ind': ['pink', 'colourless to pink', 'colorless to pink', 'colourless -> pink', 'colourless → pink'],
    'mc-caso4': ['white', 'white insoluble layer', 'white ppt', 'white solid'],
    'mc-cu-dep': ['reddish-brown', 'reddish brown', 'brown', 'reddish-brown solid', 'brown solid']
  };
  return map[item.id] || [String(item.color || '').toLowerCase()];
}

(function patchMode11Typing() {
  const m11Sec = document.getElementById('screen-mode11');
  if (!m11Sec || document.getElementById('m11-tab-typing')) return;

  // Add 4th tab button
  const tabBar = document.getElementById('m11-tab-quiz')?.parentElement;
  if (tabBar) {
    const btn = document.createElement('button');
    btn.id = 'm11-tab-typing';
    btn.className = 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
    btn.textContent = '⌨️ Typing Mode';
    btn.onclick = () => switchMode11Sub('typing');
    tabBar.appendChild(btn);
  }

  // Add Typing Mode panel
  const panel = document.createElement('div');
  panel.id = 'm11-panel-typing';
  panel.className = 'hidden glass-card rounded-2xl p-6 sm:p-7 space-y-5';
  panel.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <span class="text-xs font-bold uppercase px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">Topic 3 • Active Recall Typing</span>
      <span id="m11-type-count" class="text-xs font-mono text-slate-300 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">Typing #1</span>
    </div>
    <div class="rounded-2xl bg-slate-950/70 border border-slate-800 p-6 text-center space-y-2">
      <p class="text-xs uppercase tracking-wider text-slate-400 font-semibold">Type the exact HKEAA color / observation for:</p>
      <div id="m11-type-item" class="text-3xl sm:text-4xl font-extrabold font-mono text-white"></div>
      <p id="m11-type-sub" class="text-sm text-slate-300"></p>
    </div>
    <div class="space-y-3">
      <input id="m11-type-input" type="text" placeholder="e.g. lilac, black, yellow when hot white when cold, blue..." class="w-full px-4 py-3.5 rounded-xl bg-slate-950/90 border border-slate-700 focus:border-indigo-400 focus:outline-none text-base font-mono text-white" autocomplete="off" />
      <div id="m11-type-submit-wrap">
        <button onclick="gradeM11Typing()" class="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-extrabold text-base transition">Check Color (Enter)</button>
      </div>
    </div>
    <div id="m11-type-fb" class="hidden rounded-xl p-5 border space-y-3">
      <div class="flex items-center gap-3">
        <span id="m11-type-icon" class="text-2xl"></span>
        <h4 id="m11-type-title" class="font-bold text-base"></h4>
      </div>
      <div id="m11-type-details" class="text-sm sm:text-base text-slate-200 flex items-center gap-2.5"></div>
      <div class="pt-1">
        <button onclick="nextM11Typing()" class="px-6 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-indigo-100 font-bold text-sm transition">Next Species (Enter) →</button>
      </div>
    </div>
  `;
  m11Sec.appendChild(panel);

  // Update switchMode11Sub to support 'typing'
  const _origSwitchM11 = window.switchMode11Sub;
  window.switchMode11Sub = function (sub) {
    if (typeof _origSwitchM11 === 'function' && sub !== 'typing') {
      _origSwitchM11(sub);
    }
    const tabs = { matcher: 'm11-tab-matcher', extractor: 'm11-tab-extractor', quiz: 'm11-tab-quiz', typing: 'm11-tab-typing' };
    const panels = { matcher: 'm11-panel-matcher', extractor: 'm11-panel-extractor', quiz: 'm11-panel-quiz', typing: 'm11-panel-typing' };
    Object.keys(tabs).forEach(k => {
      const t = document.getElementById(tabs[k]);
      const p = document.getElementById(panels[k]);
      if (t) t.className = k === sub ? 'px-3.5 py-1.5 rounded-lg font-bold bg-indigo-500 text-white transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
      if (p) p.classList.toggle('hidden', k !== sub);
    });
    if (sub === 'typing') {
      if (!m11TypeState.current) nextM11Typing();
      setTimeout(() => document.getElementById('m11-type-input')?.focus(), 50);
    }
  };

  // Add Enter key support for Mode 11 Typing
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    if (!document.getElementById('screen-mode11').classList.contains('hidden') && !document.getElementById('m11-panel-typing').classList.contains('hidden')) {
      if (m11TypeState.answered) nextM11Typing(); else gradeM11Typing();
    }
  });
})();

function nextM11Typing() {
  if (m11TypeState.deck.length === 0) m11TypeState.deck = shuffle(METALS_COLORS);
  const item = m11TypeState.deck.pop();
  m11TypeState.current = item; m11TypeState.count++; m11TypeState.answered = false;
  document.getElementById('m11-type-count').textContent = `Typing #${m11TypeState.count}`;
  document.getElementById('m11-type-item').textContent = item.item;
  document.getElementById('m11-type-sub').textContent = item.sub;
  const inp = document.getElementById('m11-type-input');
  inp.value = ''; inp.disabled = false; inp.focus();
  document.getElementById('m11-type-submit-wrap').classList.remove('hidden');
  document.getElementById('m11-type-fb').classList.add('hidden');
}

function gradeM11Typing() {
  if (m11TypeState.answered) return;
  const inp = document.getElementById('m11-type-input');
  const raw = inp.value.trim().toLowerCase();
  if (!raw) return;
  m11TypeState.answered = true; inp.disabled = true;
  document.getElementById('m11-type-submit-wrap').classList.add('hidden');

  const item = m11TypeState.current;
  const accepted = getMetalsAcceptedAnswers(item);
  const isCorrect = accepted.includes(raw);
  const fb = document.getElementById('m11-type-fb');

  if (isCorrect) {
    awardPoints(15);
    fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-3';
    document.getElementById('m11-type-icon').textContent = '✅';
    document.getElementById('m11-type-title').textContent = 'Spot On! (+15 pts)';
    document.getElementById('m11-type-title').className = 'font-bold text-base text-emerald-300';
  } else {
    state.streak = 0;
    fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-3';
    document.getElementById('m11-type-icon').textContent = '❌';
    document.getElementById('m11-type-title').textContent = `You wrote "${raw}" — Review Color`;
    document.getElementById('m11-type-title').className = 'font-bold text-base text-rose-300';
  }
  const dot = `<span class="w-4 h-4 rounded-full border border-slate-400 inline-block shrink-0" style="background:${item.swatch}"></span>`;
  document.getElementById('m11-type-details').innerHTML = `${dot}<span><strong class="font-mono text-white">${item.item}</strong> (${item.sub}) → <strong class="font-mono text-indigo-300">${item.color}</strong></span>`;
  updateHUD(); fb.classList.remove('hidden');
}

// =========================================================================
// 3. MODE 12 UI INJECTION & NAVIGATION HOOKS
// =========================================================================

(function initMode12UI() {
  const homeSec = document.getElementById('screen-home');
  if (homeSec && !document.getElementById('card-mode12')) {
    const card = document.createElement('div');
    card.id = 'card-mode12';
    card.className = 'glass-card rounded-2xl p-6 border-t-4 border-t-fuchsia-400 space-y-4';
    card.innerHTML = `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold uppercase bg-fuchsia-400 text-slate-950">NEW</span>
            <span class="text-xs font-bold uppercase tracking-wider text-fuchsia-400">Mode 12 • Topic 4 — Acids &amp; Alkalis</span>
          </div>
          <span class="text-2xl">🧪</span>
        </div>
        <h3 class="text-xl sm:text-2xl font-extrabold text-white">Acids &amp; Alkalis Mastery Lab (4.1–4.6)</h3>
        <p class="text-sm text-slate-300 leading-relaxed">
          Master all 9 cation precipitate tests (NaOH vs NH₃ dropwise/excess), salt preparation methods (A/B/C), drying agents, indicators, titration traps, and conc. H₂SO₄ dilution safety.
        </p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button onclick="startMode12('cations')" class="px-4 py-3 rounded-xl bg-fuchsia-500/20 hover:bg-fuchsia-500/30 border border-fuchsia-500/40 text-left transition">
          <div class="text-sm font-extrabold text-fuchsia-300">🧪 Cation Precipitate Lab</div>
          <div class="text-xs text-slate-300 mt-0.5">NaOH &amp; NH₃ dropwise/excess</div>
        </button>
        <button onclick="startMode12('salts')" class="px-4 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-fuchsia-400 text-left transition">
          <div class="text-sm font-extrabold text-white">🧂 Salt Prep Sorter</div>
          <div class="text-xs text-slate-400 mt-0.5">Methods A, B &amp; C + solubility</div>
        </button>
        <button onclick="startMode12('quiz')" class="px-4 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-fuchsia-400 text-left transition">
          <div class="text-sm font-extrabold text-white">⚖️ Topic 4 Boss Quiz</div>
          <div class="text-xs text-slate-400 mt-0.5">17 pH, drying, dilution &amp; titration traps</div>
        </button>
      </div>
    `;
    const firstChild = homeSec.children[0];
    if (firstChild && firstChild.nextSibling) homeSec.insertBefore(card, firstChild.nextSibling);
    else homeSec.appendChild(card);
  }

  const mainEl = document.querySelector('main');
  if (mainEl && !document.getElementById('screen-mode12')) {
    const sec = document.createElement('section');
    sec.id = 'screen-mode12';
    sec.className = 'hidden space-y-5';
    sec.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3">
        <button onclick="goHome()" class="text-sm text-slate-300 hover:text-white flex items-center gap-1.5 transition">← Back to Modes</button>
        <div class="inline-flex flex-wrap rounded-xl bg-slate-900 p-1 border border-slate-800 text-sm gap-1">
          <button id="m12-tab-cations" onclick="switchMode12Sub('cations')" class="px-3.5 py-1.5 rounded-lg font-bold bg-fuchsia-500 text-white transition">🧪 Cation Precipitates</button>
          <button id="m12-tab-salts" onclick="switchMode12Sub('salts')" class="px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition">🧂 Salt Prep Sorter</button>
          <button id="m12-tab-quiz" onclick="switchMode12Sub('quiz')" class="px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition">⚖️ Topic 4 Quiz</button>
        </div>
      </div>

      <!-- SUB-MODE A: CATION PRECIPITATE LAB -->
      <div id="m12-panel-cations" class="glass-card rounded-2xl p-6 sm:p-7 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold uppercase px-2.5 py-1 rounded bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40">Section 4.1.4 • NaOH(aq) vs NH₃(aq)</span>
          <div class="flex items-center gap-3">
            <button onclick="toggleM12CationTable()" class="text-xs text-cyan-400 hover:underline">Toggle Reference Table</button>
            <span id="m12-cat-count" class="text-xs font-mono text-slate-300 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">Test #1</span>
          </div>
        </div>

        <div id="m12-cation-ref" class="hidden overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80 p-3">
          <table class="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr class="border-b border-slate-800 text-slate-300 uppercase text-xs">
                <th class="py-2 px-2">Ion</th>
                <th class="py-2 px-2">NaOH (dropwise)</th>
                <th class="py-2 px-2">NaOH (excess)</th>
                <th class="py-2 px-2">NH₃ (dropwise)</th>
                <th class="py-2 px-2">NH₃ (excess)</th>
              </tr>
            </thead>
            <tbody id="m12-cation-ref-body" class="divide-y divide-slate-800/60"></tbody>
          </table>
        </div>

        <div class="rounded-2xl bg-slate-950/70 border border-slate-800 p-6 text-center space-y-2">
          <p id="m12-cat-prompt" class="text-lg sm:text-xl font-bold text-white"></p>
          <p id="m12-cat-sub" class="text-sm text-slate-300"></p>
        </div>

        <div id="m12-cat-options" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div>

        <div id="m12-cat-fb" class="hidden rounded-xl p-5 border space-y-2.5">
          <div class="flex items-center gap-3">
            <span id="m12-cat-icon" class="text-2xl"></span>
            <h4 id="m12-cat-title" class="font-bold text-base"></h4>
          </div>
          <p id="m12-cat-details" class="text-sm sm:text-base text-slate-200"></p>
          <div class="pt-1">
            <button onclick="nextM12Cation()" class="px-6 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-fuchsia-100 font-bold text-sm transition">Next Cation Test →</button>
          </div>
        </div>
      </div>

      <!-- SUB-MODE B: SALT PREP SORTER -->
      <div id="m12-panel-salts" class="hidden glass-card rounded-2xl p-6 sm:p-7 space-y-5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold uppercase px-2.5 py-1 rounded bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40">Sections 4.4.2 &amp; 4.4.3 • Solubility &amp; Salt Prep</span>
          <span id="m12-salt-count" class="text-xs font-mono text-slate-300 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">Salt #1</span>
        </div>

        <div class="rounded-2xl bg-slate-950/70 border border-slate-800 p-6 text-center space-y-2">
          <p class="text-xs uppercase tracking-wider text-slate-400 font-semibold">Choose the correct preparation method for:</p>
          <div id="m12-salt-name" class="text-2xl sm:text-3xl font-extrabold text-white font-mono"></div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button type="button" onclick="gradeM12Salt('A')" class="m12-salt-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-amber-400 text-center space-y-1 transition">
            <div class="font-bold text-amber-300 text-base">Method A</div>
            <div class="text-xs font-semibold text-white">Precipitation</div>
            <div class="text-xs text-slate-400">Insoluble salt (2 soluble reagents)</div>
          </button>
          <button type="button" onclick="gradeM12Salt('B')" class="m12-salt-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-center space-y-1 transition">
            <div class="font-bold text-cyan-300 text-base">Method B</div>
            <div class="text-xs font-semibold text-white">Acid + Excess Insoluble Base</div>
            <div class="text-xs text-slate-400">Soluble salt (non-Group I / NH₄⁺)</div>
          </button>
          <button type="button" onclick="gradeM12Salt('C')" class="m12-salt-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-fuchsia-400 text-center space-y-1 transition">
            <div class="font-bold text-fuchsia-300 text-base">Method C</div>
            <div class="text-xs font-semibold text-white">Titration + Crystallisation</div>
            <div class="text-xs text-slate-400">Soluble Na⁺, K⁺, or NH₄⁺ salt</div>
          </button>
        </div>

        <div id="m12-salt-fb" class="hidden rounded-xl p-5 border space-y-2.5">
          <div class="flex items-center gap-3">
            <span id="m12-salt-icon" class="text-2xl"></span>
            <h4 id="m12-salt-title" class="font-bold text-base"></h4>
          </div>
          <p id="m12-salt-details" class="text-sm sm:text-base text-slate-200"></p>
          <div class="pt-1">
            <button onclick="nextM12Salt()" class="px-6 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-fuchsia-100 font-bold text-sm transition">Next Salt →</button>
          </div>
        </div>
      </div>

      <!-- SUB-MODE C: TOPIC 4 BOSS QUIZ -->
      <div id="m12-panel-quiz" class="hidden glass-card rounded-2xl p-6 sm:p-7 space-y-5">
        <div class="flex items-center justify-between gap-2">
          <span id="m12-q-cat" class="text-xs font-bold uppercase px-2.5 py-1 rounded bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40"></span>
          <span id="m12-q-count" class="text-xs font-mono text-slate-300 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">Quiz #1</span>
        </div>
        <div class="rounded-2xl bg-slate-950/70 border border-slate-800 p-6 space-y-2">
          <p id="m12-q-prompt" class="text-lg sm:text-xl font-bold text-white leading-snug"></p>
          <p id="m12-q-sub" class="text-sm text-slate-300"></p>
        </div>
        <div id="m12-q-options" class="grid grid-cols-1 gap-3"></div>
        <div id="m12-q-fb" class="hidden rounded-xl p-5 border space-y-3">
          <div class="flex items-center gap-3">
            <span id="m12-q-icon" class="text-2xl"></span>
            <h4 id="m12-q-title" class="font-bold text-base"></h4>
          </div>
          <div id="m12-q-details" class="text-sm sm:text-base text-slate-200"></div>
          <div class="pt-1">
            <button onclick="nextM12Quiz()" class="px-6 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-fuchsia-100 font-bold text-sm transition">Next Question →</button>
          </div>
        </div>
      </div>
    `;
    mainEl.appendChild(sec);
  }

  // Hook into showScreen & updateHUD
  const _prevShowScreen = window.showScreen;
  window.showScreen = function (id) {
    const m12 = document.getElementById('screen-mode12');
    if (m12) m12.classList.add('hidden');
    if (id === 'screen-mode12') {
      ['screen-home', 'screen-game', 'screen-mode4', 'screen-mode5', 'screen-mode6', 'screen-mode7', 'screen-mode8', 'screen-mode9', 'screen-mode10', 'screen-mode11', 'screen-summary'].forEach(s => {
        const el = document.getElementById(s);
        if (el) el.classList.add('hidden');
      });
      if (m12) m12.classList.remove('hidden');
    } else if (typeof _prevShowScreen === 'function') {
      _prevShowScreen(id);
    }
  };

  const _prevUpdateHUD = window.updateHUD;
  window.updateHUD = function () {
    if (typeof _prevUpdateHUD === 'function') _prevUpdateHUD();
    const modeBadge = document.getElementById('hud-mode');
    if (state.mode === 12 && modeBadge) {
      modeBadge.textContent = 'Mode 12: Acids & Alkalis';
      modeBadge.classList.remove('hidden');
    }
  };
})();

// =========================================================================
// 4. MODE 12 ENGINE
// =========================================================================

const m12State = {
  catCount: 0, catCurrent: null, catAnswered: false,
  saltDeck: [], saltCount: 0, saltCurrent: null, saltAnswered: false,
  qDeck: [], qCount: 0, qCurrent: null, qAnswered: false
};

function startMode12(sub = 'cations') {
  state.mode = 12;
  updateHUD();
  showScreen('screen-mode12');
  renderM12CationRef();
  switchMode12Sub(sub);
}

function renderM12CationRef() {
  const tbody = document.getElementById('m12-cation-ref-body');
  if (!tbody || tbody.children.length > 0) return;
  tbody.innerHTML = CATION_TESTS.map(c => `
    <tr class="hover:bg-slate-900/50">
      <td class="py-2 px-2 font-mono font-bold text-white">${c.ion}</td>
      <td class="py-2 px-2 text-slate-200">${c.naohDrop}</td>
      <td class="py-2 px-2 ${c.naohEx.includes('Redissolves') ? 'text-emerald-300 font-semibold' : 'text-slate-400'}">${c.naohEx}</td>
      <td class="py-2 px-2 text-slate-200">${c.nh3Drop}</td>
      <td class="py-2 px-2 ${c.nh3Ex.includes('Redissolves') ? 'text-cyan-300 font-semibold' : 'text-slate-400'}">${c.nh3Ex}</td>
    </tr>
  `).join('');
}

function toggleM12CationTable() {
  document.getElementById('m12-cation-ref')?.classList.toggle('hidden');
}

function switchMode12Sub(sub) {
  const tabs = { cations: 'm12-tab-cations', salts: 'm12-tab-salts', quiz: 'm12-tab-quiz' };
  const panels = { cations: 'm12-panel-cations', salts: 'm12-panel-salts', quiz: 'm12-panel-quiz' };
  Object.keys(tabs).forEach(k => {
    document.getElementById(tabs[k]).className = k === sub ? 'px-3.5 py-1.5 rounded-lg font-bold bg-fuchsia-500 text-white transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
    document.getElementById(panels[k]).classList.toggle('hidden', k !== sub);
  });
  if (sub === 'cations' && !m12State.catCurrent) nextM12Cation();
  if (sub === 'salts' && !m12State.saltCurrent) nextM12Salt();
  if (sub === 'quiz' && !m12State.qCurrent) nextM12Quiz();
}

// --- Sub-Mode A: Cation Precipitate Lab ---
function nextM12Cation() {
  const c = CATION_TESTS[Math.floor(Math.random() * CATION_TESTS.length)];
  const askNaOH = Math.random() < 0.5;
  const reagent = askNaOH ? 'NaOH(aq)' : 'NH₃(aq)';
  const correct = askNaOH ? `${c.naohDrop} → ${c.naohEx}` : `${c.nh3Drop} → ${c.nh3Ex}`;

  // Build distractors from real HKEAA observation pairs (guarantees 3 unique wrong options)
  const allPairs = new Set();
  CATION_TESTS.forEach(x => {
    allPairs.add(`${x.naohDrop} → ${x.naohEx}`);
    allPairs.add(`${x.nh3Drop} → ${x.nh3Ex}`);
  });
  allPairs.delete(correct);
  const distractors = shuffle([...allPairs]).slice(0, 3);
  const opts = shuffle([correct, ...distractors]);

  m12State.catCurrent = { c, reagent, correct };
  m12State.catCount++; m12State.catAnswered = false;
  document.getElementById('m12-cat-count').textContent = `Test #${m12State.catCount}`;
  document.getElementById('m12-cat-prompt').textContent = `${reagent} is added dropwise, then in EXCESS, to ${c.ion}.`;
  document.getElementById('m12-cat-sub').textContent = 'Select the exact observation (Dropwise → Excess):';
  document.getElementById('m12-cat-fb').classList.add('hidden');

  document.getElementById('m12-cat-options').innerHTML = opts.map(opt => `
    <button type="button" onclick="gradeM12Cation('${opt.replace(/'/g, "\\'")}')" class="m12-cat-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-left text-sm font-semibold text-slate-100 transition">${opt}</button>
  `).join('');
}

function gradeM12Cation(chosen) {
  if (m12State.catAnswered) return;
  m12State.catAnswered = true;
  const { c, reagent, correct } = m12State.catCurrent;
  const isCorrect = (chosen === correct);
  document.querySelectorAll('.m12-cat-btn').forEach(btn => {
    btn.disabled = true;
    if (btn.textContent.trim() === correct) btn.classList.add('border-emerald-400', 'bg-emerald-950/50', 'text-emerald-300');
    else if (btn.textContent.trim() === chosen && !isCorrect) btn.classList.add('border-rose-400', 'bg-rose-950/50', 'text-rose-300');
  });
  const fb = document.getElementById('m12-cat-fb');
  if (isCorrect) {
    awardPoints(12);
    fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-2.5';
    document.getElementById('m12-cat-icon').textContent = '✅';
    document.getElementById('m12-cat-title').textContent = 'Exact Precipitate Match! (+12 pts)';
    document.getElementById('m12-cat-title').className = 'font-bold text-base text-emerald-300';
  } else {
    state.streak = 0;
    fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-2.5';
    document.getElementById('m12-cat-icon').textContent = '❌';
    document.getElementById('m12-cat-title').textContent = `Review ${c.ion} + ${reagent}`;
    document.getElementById('m12-cat-title').className = 'font-bold text-base text-rose-300';
  }
  document.getElementById('m12-cat-details').textContent = c.note;
  updateHUD(); fb.classList.remove('hidden');
}

// --- Sub-Mode B: Salt Prep Sorter ---
function nextM12Salt() {
  if (m12State.saltDeck.length === 0) m12State.saltDeck = shuffle(SALT_PREP_ITEMS);
  m12State.saltCurrent = m12State.saltDeck.pop();
  m12State.saltCount++; m12State.saltAnswered = false;
  document.getElementById('m12-salt-count').textContent = `Salt #${m12State.saltCount}`;
  document.getElementById('m12-salt-name').textContent = m12State.saltCurrent.salt;
  document.getElementById('m12-salt-fb').classList.add('hidden');
  document.querySelectorAll('.m12-salt-btn').forEach(b => { b.disabled = false; b.classList.remove('opacity-50'); });
}

function gradeM12Salt(choice) {
  if (m12State.saltAnswered) return;
  m12State.saltAnswered = true;
  document.querySelectorAll('.m12-salt-btn').forEach(b => { b.disabled = true; b.classList.add('opacity-50'); });
  const cur = m12State.saltCurrent, isCorrect = (choice === cur.method);
  const fb = document.getElementById('m12-salt-fb');
  if (isCorrect) {
    awardPoints(10);
    fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-2.5';
    document.getElementById('m12-salt-icon').textContent = '✅';
    document.getElementById('m12-salt-title').textContent = `Correct — Method ${cur.method}! (+10 pts)`;
    document.getElementById('m12-salt-title').className = 'font-bold text-base text-emerald-300';
  } else {
    state.streak = 0;
    fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-2.5';
    document.getElementById('m12-salt-icon').textContent = '❌';
    document.getElementById('m12-salt-title').textContent = `Should be Method ${cur.method}`;
    document.getElementById('m12-salt-title').className = 'font-bold text-base text-rose-300';
  }
  document.getElementById('m12-salt-details').textContent = cur.note;
  updateHUD(); fb.classList.remove('hidden');
}

// --- Sub-Mode C: Topic 4 Boss Quiz ---
function nextM12Quiz() {
  if (m12State.qDeck.length === 0) m12State.qDeck = shuffle(MODE12_QUIZ);
  const q = m12State.qDeck.pop();
  m12State.qCurrent = q; m12State.qCount++; m12State.qAnswered = false;
  document.getElementById('m12-q-cat').textContent = q.cat;
  document.getElementById('m12-q-count').textContent = `Quiz #${m12State.qCount}`;
  document.getElementById('m12-q-prompt').textContent = q.prompt;
  document.getElementById('m12-q-sub').textContent = q.sub;
  document.getElementById('m12-q-fb').classList.add('hidden');

  const indexed = shuffle(q.options.map((text, i) => ({ text, isAns: i === q.ans })));
  const wrap = document.getElementById('m12-q-options');
  wrap.innerHTML = '';
  indexed.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'm12-q-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-left text-sm text-slate-100 transition';
    btn.textContent = opt.text;
    btn.onclick = () => gradeM12Quiz(btn, opt.isAns, indexed, q);
    wrap.appendChild(btn);
  });
}

function gradeM12Quiz(clickedBtn, isCorrect, indexed, q) {
  if (m12State.qAnswered) return;
  m12State.qAnswered = true;
  document.querySelectorAll('.m12-q-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (indexed[i].isAns) btn.classList.add('border-emerald-400', 'bg-emerald-950/50', 'text-emerald-300');
  });
  const fb = document.getElementById('m12-q-fb');
  if (isCorrect) {
    awardPoints(15);
    fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-3';
    document.getElementById('m12-q-icon').textContent = '✅';
    document.getElementById('m12-q-title').textContent = 'Exact HKEAA Answer! (+15 pts)';
    document.getElementById('m12-q-title').className = 'font-bold text-base text-emerald-300';
  } else {
    clickedBtn.classList.add('border-rose-400', 'bg-rose-950/50', 'text-rose-300');
    state.streak = 0;
    // Defensive: state.weaknessQueue may be undefined; match by id (with prompt fallback)
    if (!Array.isArray(state.weaknessQueue)) state.weaknessQueue = [];
    const qKey = q.id || q.prompt;
    if (!state.weaknessQueue.some(item => item.q && (item.q.id || item.q.prompt) === qKey)) {
      state.weaknessQueue.push({ q, mode: 12, countdown: 2 });
    }
    fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-3';
    document.getElementById('m12-q-icon').textContent = '❌';
    document.getElementById('m12-q-title').textContent = 'Review Topic 4 Concept';
    document.getElementById('m12-q-title').className = 'font-bold text-base text-rose-300';
  }
  document.getElementById('m12-q-details').textContent = q.exp;
  updateHUD(); fb.classList.remove('hidden');
}
