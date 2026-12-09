// =========================================================================
// MODE 11: METALS MASTERY LAB (Topic 3 — Extraction, Colors, Precipitates & Rusting)
// Auto-injects into index.html without modifying app.js or organic_hazard.js
// =========================================================================

// 1. DATASETS (Grounded in Topic 3 Notes)
const METALS_COLORS = [
  { id: 'mc-zno', item: 'ZnO(s)', sub: 'Zinc oxide', color: 'yellow (hot) / white (cold)', swatch: '#fef08a' },
  { id: 'mc-pbo', item: 'PbO(s)', sub: 'Lead(II) oxide', color: 'orange (hot) / yellow (cold)', swatch: '#fb923c' },
  { id: 'mc-cuo', item: 'CuO(s)', sub: 'Copper(II) oxide', color: 'black solid', swatch: '#1e293b' },
  { id: 'mc-fe3o4', item: 'Fe₃O₄(s)', sub: 'Iron(II,III) oxide', color: 'black solid', swatch: '#0f172a' },
  { id: 'mc-hgo', item: 'HgO(s)', sub: 'Mercury(II) oxide', color: 'red solid', swatch: '#dc2626' },
  { id: 'mc-rust', item: 'Fe₂O₃·nH₂O(s)', sub: 'Rust (hydrated iron(III) oxide)', color: 'reddish-brown solid', swatch: '#9a3412' },
  { id: 'mc-k-flame', item: 'K (flame)', sub: 'Potassium burning', color: 'lilac flame', swatch: '#c084fc' },
  { id: 'mc-na-flame', item: 'Na (flame)', sub: 'Sodium burning', color: 'golden yellow flame', swatch: '#facc15' },
  { id: 'mc-ca-flame', item: 'Ca (flame)', sub: 'Calcium burning', color: 'brick red flame', swatch: '#ea580c' },
  { id: 'mc-mg-flame', item: 'Mg (burning)', sub: 'Magnesium in O₂', color: 'bright white (dazzling)', swatch: '#f8fafc' },
  { id: 'mc-fe2-ind', item: 'K₃Fe(CN)₆ + Fe²⁺', sub: 'Rust indicator (oxidation)', color: 'yellow → blue', swatch: '#2563eb' },
  { id: 'mc-oh-ind', item: 'Phenolphthalein + OH⁻', sub: 'Rust indicator (reduction)', color: 'colourless → pink', swatch: '#ec4899' },
  { id: 'mc-caso4', item: 'CaSO₄ / PbCl₂ / PbSO₄', sub: 'Insoluble acid coat', color: 'white insoluble layer', swatch: '#e2e8f0' },
  { id: 'mc-cu-dep', item: 'Cu(s) deposit', sub: 'Zn + CuSO₄(aq)', color: 'reddish-brown solid', swatch: '#b45309' }
];

const EXTRACTION_METALS = [
  { metal: 'Potassium (K)', method: 'electrolysis', note: 'Very reactive (K–Al): must use electrolysis of MOLTEN ore (never aqueous).' },
  { metal: 'Sodium (Na)', method: 'electrolysis', note: 'Very reactive (K–Al): extracted by electrolysis of molten NaCl.' },
  { metal: 'Calcium (Ca)', method: 'electrolysis', note: 'Very reactive (K–Al): very stable compound; requires electrolysis of molten ore.' },
  { metal: 'Magnesium (Mg)', method: 'electrolysis', note: 'Very reactive (K–Al): extracted by electrolysis of molten MgCl₂.' },
  { metal: 'Aluminium (Al)', method: 'electrolysis', note: 'Very reactive (K–Al): extracted by electrolysis of molten Al₂O₃.' },
  { metal: 'Zinc (Zn)', method: 'carbon', note: 'Moderately reactive (Zn–Cu): reduced by C or CO. Trap: H₂ CANNOT reduce ZnO(s)!' },
  { metal: 'Iron (Fe)', method: 'carbon', note: 'Moderately reactive (Zn–Cu): reduced by C (charcoal/coke) or CO in a blast furnace.' },
  { metal: 'Tin (Sn)', method: 'carbon', note: 'Moderately reactive (Zn–Cu): extracted by carbon reduction of its oxide.' },
  { metal: 'Lead (Pb)', method: 'carbon', note: 'Moderately reactive (Zn–Cu): PbO is reduced by heating with carbon powder.' },
  { metal: 'Copper (Cu)', method: 'carbon', note: 'Moderately reactive (Zn–Cu): CuO is reduced by heating with C, CO, or H₂.' },
  { metal: 'Mercury (Hg)', method: 'heating', note: 'Unreactive (Hg, Ag): HgO decomposes on direct heating (Hg vapour condenses to silvery liquid).' },
  { metal: 'Silver (Ag)', method: 'heating', note: 'Unreactive (Hg, Ag): 2Ag₂O(s) → 4Ag(s) + O₂(g) by direct heating (thermal decomposition).' }
];

const MODE11_QUIZ = [
  { cat: 'Extraction Trap (3.1.2)', prompt: 'Which reducing agent CANNOT reduce zinc oxide, ZnO(s), to zinc metal, Zn(s)?', sub: 'Section 3.1.2 Carbon Reduction table.', options: ['Hydrogen gas, H₂(g)', 'Carbon (charcoal / coke), C(s)', 'Carbon monoxide, CO(g)', 'Electrolysis of molten ZnO'], ans: 0, exp: 'C and CO can reduce ZnO(s) to Zn(s), but H₂(g) CANNOT reduce ZnO(s).' },
  { cat: 'Extraction Rule (3.1.2)', prompt: 'Why must the ore be MOLTEN (not aqueous) when extracting K, Na, Ca, Mg, or Al by electrolysis?', sub: 'Section 3.1.2 Tip.', options: ['In aqueous solution, H⁺(aq) is preferentially discharged to give H₂(g) instead of the reactive metal', 'Molten ores are cheaper to heat than aqueous solutions', 'Reactive metals do not dissolve in water', 'Aqueous solutions cannot conduct electricity'], ans: 0, exp: 'Always specify "electrolysis of MOLTEN ore" — in aqueous solution, H⁺(aq) discharges instead of K⁺–Al³⁺.' },
  { cat: 'Thermal Decomposition (3.1.3)', prompt: 'Which of the following is NOT a thermal decomposition reaction?', sub: 'Section 3.1.3 Definition.', options: ['CuO(s) + H₂(g) → Cu(s) + H₂O(l)', '2Ag₂O(s) → 4Ag(s) + O₂(g)', 'CaCO₃(s) → CaO(s) + CO₂(g)', '2NaHCO₃(s) → Na₂CO₃(s) + CO₂(g) + H₂O(l)'], ans: 0, exp: 'Thermal decomposition breaks ONE reactant into two or more products under heat. CuO + H₂ has 2 reactants (reduction).' },
  { cat: 'Thermal Decomposition (3.1.3)', prompt: 'Which metal carbonates and metal hydroxides do NOT decompose under strong heating?', sub: 'Section 3.1.3 Table.', options: ['Group I metals (e.g. Na₂CO₃, K₂CO₃, NaOH, KOH)', 'Group II metals (e.g. CaCO₃, Mg(OH)₂)', 'Transition metals (e.g. CuCO₃, Fe(OH)₃)', 'Mercury and silver compounds'], ans: 0, exp: 'Group I metal carbonates and hydroxides are thermally stable and do not decompose on heating.' },
  { cat: 'Flame Test Misconception (3.2.1)', prompt: 'A student claims magnesium can be identified by a flame test because it burns with a bright white flame. Why is this WRONG?', sub: 'Section 3.2.1 Common Misconception.', options: ['Magnesium has NO characteristic flame colour in a flame test, despite burning with a dazzling white flame', 'Magnesium burns with a lilac flame instead', 'Magnesium does not burn in oxygen', 'Magnesium forms a black oxide that hides the flame'], ans: 0, exp: 'Mg burns with a bright white (dazzling) flame in O₂, but it has NO characteristic flame colour in a flame test.' },
  { cat: 'Oxide Colors (3.2.1)', prompt: 'A metal burns in air to form an oxide that is YELLOW when hot and WHITE when cold. What is the oxide?', sub: 'Section 3.2.1 Table.', options: ['Zinc oxide, ZnO(s)', 'Lead(II) oxide, PbO(s) (orange hot / yellow cold)', 'Magnesium oxide, MgO(s) (white)', 'Mercury(II) oxide, HgO(s) (red)'], ans: 0, exp: 'ZnO is yellow when hot, white when cold. (PbO is orange when hot, yellow when cold).' },
  { cat: 'Steam Setup (3.2.2)', prompt: 'In the reaction of a metal (Mg/Al/Zn/Fe) with steam, why must the test tube be INCLINED downwards toward the mouth?', sub: 'Section 3.2.2 Figure 9.', options: ['To prevent condensed water from flowing back to the hot middle of the tube and cracking it', 'To make hydrogen gas sink to the bottom', 'To prevent oxygen from entering the tube', 'To allow the solid metal to melt and flow out'], ans: 0, exp: 'Inclining the tube prevents condensed water from flowing back onto the hot glass and cracking it.' },
  { cat: 'Metal Storage (3.2.2)', prompt: 'How are Group I metals (K, Na) and Phosphorus (P₄) stored in the laboratory to prevent reaction with air/water?', sub: 'Section 3.2.2 Storage.', options: ['Group I metals under paraffin oil; Phosphorus under water', 'Group I metals under water; Phosphorus under paraffin oil', 'Both stored in open beakers', 'Both stored under dilute HCl'], ans: 0, exp: 'Group I metals react violently with water (store under paraffin oil); Group II in sealed containers; Phosphorus under water.' },
  { cat: 'Acid Reaction Trap (3.2.3)', prompt: 'Why do colourless gas bubbles evolve only BRIEFLY when calcium is added to dilute H₂SO₄(aq) or lead to dilute HCl(aq)?', sub: 'Section 3.2.3 Table.', options: ['An insoluble salt layer (CaSO₄ / PbCl₂) coats the metal surface and prevents further reaction', 'Ca and Pb are less reactive than H₂', 'The acid completely evaporates', 'The reaction is endothermic and freezes'], ans: 0, exp: 'Insoluble CaSO₄(s), PbCl₂(s), or PbSO₄(s) coats the metal surface, stopping the acid from contacting the metal.' },
  { cat: 'Rusting Conditions (3.4.1)', prompt: 'In the classic four-test-tube rusting experiment, what is the purpose of (1) boiling water + oil layer, and (2) anhydrous CaCl₂(s)?', sub: 'Section 3.4.1.', options: ['(1) Removes dissolved O₂ and blocks air; (2) Absorbs moisture (no H₂O)', '(1) Removes H₂O; (2) Removes O₂', '(1) Speeds up rusting; (2) Acts as a catalyst', '(1) Neutralizes acid; (2) Supplies Cl⁻ ions'], ans: 0, exp: 'Both O₂ and H₂O are required for rusting. Boiled water + oil removes O₂; anhydrous CaCl₂ keeps the nail dry (no H₂O).' },
  { cat: 'Rust Indicator (3.4.2)', prompt: 'In a warm gel containing rust indicator (K₃Fe(CN)₆ + phenolphthalein), what do BLUE and PINK regions confirm?', sub: 'Section 3.4.2.', options: ['Blue = Fe²⁺ formed (Fe oxidation); Pink = OH⁻ formed (O₂ reduction)', 'Blue = OH⁻ formed; Pink = Fe²⁺ formed', 'Blue = H₂ gas; Pink = Fe³⁺ formed', 'Blue = NaCl; Pink = acidic region'], ans: 0, exp: 'K₃Fe(CN)₆ turns yellow → blue with Fe²⁺; phenolphthalein turns colourless → pink with OH⁻.' },
  { cat: 'Rust Indicator Cases (3.4.2)', prompt: 'An iron nail is wrapped with a strip of ZINC (or Mg) and placed in rust indicator gel. What is observed around the iron nail?', sub: 'Section 3.4.2 Figure 13.', options: ['NO blue region appears (only pink region around Fe, because Zn sacrifices itself instead of Fe)', 'Intense blue colour appears rapidly around the iron nail', 'Neither blue nor pink appears anywhere', 'Reddish-brown rust coats the zinc strip'], ans: 0, exp: 'Zn is more reactive than Fe, so Zn loses electrons (Zn → Zn²⁺ + 2e⁻) and prevents Fe from forming Fe²⁺ (no blue colour!).' },
  { cat: 'Galvanising vs Tin-Plating (3.4.3)', prompt: 'Why is TIN-plating used for food cans instead of ZINC-plating (galvanising), even though zinc protects iron better when scratched?', sub: 'Section 3.4.3 Table.', options: ['Tin ions (Sn²⁺) are non-toxic, whereas zinc ions (Zn²⁺) are toxic (though tin speeds up rusting if scratched)', 'Tin is more reactive than iron', 'Zinc melts in boiling water', 'Tin cannot be electroplated'], ans: 0, exp: 'Zn²⁺ is toxic (cannot be used for food cans); Sn²⁺ is non-toxic, though scratched tin-plate rusts faster because Sn is less reactive than Fe.' },
  { cat: 'Cathodic Protection (3.4.3)', prompt: 'To protect a car body from rusting by cathodic protection, which pole of the car battery is it connected to?', sub: 'Section 3.4.3.', options: ['The negative (−ve) pole, which supplies electrons to prevent Fe from losing electrons', 'The positive (+ve) pole, which pulls electrons away from Fe', 'Both poles simultaneously', 'Neither pole; it uses anhydrous CaCl₂'], ans: 0, exp: 'Negative pole is electron-donating (prevents Fe → Fe²⁺ + 2e⁻). Connecting to the +ve pole accelerates rusting!' }
];

// 2. UI INJECTION & NAVIGATION HOOKS
(function initMode11UI() {
  // Inject Home Hub Card right after Mode 9/10 grid
  const homeSec = document.getElementById('screen-home');
  if (homeSec && !document.getElementById('card-mode11')) {
    const card = document.createElement('div');
    card.id = 'card-mode11';
    card.className = 'glass-card rounded-2xl p-6 border-t-4 border-t-indigo-400 space-y-4';
    card.innerHTML = `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold uppercase bg-indigo-400 text-slate-950">NEW</span>
            <span class="text-xs font-bold uppercase tracking-wider text-indigo-400">Mode 11 • Topic 3 — Metals</span>
          </div>
          <span class="text-2xl">⚙️</span>
        </div>
        <h3 class="text-xl sm:text-2xl font-extrabold text-white">Metals Mastery Lab: Colors, Precipitates, Extraction &amp; Rusting</h3>
        <p class="text-sm text-slate-300 leading-relaxed">
          Memorize hot/cold oxide colors, flame colors, insoluble salt coats, rust indicator colors (blue/pink), extraction buckets, and corrosion traps.
        </p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button onclick="startMode11('matcher')" class="px-4 py-3 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-left transition">
          <div class="text-sm font-extrabold text-indigo-300">🎨 Color &amp; Precipitate Matcher</div>
          <div class="text-xs text-slate-300 mt-0.5">14 oxides, flames &amp; indicators</div>
        </button>
        <button onclick="startMode11('extractor')" class="px-4 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-indigo-400 text-left transition">
          <div class="text-sm font-extrabold text-white">🏭 Extraction Sorter</div>
          <div class="text-xs text-slate-400 mt-0.5">Molten vs Carbon vs Direct Heat</div>
        </button>
        <button onclick="startMode11('quiz')" class="px-4 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-indigo-400 text-left transition">
          <div class="text-sm font-extrabold text-white">🛡️ Metals &amp; Rusting Quiz</div>
          <div class="text-xs text-slate-400 mt-0.5">14 DSE traps &amp; nail indicator</div>
        </button>
      </div>
    `;
    // Insert right after the first hero card
    const firstChild = homeSec.children[0];
    if (firstChild && firstChild.nextSibling) homeSec.insertBefore(card, firstChild.nextSibling);
    else homeSec.appendChild(card);
  }

  // Inject Mode 11 Screen into <main>
  const mainEl = document.querySelector('main');
  if (mainEl && !document.getElementById('screen-mode11')) {
    const sec = document.createElement('section');
    sec.id = 'screen-mode11';
    sec.className = 'hidden space-y-5';
    sec.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3">
        <button onclick="goHome()" class="text-sm text-slate-300 hover:text-white flex items-center gap-1.5 transition">← Back to Modes</button>
        <div class="inline-flex flex-wrap rounded-xl bg-slate-900 p-1 border border-slate-800 text-sm gap-1">
          <button id="m11-tab-matcher" onclick="switchMode11Sub('matcher')" class="px-3.5 py-1.5 rounded-lg font-bold bg-indigo-500 text-white transition">🎨 Color Matcher</button>
          <button id="m11-tab-extractor" onclick="switchMode11Sub('extractor')" class="px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition">🏭 Extraction Sorter</button>
          <button id="m11-tab-quiz" onclick="switchMode11Sub('quiz')" class="px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition">🛡️ Metals &amp; Rust Quiz</button>
        </div>
      </div>

      <!-- SUB-MODE A: COLOR & PRECIPITATE MATCHER -->
      <div id="m11-panel-matcher" class="glass-card rounded-2xl p-6 space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
          <div>
            <h2 class="text-xl font-extrabold text-white">Metals Color, Oxide &amp; Precipitate Matcher</h2>
            <p class="text-sm text-slate-300">Tap a species/test on the left, then its exact HKEAA color on the right.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2.5">
            <label class="inline-flex items-center gap-2 cursor-pointer select-none px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200">
              <input id="m11-exam-toggle" type="checkbox" onchange="toggleM11ExamMode()" class="accent-indigo-400 w-4 h-4 rounded">
              <span>Exam Mode (Hide Swatches)</span>
            </label>
            <button onclick="startM11MatchRound()" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-cyan-300 border border-slate-700 transition">↻ New Round</button>
          </div>
        </div>

        <div class="flex items-center justify-between text-sm text-slate-300">
          <span>Includes hot/cold oxides (ZnO, PbO), flame colors, insoluble layers &amp; rust indicator.</span>
          <span id="m11-match-acc" class="font-mono text-indigo-300">Matched: 0/6</span>
        </div>

        <div id="m11-match-fb" class="hidden rounded-xl px-4 py-3 text-sm font-medium border"></div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div class="space-y-2.5">
            <div class="text-xs font-bold uppercase tracking-wider text-cyan-400 px-1">Species / Test</div>
            <div id="m11-left-col" class="space-y-2.5"></div>
          </div>
          <div class="space-y-2.5">
            <div class="text-xs font-bold uppercase tracking-wider text-indigo-400 px-1">Exact HKEAA Color / Observation</div>
            <div id="m11-right-col" class="space-y-2.5"></div>
          </div>
        </div>

        <div id="m11-match-done" class="hidden rounded-xl p-4 bg-emerald-950/40 border border-emerald-500/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <h4 class="font-bold text-emerald-300 text-base">🎉 Round Cleared!</h4>
            <p id="m11-match-summary" class="text-sm text-slate-300 mt-0.5"></p>
          </div>
          <button onclick="startM11MatchRound()" class="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition">Next 6 Colors →</button>
        </div>
      </div>

      <!-- SUB-MODE B: EXTRACTION SORTER -->
      <div id="m11-panel-extractor" class="hidden glass-card rounded-2xl p-6 sm:p-7 space-y-5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold uppercase px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Section 3.1.2 • Metal Reactivity Series</span>
          <span id="m11-ext-count" class="text-xs font-mono text-slate-300 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">Metal #1</span>
        </div>

        <div class="rounded-2xl bg-slate-950/70 border border-slate-800 p-6 text-center space-y-2">
          <p class="text-xs uppercase tracking-wider text-slate-400 font-semibold">Select the industrial extraction method for:</p>
          <div id="m11-ext-metal" class="text-3xl sm:text-4xl font-extrabold text-white"></div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button type="button" onclick="gradeM11Extract('electrolysis')" class="m11-ext-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-center space-y-1 transition">
            <div class="text-2xl">⚡</div>
            <div class="font-bold text-cyan-300 text-sm">Electrolysis of Molten Ore</div>
            <div class="text-xs text-slate-400">Very reactive (K → Al)</div>
          </button>
          <button type="button" onclick="gradeM11Extract('carbon')" class="m11-ext-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-amber-400 text-center space-y-1 transition">
            <div class="text-2xl">🔥</div>
            <div class="font-bold text-amber-300 text-sm">Carbon Reduction</div>
            <div class="text-xs text-slate-400">Moderately reactive (Zn → Cu)</div>
          </button>
          <button type="button" onclick="gradeM11Extract('heating')" class="m11-ext-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-rose-400 text-center space-y-1 transition">
            <div class="text-2xl">🌡️</div>
            <div class="font-bold text-rose-300 text-sm">Direct Heating</div>
            <div class="text-xs text-slate-400">Unreactive (Hg, Ag)</div>
          </button>
        </div>

        <div id="m11-ext-fb" class="hidden rounded-xl p-5 border space-y-2.5">
          <div class="flex items-center gap-3">
            <span id="m11-ext-icon" class="text-2xl"></span>
            <h4 id="m11-ext-title" class="font-bold text-base"></h4>
          </div>
          <p id="m11-ext-details" class="text-sm sm:text-base text-slate-200"></p>
          <div class="pt-1">
            <button onclick="nextM11Extract()" class="px-6 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-indigo-100 font-bold text-sm transition">Next Metal →</button>
          </div>
        </div>
      </div>

      <!-- SUB-MODE C: METALS & RUSTING QUIZ -->
      <div id="m11-panel-quiz" class="hidden glass-card rounded-2xl p-6 sm:p-7 space-y-5">
        <div class="flex items-center justify-between gap-2">
          <span id="m11-q-cat" class="text-xs font-bold uppercase px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/40"></span>
          <span id="m11-q-count" class="text-xs font-mono text-slate-300 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">Quiz #1</span>
        </div>
        <div class="rounded-2xl bg-slate-950/70 border border-slate-800 p-6 space-y-2">
          <p id="m11-q-prompt" class="text-lg sm:text-xl font-bold text-white leading-snug"></p>
          <p id="m11-q-sub" class="text-sm text-slate-300"></p>
        </div>
        <div id="m11-q-options" class="grid grid-cols-1 gap-3"></div>
        <div id="m11-q-fb" class="hidden rounded-xl p-5 border space-y-3">
          <div class="flex items-center gap-3">
            <span id="m11-q-icon" class="text-2xl"></span>
            <h4 id="m11-q-title" class="font-bold text-base"></h4>
          </div>
          <div id="m11-q-details" class="text-sm sm:text-base text-slate-200"></div>
          <div class="pt-1">
            <button onclick="nextM11Quiz()" class="px-6 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-indigo-100 font-bold text-sm transition">Next Question →</button>
          </div>
        </div>
      </div>
    `;
    mainEl.appendChild(sec);
  }

  // Hook into showScreen & updateHUD
  const _prevShowScreen = window.showScreen;
  window.showScreen = function (id) {
    const m11 = document.getElementById('screen-mode11');
    if (m11) m11.classList.add('hidden');
    if (id === 'screen-mode11') {
      ['screen-home', 'screen-game', 'screen-mode4', 'screen-mode5', 'screen-mode6', 'screen-mode7', 'screen-mode8', 'screen-mode9', 'screen-mode10', 'screen-summary'].forEach(s => {
        const el = document.getElementById(s);
        if (el) el.classList.add('hidden');
      });
      if (m11) m11.classList.remove('hidden');
    } else if (typeof _prevShowScreen === 'function') {
      _prevShowScreen(id);
    }
  };

  const _prevUpdateHUD = window.updateHUD;
  window.updateHUD = function () {
    if (typeof _prevUpdateHUD === 'function') _prevUpdateHUD();
    const modeBadge = document.getElementById('hud-mode');
    if (state.mode === 11 && modeBadge) {
      modeBadge.textContent = 'Mode 11: Metals Lab';
      modeBadge.classList.remove('hidden');
    }
  };
})();

// 3. MODE 11 ENGINE
const m11State = {
  sub: 'matcher', examMode: false,
  roundItems: [], rightOrder: [], selLeft: null, selRight: null, matched: new Set(), attempts: 0, wrong: 0,
  extDeck: [], extCount: 0, extCurrent: null, extAnswered: false,
  qDeck: [], qCount: 0, qCurrent: null, qAnswered: false
};

function startMode11(sub = 'matcher') {
  state.mode = 11;
  updateHUD();
  showScreen('screen-mode11');
  switchMode11Sub(sub);
}

function switchMode11Sub(sub) {
  m11State.sub = sub;
  const tabs = { matcher: 'm11-tab-matcher', extractor: 'm11-tab-extractor', quiz: 'm11-tab-quiz' };
  const panels = { matcher: 'm11-panel-matcher', extractor: 'm11-panel-extractor', quiz: 'm11-panel-quiz' };
  Object.keys(tabs).forEach(k => {
    document.getElementById(tabs[k]).className = k === sub ? 'px-3.5 py-1.5 rounded-lg font-bold bg-indigo-500 text-white transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
    document.getElementById(panels[k]).classList.toggle('hidden', k !== sub);
  });
  if (sub === 'matcher' && m11State.roundItems.length === 0) startM11MatchRound();
  if (sub === 'extractor' && !m11State.extCurrent) nextM11Extract();
  if (sub === 'quiz' && !m11State.qCurrent) nextM11Quiz();
}

// --- Sub-Mode A: Color & Precipitate Matcher ---
function toggleM11ExamMode() {
  m11State.examMode = document.getElementById('m11-exam-toggle').checked;
  renderM11MatchCards();
}

function startM11MatchRound() {
  const picked = shuffle(METALS_COLORS).slice(0, 6);
  m11State.roundItems = picked;
  m11State.rightOrder = shuffle(picked.map((x, i) => ({ key: `m11r-${i}`, color: x.color, swatch: x.swatch })));
  m11State.selLeft = null; m11State.selRight = null; m11State.matched = new Set();
  m11State.attempts = 0; m11State.wrong = 0;
  document.getElementById('m11-match-fb').classList.add('hidden');
  document.getElementById('m11-match-done').classList.add('hidden');
  renderM11MatchCards();
}

function renderM11MatchCards() {
  document.getElementById('m11-match-acc').textContent = `Matched: ${m11State.matched.size}/${m11State.roundItems.length}`;
  document.getElementById('m11-left-col').innerHTML = m11State.roundItems.map(x => {
    const isM = m11State.matched.has(x.id), isS = m11State.selLeft === x.id;
    const cls = 'w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition ' +
      (isM ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300 opacity-65' : isS ? 'bg-cyan-500/20 border-cyan-400 text-white ring-2 ring-cyan-400/30' : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700 text-slate-100');
    return `<button type="button" ${isM ? 'disabled' : ''} onclick="clickM11Left('${x.id}')" class="${cls}"><div><div class="font-mono font-bold text-base">${x.item}</div><div class="text-xs text-slate-400">${x.sub}</div></div></button>`;
  }).join('');

  document.getElementById('m11-right-col').innerHTML = m11State.rightOrder.map(c => {
    const isM = m11State.matched.has(c.matchedWith), isS = m11State.selRight === c.key;
    const cls = 'w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition ' +
      (isM ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300 opacity-65' : isS ? 'bg-indigo-500/20 border-indigo-400 text-white ring-2 ring-indigo-400/30' : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700 text-slate-100');
    const sw = m11State.examMode
      ? `<span class="w-4 h-4 rounded-full border border-dashed border-slate-600 inline-block shrink-0"></span>`
      : `<span class="w-4 h-4 rounded-full border border-slate-400 inline-block shrink-0" style="background:${c.swatch}"></span>`;
    return `<button type="button" ${isM ? 'disabled' : ''} onclick="clickM11Right('${c.key}')" class="${cls}"><span class="font-mono font-semibold text-sm">${c.color}</span>${isM ? '<span class="text-emerald-400 text-sm">✓</span>' : sw}</button>`;
  }).join('');
}

function clickM11Left(id) { if (!m11State.matched.has(id)) { m11State.selLeft = (m11State.selLeft === id) ? null : id; checkM11Pair(); } }
function clickM11Right(key) { const c = m11State.rightOrder.find(x => x.key === key); if (c && !m11State.matched.has(c.matchedWith)) { m11State.selRight = (m11State.selRight === key) ? null : key; checkM11Pair(); } }

function checkM11Pair() {
  if (!m11State.selLeft || !m11State.selRight) { renderM11MatchCards(); return; }
  const left = m11State.roundItems.find(x => x.id === m11State.selLeft);
  const right = m11State.rightOrder.find(x => x.key === m11State.selRight);
  const fb = document.getElementById('m11-match-fb');
  m11State.attempts++;
  if (left.color === right.color) {
    m11State.matched.add(left.id); right.matchedWith = left.id;
    state.score += m11State.examMode ? 12 : 8; state.streak++;
    fb.className = 'rounded-xl px-4 py-2.5 text-sm font-medium border border-emerald-500/40 bg-emerald-950/35 text-emerald-300';
    fb.textContent = `✅ Correct! ${left.item} → ${left.color}.`;
  } else {
    m11State.wrong++; state.streak = 0;
    fb.className = 'rounded-xl px-4 py-2.5 text-sm font-medium border border-rose-500/40 bg-rose-950/35 text-rose-300 shake-err';
    fb.textContent = `❌ Not "${right.color}" — ${left.item} is ${left.color}!`;
  }
  fb.classList.remove('hidden'); m11State.selLeft = null; m11State.selRight = null;
  updateHUD(); renderM11MatchCards();
  if (m11State.matched.size === m11State.roundItems.length) {
    const acc = Math.round(((m11State.attempts - m11State.wrong) / Math.max(1, m11State.attempts)) * 100);
    document.getElementById('m11-match-summary').textContent = `Accuracy: ${acc}% (${m11State.roundItems.length} pairs matched).`;
    document.getElementById('m11-match-done').classList.remove('hidden');
  }
}

// --- Sub-Mode B: Extraction Sorter ---
function nextM11Extract() {
  if (m11State.extDeck.length === 0) m11State.extDeck = shuffle(EXTRACTION_METALS);
  m11State.extCurrent = m11State.extDeck.pop();
  m11State.extCount++; m11State.extAnswered = false;
  document.getElementById('m11-ext-count').textContent = `Metal #${m11State.extCount}`;
  document.getElementById('m11-ext-metal').textContent = m11State.extCurrent.metal;
  document.getElementById('m11-ext-fb').classList.add('hidden');
  document.querySelectorAll('.m11-ext-btn').forEach(b => { b.disabled = false; b.classList.remove('opacity-50'); });
}

function gradeM11Extract(choice) {
  if (m11State.extAnswered) return;
  m11State.extAnswered = true;
  document.querySelectorAll('.m11-ext-btn').forEach(b => { b.disabled = true; b.classList.add('opacity-50'); });
  const cur = m11State.extCurrent, isCorrect = (choice === cur.method);
  const fb = document.getElementById('m11-ext-fb');
  if (isCorrect) {
    state.score += 10; state.streak++;
    fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-2.5';
    document.getElementById('m11-ext-icon').textContent = '✅';
    document.getElementById('m11-ext-title').textContent = 'Spot On! (+10 pts)';
    document.getElementById('m11-ext-title').className = 'font-bold text-base text-emerald-300';
  } else {
    state.streak = 0;
    fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-2.5';
    document.getElementById('m11-ext-icon').textContent = '❌';
    document.getElementById('m11-ext-title').textContent = 'Wrong Extraction Group';
    document.getElementById('m11-ext-title').className = 'font-bold text-base text-rose-300';
  }
  document.getElementById('m11-ext-details').textContent = cur.note;
  updateHUD(); fb.classList.remove('hidden');
}

// --- Sub-Mode C: Metals & Rusting Quiz ---
function nextM11Quiz() {
  if (m11State.qDeck.length === 0) m11State.qDeck = shuffle(MODE11_QUIZ);
  const q = m11State.qDeck.pop();
  m11State.qCurrent = q; m11State.qCount++; m11State.qAnswered = false;
  document.getElementById('m11-q-cat').textContent = q.cat;
  document.getElementById('m11-q-count').textContent = `Quiz #${m11State.qCount}`;
  document.getElementById('m11-q-prompt').textContent = q.prompt;
  document.getElementById('m11-q-sub').textContent = q.sub;
  document.getElementById('m11-q-fb').classList.add('hidden');

  const indexed = shuffle(q.options.map((text, i) => ({ text, isAns: i === q.ans })));
  const wrap = document.getElementById('m11-q-options');
  wrap.innerHTML = '';
  indexed.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'm11-q-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-left text-sm text-slate-100 transition';
    btn.textContent = opt.text;
    btn.onclick = () => gradeM11Quiz(btn, opt.isAns, indexed, q);
    wrap.appendChild(btn);
  });
}

function gradeM11Quiz(clickedBtn, isCorrect, indexed, q) {
  if (m11State.qAnswered) return;
  m11State.qAnswered = true;
  document.querySelectorAll('.m11-q-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (indexed[i].isAns) btn.classList.add('border-emerald-400', 'bg-emerald-950/50', 'text-emerald-300');
  });
  const fb = document.getElementById('m11-q-fb');
  if (isCorrect) {
    state.score += 15; state.streak++;
    fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-3';
    document.getElementById('m11-q-icon').textContent = '✅';
    document.getElementById('m11-q-title').textContent = 'Exact HKEAA Answer! (+15 pts)';
    document.getElementById('m11-q-title').className = 'font-bold text-base text-emerald-300';
  } else {
    clickedBtn.classList.add('border-rose-400', 'bg-rose-950/50', 'text-rose-300');
    state.streak = 0;
    if (!state.weaknessQueue.some(item => item.q.prompt === q.prompt)) state.weaknessQueue.push({ q, mode: 11, countdown: 2 });
    fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-3';
    document.getElementById('m11-q-icon').textContent = '❌';
    document.getElementById('m11-q-title').textContent = 'Review Topic 3 Concept';
    document.getElementById('m11-q-title').className = 'font-bold text-base text-rose-300';
  }
  document.getElementById('m11-q-details').textContent = q.exp;
  updateHUD(); fb.classList.remove('hidden');
}
