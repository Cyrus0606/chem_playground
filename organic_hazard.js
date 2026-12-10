// =========================================================================
// organic_hazard.js — Mode 9 (Organic Synthesis + Flashcards) & Mode 10
// Interactive flip-card deck + list view + silent role access control
// =========================================================================

// 1. Patch app.js Reference Tables (30.5 & 30.6), Mode 2 Half-Equations, and Mode 3 Traps
(function patchRedoxAdditions() {
  if (typeof REF_TABLE_305 !== 'undefined') {
    REF_TABLE_305.push(
      { agent: 'Iodine (aq)', conv: 'I₂(aq) [brown] → I⁻(aq) [colourless]', eq: 'I₂(aq) + 2e⁻ → 2I⁻(aq)' },
      { agent: 'Hydrogen peroxide (as oxidant)', conv: 'H₂O₂(aq) [colourless] → H₂O(l) [colourless] (O: -1 → -2)', eq: 'H₂O₂(aq) + 2H⁺(aq) + 2e⁻ → 2H₂O(l)' },
      { agent: 'Conc. H₂SO₄(l) (ionic form)', conv: 'SO₄²⁻(aq)/4H⁺(aq) [colourless] → SO₂(g) [colourless]', eq: '4H⁺(aq) + SO₄²⁻(aq) + 2e⁻ → SO₂(g) + 2H₂O(l)' },
      { agent: '⚠️ Brown Bottle Storage Rule', conv: 'Conc. HNO₃, KMnO₄, H₂O₂ & AgNO₃', eq: 'Stored in brown bottles to prevent decomposition under sunlight' }
    );
  }

  if (typeof REF_TABLE_306 !== 'undefined') {
    REF_TABLE_306.push(
      { agent: 'Chlorides', conv: 'Cl⁻(aq) [colourless] → Cl₂(g) [greenish yellow]', eq: '2Cl⁻(aq) → Cl₂(g) + 2e⁻' },
      { agent: 'Bromides', conv: 'Br⁻(aq) [colourless] → Br₂(aq) [brown]', eq: '2Br⁻(aq) → Br₂(aq) + 2e⁻' },
      { agent: 'Oxalate ion', conv: 'C₂O₄²⁻(aq) [colourless] → CO₂(g) [colourless]', eq: 'C₂O₄²⁻(aq) → 2CO₂(g) + 2e⁻' },
      { agent: 'Hydrogen peroxide (as reductant)', conv: 'H₂O₂(aq) [colourless] → O₂(g) [colourless gas bubbles] (O: -1 → 0)', eq: 'H₂O₂(aq) → O₂(g) + 2H⁺(aq) + 2e⁻' },
      { agent: '⚠️ H₂O₂ Dual-Role Misconception', conv: 'Not always an O.A.! Acts as O.A. vs Fe²⁺ (-1→-2); R.A. vs Cl₂/MnO₄⁻ (-1→0)', eq: 'Depends on relative strength of partner' }
    );
  }

  if (typeof MODE2_QUESTIONS !== 'undefined') {
    MODE2_QUESTIONS.push(
      { id: 'm2-19', title: 'Oxalate Ion (R.A. — 6.1.4)', prompt: 'Write the oxidation half-equation for C₂O₄²⁻(aq) → CO₂(g).', model: 'C₂O₄²⁻(aq) → 2CO₂(g) + 2e⁻', lhs: ['c2o42-'], rhs: ['2co2', '2e-'], note: 'O.N. of C increases from +3 to +4 (loses 2e⁻ total).' },
      { id: 'm2-20', title: 'Aqueous Iodine (O.A. — 6.1.3)', prompt: 'Write the reduction half-equation for I₂(aq) → I⁻(aq).', model: 'I₂(aq) + 2e⁻ → 2I⁻(aq)', lhs: ['i2', '2e-'], rhs: ['2i-'], note: 'Color changes from brown to colourless.' },
      { id: 'm2-21', title: 'Chloride Ion (R.A. — 6.1.4)', prompt: 'Write the oxidation half-equation for Cl⁻(aq) → Cl₂(g).', model: '2Cl⁻(aq) → Cl₂(g) + 2e⁻', lhs: ['2cl-'], rhs: ['cl2', '2e-'], note: 'Color changes from colourless to greenish yellow.' },
      { id: 'm2-22', title: 'Bromide Ion (R.A. — 6.1.4)', prompt: 'Write the oxidation half-equation for Br⁻(aq) → Br₂(aq).', model: '2Br⁻(aq) → Br₂(aq) + 2e⁻', lhs: ['2br-'], rhs: ['br2', '2e-'], note: 'Color changes from colourless to brown.' },
      { id: 'm2-23', title: 'Conc. Sulphuric Acid Ionic Form (6.1.3)', prompt: 'Write the ionic reduction half-equation for 4H⁺(aq) + SO₄²⁻(aq) → SO₂(g).', model: '4H⁺(aq) + SO₄²⁻(aq) + 2e⁻ → SO₂(g) + 2H₂O(l)', lhs: ['4h+', 'so42-', '2e-'], rhs: ['so2', '2h2o'], note: 'Equivalent ionic form to H₂SO₄(l) + 2H⁺(aq) + 2e⁻ → SO₂(g) + 2H₂O(l).' }
    );
  }

  if (typeof MODE3_QUESTIONS !== 'undefined') {
    MODE3_QUESTIONS.push(
      { id: 'm3-19', category: 'Lab Storage (6.1.3 Tip)', prompt: 'Which FOUR chemicals must be stored in brown reagent bottles to prevent decomposition under sunlight?', type: 'mcq', options: ['Conc. HNO₃, KMnO₄, H₂O₂, and AgNO₃', 'Dilute H₂SO₄, NaOH, K₂Cr₂O₇, and NaCl', 'Conc. H₂SO₄, Conc. HCl, FeSO₄, and KI', 'Conc. HNO₃, K₂Cr₂O₇, Na₂SO₃, and CuSO₄'], answer: 'Conc. HNO₃, KMnO₄, H₂O₂, and AgNO₃', explanation: 'Conc. HNO₃, KMnO₄, H₂O₂, and AgNO₃ all decompose under sunlight and require brown bottles.' },
      { id: 'm3-20', category: 'H₂O₂ Dual Role (6.1.4)', prompt: 'When H₂O₂(aq) reacts with acidified Fe²⁺(aq), what is the role of H₂O₂(aq) and the O.N. change of oxygen?', type: 'mcq', options: ['Oxidizing agent; O changes from -1 to -2 (in H₂O)', 'Reducing agent; O changes from -1 to 0 (in O₂)', 'Oxidizing agent; O changes from -2 to -1', 'Reducing agent; O changes from 0 to -1'], answer: 'Oxidizing agent; O changes from -1 to -2 (in H₂O)', explanation: 'Against a stronger reducing agent like Fe²⁺(aq), H₂O₂ acts as an oxidizing agent: H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O (-1 → -2).' },
      { id: 'm3-21', category: 'H₂O₂ Dual Role (6.1.4)', prompt: 'When H₂O₂(aq) reacts with Cl₂(aq) or acidified MnO₄⁻(aq), what is observed and what role does H₂O₂ play?', type: 'mcq', options: ['Colourless gas bubbles (O₂) evolve; H₂O₂ acts as a reducing agent (O: -1 → 0)', 'Brown gas evolves; H₂O₂ acts as an oxidizing agent', 'No reaction occurs because H₂O₂ is always an oxidizing agent', 'White precipitate forms; H₂O₂ acts as an acid'], answer: 'Colourless gas bubbles (O₂) evolve; H₂O₂ acts as a reducing agent (O: -1 → 0)', explanation: 'Against stronger oxidizing agents (Cl₂, MnO₄⁻), H₂O₂ is oxidized: H₂O₂ → O₂(g) + 2H⁺ + 2e⁻ (colourless gas bubbles evolved).' },
      { id: 'm3-22', category: 'Reducing Agents (6.1.4)', prompt: 'In a redox titration between acidified MnO₄⁻(aq) and oxalate ions, C₂O₄²⁻(aq), what is C₂O₄²⁻(aq) oxidized to?', type: 'mcq', options: ['CO₂(g) (O.N. of C: +3 → +4)', 'CO(g) (O.N. of C: +3 → +2)', 'C(s) (O.N. of C: +3 → 0)', 'CH₄(g) (O.N. of C: +3 → -4)'], answer: 'CO₂(g) (O.N. of C: +3 → +4)', explanation: 'C₂O₄²⁻(aq) → 2CO₂(g) + 2e⁻.' }
    );
  }
})();

// 2. Readable Question & Flashcard Stylesheet (Works cleanly in Light & Dark Mode)
(function injectReadableQuestionStyles() {
  if (document.getElementById('m9-readable-css')) return;
  const st = document.createElement('style');
  st.id = 'm9-readable-css';
  st.textContent = `
    .m9-stem {
      font-size: 1.06rem;
      line-height: 1.65;
      font-weight: 600;
      letter-spacing: -0.005em;
    }
    .m9-stmt-list {
      margin-top: 0.85rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .m9-stmt-row {
      display: flex;
      align-items: flex-start;
      gap: 0.7rem;
      padding: 0.55rem 0.85rem;
      border-radius: 12px;
      background: rgba(148, 163, 184, 0.08);
      border: 1px solid rgba(148, 163, 184, 0.22);
      font-size: 0.95rem;
      line-height: 1.55;
      font-weight: 400;
    }
    .m9-stmt-num {
      flex-shrink: 0;
      min-width: 1.75rem;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.82rem;
      font-weight: 500;
      color: #059669;
      padding-top: 0.1rem;
    }
    html.pg-dark .m9-stmt-num { color: #34d399; }

    .m9-pathway-box {
      margin-top: 0.85rem;
      padding: 0.75rem 1rem;
      border-radius: 12px;
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.28);
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.92rem;
      line-height: 1.6;
      overflow-x: auto;
      font-weight: 500;
    }

    .m9-opt-btn {
      display: flex !important;
      align-items: flex-start;
      gap: 0.85rem;
      padding: 0.95rem 1.1rem !important;
      line-height: 1.55 !important;
    }
    .m9-opt-letter {
      flex-shrink: 0;
      width: 1.75rem;
      height: 1.75rem;
      border-radius: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.8rem;
      font-weight: 500;
      background: rgba(148, 163, 184, 0.16);
      color: #475569;
      margin-top: 0.05rem;
    }
    html.pg-dark .m9-opt-letter {
      background: rgba(148, 163, 184, 0.16);
      color: #cbd5e1;
    }
    .m9-opt-body {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    /* Interactive Flashcard Styling */
    .m9-flashcard {
      border-radius: 20px;
      padding: 1.5rem 1.75rem;
      border: 2px solid #cbd5e1;
      background: #ffffff;
      cursor: pointer;
      user-select: none;
      transition: transform 0.15s ease, border-color 0.2s ease, box-shadow 0.15s ease;
    }
    .m9-flashcard:hover {
      border-color: #10b981;
      transform: translateY(-2px);
    }
    html.pg-dark .m9-flashcard {
      border-color: #334155;
      background: #0f172a;
    }
    html.pg-dark .m9-flashcard:hover {
      border-color: #34d399;
    }
    .m9-flashcard-back {
      border-color: #10b981 !important;
      background: #f0fdf4 !important;
    }
    html.pg-dark .m9-flashcard-back {
      border-color: #10b981 !important;
      background: rgba(6, 78, 59, 0.28) !important;
    }

    /* Compact List Cards */
    .m9-ex-card {
      border-radius: 16px;
      padding: 1.25rem;
      border: 1px solid rgba(148, 163, 184, 0.26);
      background: rgba(255, 255, 255, 0.7);
    }
    html.pg-dark .m9-ex-card {
      border-color: rgba(51, 65, 85, 0.9);
      background: rgba(15, 23, 42, 0.72);
    }
    .m9-ex-opt-row {
      display: flex;
      align-items: flex-start;
      gap: 0.65rem;
      padding: 0.55rem 0.8rem;
      border-radius: 10px;
      border: 1px solid rgba(148, 163, 184, 0.22);
      font-size: 0.92rem;
      line-height: 1.5;
    }
    .m9-ex-opt-correct {
      border-color: #10b981 !important;
      background: rgba(16, 185, 129, 0.12) !important;
      color: #047857;
    }
    html.pg-dark .m9-ex-opt-correct {
      color: #6ee7b7;
    }
  `;
  document.head.appendChild(st);
})();

// 3. Hook into app.js showScreen() and updateHUD()
(function extendCoreNavigation() {
  const _origShowScreen = window.showScreen;
  window.showScreen = function (id) {
    ['screen-mode9', 'screen-mode10'].forEach(s => {
      const el = document.getElementById(s);
      if (el) el.classList.add('hidden');
    });
    if (id === 'screen-mode9' || id === 'screen-mode10') {
      ['screen-home', 'screen-game', 'screen-mode4', 'screen-mode5', 'screen-mode6', 'screen-mode7', 'screen-mode8', 'screen-summary'].forEach(s => {
        const el = document.getElementById(s);
        if (el) el.classList.add('hidden');
      });
      document.getElementById(id).classList.remove('hidden');
    } else if (typeof _origShowScreen === 'function') {
      _origShowScreen(id);
    }
  };

  const _origUpdateHUD = window.updateHUD;
  window.updateHUD = function () {
    if (typeof _origUpdateHUD === 'function') _origUpdateHUD();
    const modeBadge = document.getElementById('hud-mode');
    if (state.mode === 9) {
      modeBadge.textContent = 'Mode 9: Organic Lab';
      modeBadge.classList.remove('hidden');
    } else if (state.mode === 10) {
      modeBadge.textContent = 'Mode 10: Hazard Safety';
      modeBadge.classList.remove('hidden');
    }
  };
})();

// =========================================================================
// 4. MODE 9 DATA: 14 STANDARD + 30 EXTENDED SET 1 + 25 EXTENDED SET 2
// =========================================================================

const ORGANIC_REACTIONS = [
  { conv: 'Alkane → haloalkane', reagent: 'X₂, UV light / light or heat', remark: 'X₂: Cl₂, Br₂ (substitution)' },
  { conv: 'Alkene → haloalkane (dihaloalkane)', reagent: 'X₂ (in organic solvent)', remark: 'X₂: Cl₂, Br₂, I₂ (addition)' },
  { conv: 'Alkene → alkane', reagent: 'H₂, Pt / Ni / Pd catalyst', remark: 'Hydrogenation (catalysts: Pt, Ni, or Pd)' },
  { conv: 'Alkene → haloalkane', reagent: 'HX', remark: 'HX: HF, HCl, HBr, HI; Markovnikov\'s rule required' },
  { conv: 'Haloalkane → alcohol', reagent: 'OH⁻(aq), heat', remark: 'Hydrolysis; relative reactivity of haloalkanes not required' },
  { conv: 'Alcohol → haloalkane', reagent: 'HX or PX₃', remark: 'HX: HCl, HBr, HI; PX₃: PCl₃, PBr₃, PI₃' },
  { conv: 'Alcohol → alkene', reagent: 'Al₂O₃, heat  OR  conc. H₂SO₄, heat', remark: 'Dehydration' },
  { conv: '1° Alcohol → aldehyde or carboxylic acid', reagent: 'Cr₂O₇²⁻(aq) / H⁺(aq), heat', remark: 'Distil for aldehyde; heat under reflux for carboxylic acid' },
  { conv: '2° Alcohol → ketone', reagent: 'Cr₂O₇²⁻(aq) / H⁺(aq), heat', remark: 'Oxidation (orange → green)' },
  { conv: 'Ketone or aldehyde → alcohol', reagent: '1. LiAlH₄, dry ether  2. H⁺(aq)', remark: 'Strong reduction' },
  { conv: 'Ketone or aldehyde → alcohol', reagent: 'NaBH₄(aq)', remark: 'Mild aqueous reduction (does not reduce carboxylic acids)' },
  { conv: 'Aldehyde → carboxylic acid', reagent: 'Cr₂O₇²⁻(aq) / H⁺(aq), heat', remark: 'Oxidation (orange → green)' },
  { conv: 'Carboxylic acid + alcohol ⇌ ester + water', reagent: 'conc. H₂SO₄, heat', remark: 'Esterification (reversible)' },
  { conv: 'Carboxylic acid → alcohol', reagent: '1. LiAlH₄, dry ether  2. H⁺(aq)', remark: 'Must use LiAlH₄ (NaBH₄ does not work)' },
  { conv: 'Carboxylic acid → unsubstituted amide', reagent: '1. PCl₃  2. NH₃   OR   NH₃, heat', remark: 'Two syllabus routes to unsubstituted amide' },
  { conv: 'Ester → carboxylate + alcohol (→ carboxylic acid)', reagent: 'OH⁻(aq), heat  (then H⁺(aq))', remark: 'Alkaline hydrolysis (irreversible); acidify to get carboxylic acid' },
  { conv: 'Ester ⇌ carboxylic acid + alcohol', reagent: 'H⁺(aq), heat', remark: 'Acidic hydrolysis (reversible)' },
  { conv: 'N-substituted amide → carboxylate + alkylamine', reagent: 'OH⁻(aq), heat  (or H⁺(aq), heat → carboxylic acid + alkylammonium salt)', remark: 'Alkaline vs acidic hydrolysis' },
  { conv: 'Unsubstituted amide → carboxylate + ammonia', reagent: 'OH⁻(aq), heat  (or H⁺(aq), heat → carboxylic acid + ammonium salt)', remark: 'Alkaline vs acidic hydrolysis' }
];

// TIER 1: Standard (14 questions)
const MODE9_QUESTIONS = [
  { id: 'm9-1', cat: 'Alkane Substitution', prompt: 'What reagent and condition convert an alkane into a haloalkane?', sub: 'Halogenation of alkanes.', options: ['X₂ (Cl₂ or Br₂) with UV light / light or heat', 'X₂ in organic solvent in the dark', 'HX (HCl or HBr) at room temperature', 'PX₃ with dry ether'], ans: 0, exp: 'Alkanes require X₂ (Cl₂ or Br₂) with UV light, light, or heat to undergo free-radical substitution.' },
  { id: 'm9-2', cat: 'Alkene Addition', prompt: 'Which catalyst can be used for the hydrogenation of an alkene to an alkane with H₂?', sub: 'Catalytic hydrogenation.', options: ['Platinum (Pt), nickel (Ni), or palladium (Pd)', 'Concentrated H₂SO₄', 'Aluminium oxide (Al₂O₃)', 'Phosphorus trichloride (PCl₃)'], ans: 0, exp: 'Alkene + H₂ → alkane uses Pt, Ni, or Pd as a catalyst.' },
  { id: 'm9-3', cat: 'Markovnikov\'s Rule', prompt: 'When an unsymmetrical alkene reacts with HX (HF, HCl, HBr, HI), what rule predicts the major product?', sub: 'Addition across C=C.', options: ['Markovnikov\'s rule (H adds to the C=C carbon with more H atoms)', 'Le Chatelier\'s principle', 'Hund\'s rule', 'Relative reactivity of haloalkanes'], ans: 0, exp: 'By Markovnikov\'s rule, the hydrogen atom adds to the C=C carbon already bonded to more hydrogen atoms.' },
  { id: 'm9-4', cat: 'Alcohol Dehydration', prompt: 'Which reagents/conditions dehydrate an alcohol into an alkene?', sub: 'Two standard routes.', options: ['Al₂O₃ with heat, or conc. H₂SO₄ with heat', 'Cr₂O₇²⁻(aq)/H⁺(aq) with heat', 'NaBH₄(aq)', 'OH⁻(aq) with heat'], ans: 0, exp: 'Alcohol → alkene uses Al₂O₃ (heat) or conc. H₂SO₄ (heat).' },
  { id: 'm9-5', cat: 'Alcohol → Haloalkane', prompt: 'Which reagents convert an alcohol into a haloalkane?', sub: 'Substitution of -OH.', options: ['HX (HCl, HBr, HI) or PX₃ (PCl₃, PBr₃, PI₃)', 'X₂ with UV light', 'NaOH(aq) with heat', 'LiAlH₄ in dry ether'], ans: 0, exp: 'Alcohol → haloalkane uses HX (HCl, HBr, HI) or PX₃ (PCl₃, PBr₃, PI₃).' },
  { id: 'm9-6', cat: 'Oxidation of Alcohols', prompt: 'Heating a 2° alcohol with acidified potassium dichromate, Cr₂O₇²⁻(aq)/H⁺(aq), produces which functional group?', sub: 'Alcohol oxidation.', options: ['Ketone', 'Aldehyde', 'Carboxylic acid', 'Ester'], ans: 0, exp: '2° alcohol + Cr₂O₇²⁻(aq)/H⁺(aq) (heat) → ketone. (1° alcohol gives aldehyde or carboxylic acid).' },
  { id: 'm9-7', cat: 'Reduction (LiAlH₄ vs NaBH₄)', prompt: 'Which reducing agent can reduce both a carboxylic acid and a ketone/aldehyde to an alcohol?', sub: 'Key selectivity distinction.', options: ['1. LiAlH₄, dry ether  2. H⁺(aq)', 'NaBH₄(aq)', 'H₂ with Ni catalyst', 'Cr₂O₇²⁻(aq)/H⁺(aq)'], ans: 0, exp: '1. LiAlH₄ in dry ether followed by 2. H⁺(aq) reduces carboxylic acids, aldehydes, and ketones. NaBH₄(aq) only reduces aldehydes and ketones.' },
  { id: 'm9-8', cat: 'Mild Reduction', prompt: 'What is the product when a ketone or aldehyde is treated with NaBH₄(aq)?', sub: 'Carbonyl reduction.', options: ['Alcohol', 'Alkane', 'Carboxylic acid', 'Ester'], ans: 0, exp: 'Ketone or aldehyde + NaBH₄(aq) → alcohol.' },
  { id: 'm9-9', cat: 'Amide Formation', prompt: 'Which two routes convert a carboxylic acid into an unsubstituted amide?', sub: 'Amide synthesis.', options: ['(1) 1. PCl₃, 2. NH₃   or   (2) NH₃, heat', '(1) conc. H₂SO₄, heat   or   (2) Al₂O₃, heat', '(1) NaBH₄(aq)   or   (2) LiAlH₄, dry ether', '(1) OH⁻(aq), heat   or   (2) H⁺(aq), heat'], ans: 0, exp: 'Carboxylic acid → unsubstituted amide can be done via (1) PCl₃ then NH₃, or (2) NH₃ with heat.' },
  { id: 'm9-10', cat: 'Ester Hydrolysis (Alkaline)', prompt: 'Heating an ester with OH⁻(aq) gives which immediate products, and what step is needed to obtain the carboxylic acid?', sub: 'Alkaline hydrolysis.', options: ['Carboxylate + alcohol; then add H⁺(aq) to protonate carboxylate to carboxylic acid', 'Carboxylic acid + alcohol directly (reversible)', 'Aldehyde + alcohol; then heat with Cr₂O₇²⁻/H⁺', 'Carboxylate + ammonia; then add H⁺(aq)'], ans: 0, exp: 'Ester + OH⁻(aq), heat → carboxylate + alcohol. Adding H⁺(aq) converts the carboxylate ion into the carboxylic acid.' },
  { id: 'm9-11', cat: 'Ester Hydrolysis (Acidic)', prompt: 'Heating an ester with H⁺(aq) produces which products?', sub: 'Notice the reversible arrow (⇌).', options: ['Carboxylic acid + alcohol (reversible)', 'Carboxylate + alcohol (irreversible)', 'Alkene + carboxylic acid', 'Unsubstituted amide + alcohol'], ans: 0, exp: 'Ester + H⁺(aq), heat ⇌ carboxylic acid + alcohol.' },
  { id: 'm9-12', cat: 'Amide Hydrolysis (Alkaline)', prompt: 'What are the products when an N-substituted amide is heated with OH⁻(aq)?', sub: 'Amide hydrolysis.', options: ['Carboxylate + alkylamine', 'Carboxylic acid + alkylammonium salt', 'Carboxylate + ammonia', 'Carboxylic acid + ammonium salt'], ans: 0, exp: 'N-substituted amide + OH⁻(aq), heat → carboxylate + alkylamine.' },
  { id: 'm9-13', cat: 'Amide Hydrolysis (Acidic)', prompt: 'What are the products when an unsubstituted amide is heated with H⁺(aq)?', sub: 'Amide hydrolysis.', options: ['Carboxylic acid + ammonium salt', 'Carboxylate + ammonia', 'Carboxylic acid + alkylammonium salt', 'Alcohol + ammonia'], ans: 0, exp: 'Unsubstituted amide + H⁺(aq), heat → carboxylic acid + ammonium salt.' },
  { id: 'm9-14', cat: 'Esterification', prompt: 'What reagent and condition are required to form an ester and water from a carboxylic acid and an alcohol?', sub: 'Condensation reaction.', options: ['conc. H₂SO₄, heat', 'dilute HCl, room temperature', 'NaOH(aq), heat', 'Al₂O₃, heat'], ans: 0, exp: 'Carboxylic acid + alcohol ⇌ ester + water requires conc. H₂SO₄ and heat.' }
];

// TIER 2: Extended Set 1 (30 questions)
const MODE9_EXCLUSIVE_QUESTIONS = [
  { id: 'm9x-1', exclusive: true, cat: 'Alkene Hydrogenation', prompt: 'Which statements concerning the hydrogenation of ethene are correct? (1) It is exothermic. (2) It occurs with a catalyst. (3) Ethane is less energy rich than the starting materials.', sub: 'Practice Question Bank.', options: ['(1), (2) and (3)', '(1) and (2) only', '(1) and (3) only', '(2) and (3) only'], ans: 0, exp: 'Hydrogenation of ethene using a Pt, Ni, or Pd catalyst releases energy (exothermic), so ethane has lower energy content than ethene and H₂.' },
  { id: 'm9x-2', exclusive: true, cat: 'Reaction Types', prompt: 'Ethene is prepared by heating ethanol with excess concentrated sulphuric acid (CH₃CH₂OH → CH₂=CH₂ + H₂O). What type of reaction is this?', sub: 'Practice Question Bank.', options: ['Dehydration', 'Cracking', 'Condensation', 'Addition'], ans: 0, exp: 'A water molecule is eliminated from a single ethanol molecule to form an alkene, which is dehydration.' },
  { id: 'm9x-3', exclusive: true, cat: 'Polyfunctional Compounds', prompt: 'Which statement concerning compound U, CH₃CH₂CH=CHCH₂CH₂OH, is correct?', sub: 'Practice Question Bank.', options: ['U can separately turn Br₂(aq) and acidified KMnO₄(aq) colourless', 'The empirical formula of U is C₃H₆O', 'The systematic name of U is hex-4-en-1-ol', 'U reacts with HCl to give a single organic product'], ans: 0, exp: 'U contains a C=C double bond (decolourises Br₂(aq) and acidified KMnO₄(aq)). Its empirical formula is C₆H₁₂O, its name is hex-3-en-1-ol, and HCl addition gives two structural isomers.' },
  { id: 'm9x-4', exclusive: true, cat: 'Dehydration Isomers', prompt: 'Which compounds can be formed when (CH₃)₂C(OH)CH₂CH₃ is dehydrated? (1) (CH₃)₂C=CHCH₃ (2) (CH₃)₂CHCH=CH₂ (3) CH₂=C(CH₃)CH₂CH₃', sub: 'Practice Question Bank.', options: ['(1) and (3) only', '(1) and (2) only', '(2) and (3) only', '(1), (2) and (3)'], ans: 0, exp: 'Eliminating -OH with an adjacent H atom from either the -CH₂- group or a -CH₃ group yields (CH₃)₂C=CHCH₃ and CH₂=C(CH₃)CH₂CH₃ respectively.' },
  { id: 'm9x-5', exclusive: true, cat: 'Haloalkane Preparation', prompt: '2-Chloro-2-methylpropane is prepared by shaking 2-methylpropan-2-ol with conc. HCl(aq). Which statements are correct? (1) Two liquid layers form after shaking. (2) Crude product is washed with Na₂CO₃(aq). (3) Unreacted alcohol is removed first by simple distillation.', sub: 'Practice Question Bank.', options: ['(1) and (2) only', '(1) and (3) only', '(2) and (3) only', '(1), (2) and (3)'], ans: 0, exp: '(CH₃)₃CCl cannot form hydrogen bonds, so it forms a separate layer and has a lower boiling point than (CH₃)₃COH (thus the haloalkane distils out first, not the alcohol). Na₂CO₃(aq) removes unreacted HCl.' },
  { id: 'm9x-6', exclusive: true, cat: 'Chemical Tests', prompt: 'Which pair(s) of substances can be distinguished using acidified KMnO₄(aq)? (1) pent-1-ene and pent-2-ene (2) cyclohexane and cyclohexene (3) polyethene and poly(chloroethene)', sub: 'Practice Question Bank.', options: ['(2) only', '(1) only', '(1) and (3) only', '(2) and (3) only'], ans: 0, exp: 'Only cyclohexene has a C=C bond while cyclohexane does not. Both pentenes react with acidified KMnO₄(aq), whereas neither addition polymer has C=C bonds.' },
  { id: 'm9x-7', exclusive: true, cat: 'Alcohol Substitution', prompt: 'In the conversion (CH₃)₃COH → (CH₃)₃CCl, which reagents can be used? (1) Cl₂(g) (2) PCl₃(l) (3) Concentrated HCl(aq)', sub: 'Practice Question Bank.', options: ['(2) and (3) only', '(1) only', '(2) only', '(1) and (3) only'], ans: 0, exp: 'Both PCl₃(l) and concentrated HCl(aq) substitute the -OH group with -Cl. Cl₂(g) is for alkane substitution, not alcohol -OH substitution.' },
  { id: 'm9x-8', exclusive: true, cat: 'Reaction Types', prompt: 'Which type of reaction is involved in converting propan-2-ol to propene?', sub: 'Practice Question Bank.', options: ['Dehydration', 'Addition', 'Oxidation', 'Substitution'], ans: 0, exp: 'Converting an alcohol to an alkene removes a water molecule (dehydration).' },
  { id: 'm9x-9', exclusive: true, cat: 'Diagnostic Testing', prompt: 'Compound X (4 carbons) gives negative results with the following tests. What could X be? (1) Treating X with NaHCO₃(aq) (2) Treating X with Br₂ in 1,1,1-trichloroethane (3) Heating X with acidified K₂Cr₂O₇(aq)', sub: 'Practice Question Bank.', options: ['CH₃CO₂CH₂CH₃', 'CH₃CH₂CH=CH₂', 'CH₃CH₂CH₂CH₂OH', 'CH₃CH₂CH₂CO₂H'], ans: 0, exp: 'Negative tests rule out -COOH (NaHCO₃), C=C (Br₂), and 1°/2° alcohols (K₂Cr₂O₇/H⁺), leaving the ester ethyl ethanoate.' },
  { id: 'm9x-10', exclusive: true, cat: 'Empirical Formula & Tests', prompt: 'Compound T has empirical formula CH₂O and effervesces with Na₂CO₃(aq). Which of the following could T be? (1) HCOOCH₃ (2) CH₃CH(OH)COOH (3) CH₃CH₂CH₂COOH', sub: 'Practice Question Bank.', options: ['(2) only', '(1) only', '(1) and (3) only', '(2) and (3) only'], ans: 0, exp: 'Effervescence with Na₂CO₃(aq) requires -COOH (ruling out ester HCOOCH₃). CH₃CH(OH)COOH is C₃H₆O₃ (empirical formula CH₂O), whereas CH₃CH₂CH₂COOH is C₄H₈O₂ (C₂H₄O).' },
  { id: 'm9x-11', exclusive: true, cat: 'Alcohol Oxidation', prompt: 'When ethanol in a driver\'s breath reacts with acidified dichromate ions in a breathalyser, how does the oxidation number of chromium change?', sub: 'Practice Question Bank.', options: ['+6 to +3', '+3 to +6', '+3 to +2', '+2 to +3'], ans: 0, exp: 'Orange Cr₂O₇²⁻ (Cr = +6) is reduced to green Cr³⁺ (Cr = +3).' },
  { id: 'm9x-12', exclusive: true, cat: 'Reflux Apparatus', prompt: 'Ethanol and acidified potassium dichromate solution are heated under reflux to obtain ethanoic acid. Which apparatus must be fitted vertically above the flask?', sub: 'Practice Question Bank.', options: ['Water condenser', 'Stopper', 'Thermometer', 'Fractionating column'], ans: 0, exp: 'A vertical water condenser condenses volatile ethanol and ethanal back into the flask so oxidation completes to ethanoic acid without pressure build-up.' },
  { id: 'm9x-13', exclusive: true, cat: 'Reaction Types', prompt: 'The preparation of ethanoic acid from ethanol using acidified dichromate solution is best classified as what type of reaction?', sub: 'Practice Question Bank.', options: ['A redox reaction', 'An addition reaction', 'A condensation reaction', 'A dehydration reaction'], ans: 0, exp: 'Ethanol is oxidised (carbon O.N. increases) while dichromate ions are reduced, making it a redox reaction.' },
  { id: 'm9x-14', exclusive: true, cat: 'Everyday Chemistry', prompt: 'When a glass of wine is left open overnight, it turns sour. Which reaction is responsible for this change?', sub: 'Practice Question Bank.', options: ['Oxidation', 'Fermentation', 'Dehydration', 'Esterification'], ans: 0, exp: 'Ethanol in wine is oxidised by oxygen in air (with bacteria) to ethanoic acid, causing the sour taste.' },
  { id: 'm9x-15', exclusive: true, cat: 'Polyhydroxy Compounds', prompt: 'Which statement about fructose, HOCH₂CO(CHOH)₃CH₂OH, is correct?', sub: 'Practice Question Bank.', options: ['It turns acidified potassium dichromate solution from orange to green', 'Its empirical formula is C₆H₁₂O₆', 'It is insoluble in water', 'Its molecule has five chiral carbon centres'], ans: 0, exp: 'Fructose contains primary and secondary -OH groups that reduce orange Cr₂O₇²⁻ to green Cr³⁺. Its empirical formula is CH₂O, it is water-soluble, and it has 3 chiral centres.' },
  { id: 'm9x-16', exclusive: true, cat: '3-Step Synthesis', prompt: 'Consider the following organic reaction sequence. What are the major products P, Q, and R? | CH₃CH₂CH=CH₂ →(HBr) P →(NaOH(aq)) Q →(K₂Cr₂O₇/H⁺) R', sub: 'Practice Question Bank.', options: ['P: CH₃CH₂CHBrCH₃ | Q: CH₃CH₂CH(OH)CH₃ | R: CH₃CH₂COCH₃', 'P: CH₃CH₂CH₂CH₂Br | Q: CH₃CH₂CH₂CH₂OH | R: CH₃CH₂CH₂CHO', 'P: CH₃CH₂CH₂CH₂Br | Q: CH₃CH₂CH=CH₂ | R: CH₃CH₂CH(OH)CH₂OH', 'P: CH₃CH₂CHBrCH₃ | Q: CH₃CH₂CH(OH)CH₃ | R: CH₃CH₂CO₂H'], ans: 0, exp: 'Markovnikov addition gives 2-bromobutane (P); alkaline hydrolysis gives butan-2-ol (Q); oxidation of this 2° alcohol gives butanone (R).' },
  { id: 'm9x-17', exclusive: true, cat: 'Alkene vs Alcohol', prompt: 'Which statement concerning but-1-ene and butan-1-ol is INCORRECT?', sub: 'Practice Question Bank.', options: ['Both of them can react with H₂(g) in the presence of platinum', 'Both of them can decolourise acidified KMnO₄(aq)', 'Butan-1-ol can react with PBr₃(l) while but-1-ene cannot', 'But-1-ene can be obtained by heating butan-1-ol with Al₂O₃(s)'], ans: 0, exp: 'H₂(g)/Pt hydrogenates the C=C bond in but-1-ene, but does not react with the -OH group of butan-1-ol.' },
  { id: 'm9x-18', exclusive: true, cat: 'Primary vs Tertiary Alcohol', prompt: 'Evaluate the two statements below: (1st) Both CH₃(CH₂)₃OH and (CH₃)₃COH can react with acidified K₂Cr₂O₇(aq). (2nd) Both CH₃(CH₂)₃OH and (CH₃)₃COH have the same functional group.', sub: 'Practice Question Bank.', options: ['The 1st statement is false, but the 2nd statement is true', 'Both are true and the 2nd correctly explains the 1st', 'Both are true, but the 2nd does not explain the 1st', 'Both statements are false'], ans: 0, exp: 'Both are alcohols (-OH), so the 2nd statement is true. However, (CH₃)₃COH is a tertiary alcohol and cannot be oxidised by acidified K₂Cr₂O₇(aq).' },
  { id: 'm9x-19', exclusive: true, cat: 'Distinguishing Isomers', prompt: 'Which reagent can distinguish between the isomers propanone (CH₃COCH₃) and propanal (CH₃CH₂CHO)?', sub: 'Practice Question Bank.', options: ['Acidified potassium dichromate solution', 'Lithium aluminium hydride', 'Dilute sulphuric acid', 'pH indicator'], ans: 0, exp: 'Aldehydes (propanal) reduce orange acidified K₂Cr₂O₇(aq) to green Cr³⁺(aq), whereas ketones (propanone) resist oxidation.' },
  { id: 'm9x-20', exclusive: true, cat: 'Multi-Step Deduction', prompt: 'Identify Reagent A and product Q in the following reaction series: | Ethanol →(Reagent A) P →(Na₂CO₃(aq)) CO₂(g) + Q', sub: 'Practice Question Bank.', options: ['Reagent A: oxidising agent | Product Q: sodium ethanoate', 'Reagent A: dehydrating agent | Product Q: ethene', 'Reagent A: dehydrating agent | Product Q: ethane', 'Reagent A: oxidising agent | Product Q: ethanoic acid'], ans: 0, exp: 'P must be ethanoic acid (since it evolves CO₂ with Na₂CO₃), formed by an oxidising agent (A). Neutralisation with Na₂CO₃(aq) yields sodium ethanoate (Q).' },
  { id: 'm9x-21', exclusive: true, cat: 'Reaction Classification', prompt: 'Which of the following organic conversions is a substitution reaction?', sub: 'Practice Question Bank.', options: ['CH₃CH₂CH(OH)CH₃ → CH₃CH₂CHBrCH₃', 'CH₃CH₂CH=CH₂ → CH₃CH₂CHBrCH₃', 'CH₃CH₂CH₂CH₂OH → CH₃CH₂CH₂CHO', 'CH₃CH₂CH₂CO₂H → CH₃CH₂CH₂CH₂OH'], ans: 0, exp: 'Replacing -OH with -Br is substitution. The other options are addition, oxidation, and reduction respectively.' },
  { id: 'm9x-22', exclusive: true, cat: 'Esterification Equilibrium', prompt: 'A mixture of 25 cm³ CH₃CH₂CH₂OH, 25 cm³ CH₃COOH, and 1 cm³ conc. H₂SO₄ is heated under reflux. Which statement is correct?', sub: 'Practice Question Bank.', options: ['The reaction cannot go to completion', 'A redox reaction is involved', 'Concentrated H₂SO₄ acts as a reactant', 'One of the products is ethyl propanoate'], ans: 0, exp: 'Esterification is reversible and reaches equilibrium. Conc. H₂SO₄ acts as a catalyst, and the ester formed is propyl ethanoate.' },
  { id: 'm9x-23', exclusive: true, cat: 'Esterification Details', prompt: 'CH₃CH₂CO₂H and CH₃CH₂OH are heated with a small amount of conc. H₂SO₄ and then poured into cold water. Which statement is correct?', sub: 'Practice Question Bank.', options: ['The preparation involved a condensation reaction', 'The compound prepared was ethyl ethanoate', 'Concentrated H₂SO₄ acted as an oxidising agent', 'A white precipitate formed in the cold water'], ans: 0, exp: 'Esterification joins two molecules with elimination of water (condensation). The product is liquid ethyl propanoate (insoluble oily layer, not a white ppt).' },
  { id: 'm9x-24', exclusive: true, cat: 'Reflux Technique', prompt: 'In an esterification where an alkanol, alkanoic acid, conc. H₂SO₄, and pumice stones are heated under reflux, which statement is correct?', sub: 'Practice Question Bank.', options: ['Heating under reflux prevents the loss of volatile reactants and products', 'Concentrated sulphuric acid acts as an oxidising agent', 'Pumice stones are added to speed up the reaction', 'A fractionating column must be used in the reflux set-up'], ans: 0, exp: 'Reflux condenses volatile organic vapours back into the flask. Pumice stones prevent bumping (smooth boiling), and conc. H₂SO₄ is a catalyst.' },
  { id: 'm9x-25', exclusive: true, cat: 'Alcohol Properties', prompt: 'Which statements about propan-1-ol are correct? (1) It can be used as a solvent. (2) It can undergo polymerisation. (3) It undergoes esterification with ethanoic acid in conc. H₂SO₄.', sub: 'Practice Question Bank.', options: ['(1) and (3) only', '(1) and (2) only', '(2) and (3) only', '(1), (2) and (3)'], ans: 0, exp: 'Short-chain alcohols dissolve both polar and non-polar substances and undergo esterification. Propan-1-ol lacks a C=C bond or bifunctional groups, so it cannot polymerise.' },
  { id: 'm9x-26', exclusive: true, cat: 'Reflux Oxidation', prompt: 'When a mixture of ethanol and excess acidified potassium dichromate solution is heated under reflux, which statement is correct?', sub: 'Practice Question Bank.', options: ['Ethanoic acid is formed during the experiment', 'Acidified potassium dichromate acts as a catalyst', 'The reaction mixture gradually turns brown', 'Ethanol is reduced during the experiment'], ans: 0, exp: 'Under reflux, ethanol is oxidised completely to ethanoic acid while orange dichromate ions are reduced to green Cr³⁺(aq).' },
  { id: 'm9x-27', exclusive: true, cat: 'Carboxylic Acid Reactions', prompt: 'Which statements concerning (CH₃)₃CCOOH are correct? (1) Forms a salt with NH₃(aq). (2) Reduced to an alkanol by LiAlH₄. (3) Forms an ester with methanol under suitable conditions.', sub: 'Practice Question Bank.', options: ['(1), (2) and (3)', '(1) and (2) only', '(1) and (3) only', '(2) and (3) only'], ans: 0, exp: 'A carboxylic acid neutralises NH₃(aq) to form an ammonium salt, is reduced by LiAlH₄ to a 1° alcohol, and undergoes esterification with methanol.' },
  { id: 'm9x-28', exclusive: true, cat: 'Amide Alkaline Hydrolysis', prompt: 'Which statements about heating ethanamide (CH₃CONH₂) with NaOH(aq) are correct? (1) Sodium ethanoate is formed. (2) NaOH acts as a catalyst. (3) The reaction reaches equilibrium under reflux.', sub: 'Practice Question Bank.', options: ['(1) only', '(2) only', '(1) and (3) only', '(2) and (3) only'], ans: 0, exp: 'CH₃CONH₂ + NaOH → CH₃COONa + NH₃. NaOH is consumed as a reactant (not a catalyst), and alkaline hydrolysis is irreversible.' },
  { id: 'm9x-29', exclusive: true, cat: 'Routes to Ethanol', prompt: 'Which processes can form ethanol? (1) Heating ethanoic acid with NaBH₄ (2) Heating bromoethane with KOH(aq) (3) Heating ethyl butanoate with NaOH(aq) under reflux', sub: 'Practice Question Bank.', options: ['(2) and (3) only', '(1) and (2) only', '(1) and (3) only', '(1), (2) and (3)'], ans: 0, exp: 'NaBH₄ cannot reduce carboxylic acids. Both alkaline hydrolysis of bromoethane (2) and alkaline hydrolysis of ethyl butanoate (3) yield ethanol.' },
  { id: 'm9x-30', exclusive: true, cat: 'Selective Reduction', prompt: 'When HOOCCH₂COCH₂CHO is treated with excess NaBH₄(aq), what is the major organic product?', sub: 'Practice Question Bank.', options: ['HOOCCH₂CH(OH)CH₂CH₂OH', 'HOOCCH₂COCH₂CH₂OH', 'HOOCCH₂CH(OH)CH₂CHO', 'HOCH₂CH₂CH(OH)CH₂CH₂OH'], ans: 0, exp: 'NaBH₄(aq) reduces both the ketone (-CO-) and aldehyde (-CHO) groups to -OH groups, while leaving the carboxylic acid (-COOH) untouched.' }
];

// TIER 3: Extended Set 2 (25 questions)
const MODE9_ADMIN_ONLY_QUESTIONS = [
  { id: 'm9a-1', adminOnly: true, cat: 'Alkene Isomers & Reactions', prompt: 'Compare compound X, (CH₃)₂C=CH₂, and compound Y, CH₃CH=CHCH₃. Which statement is correct?', sub: 'Practice Question Bank.', options: ['Both X and Y react with H₂(g) in the presence of Ni(s)', 'X and Y are a pair of geometrical isomers', 'X and Y react separately with Br₂ in CH₃CCl₃ to give the same organic product', 'Polymerisation of X and Y gives the same addition polymer'], ans: 0, exp: 'X and Y are chain isomers, both containing a C=C bond, so both undergo catalytic hydrogenation with H₂/Ni. Their bromination and polymerisation products are different.' },
  { id: 'm9a-2', adminOnly: true, cat: 'Side-Chain Substitution & Hydrolysis', prompt: 'Consider the conversion shown below. Which statements are correct? | C₆H₅CH₃ →(Br₂(l), Step 1) C₆H₅CH₂Br →(Step 2) C₆H₅CH₂OH (1) Excess Br₂(l) should be used in Step 1. (2) Light is needed in Step 1. (3) The reagent used in Step 2 can be KOH(aq).', sub: 'Practice Question Bank.', options: ['(2) and (3) only', '(1) and (2) only', '(1) and (3) only', '(1), (2) and (3)'], ans: 0, exp: 'Excess methylbenzene (not Br₂) is needed in Step 1 to avoid further substitution. Light initiates Br₂ homolysis, and KOH(aq) substitutes -Br with -OH.' },
  { id: 'm9a-3', adminOnly: true, cat: 'Polyhydroxy Aldehyde', prompt: 'Which statement concerning 2,3-dihydroxypropanal, HOCH₂CH(OH)CHO, is correct?', sub: 'Practice Question Bank.', options: ['It can react with PCl₃', 'It is insoluble in water', 'It is optically inactive', 'It has a ketone functional group'], ans: 0, exp: 'It contains -OH groups, so it reacts with PCl₃ and dissolves in water. C-2 is a chiral centre (optically active), and -CHO is an aldehyde group.' },
  { id: 'm9a-4', adminOnly: true, cat: 'Two-Step Dibromo Conversion', prompt: 'A dibromoalkane is converted to a diol in Step (I), and then dehydrated to a diene in Step (II). Which combination of reagents achieves this?', sub: 'Practice Question Bank.', options: ['Step (I): aqueous potassium hydroxide | Step (II): concentrated sulphuric acid', 'Step (I): aqueous ammonia | Step (II): dilute sulphuric acid', 'Step (I): aqueous potassium hydroxide | Step (II): dilute sulphuric acid', 'Step (I): aqueous ammonia | Step (II): concentrated sulphuric acid'], ans: 0, exp: 'Aqueous KOH hydrolyses -Br to -OH (Step I), and heating with concentrated H₂SO₄ dehydrates the diol to a diene (Step II).' },
  { id: 'm9a-5', adminOnly: true, cat: 'Haloalkane Interchange', prompt: 'How can a bromoalkane (R-Br) be converted into the corresponding chloroalkane (R-Cl) in two steps via an alcohol intermediate?', sub: 'Practice Question Bank.', options: ['Step 1: NaOH(aq) | Step 2: concentrated HCl(aq)', 'Step 1: concentrated H₂SO₄(l), heat | Step 2: PCl₃(l)', 'Step 1: Al₂O₃(s), heat | Step 2: HCl(g)', 'Step 1: NaOH(aq) | Step 2: Cl₂ in organic solvent'], ans: 0, exp: 'NaOH(aq) substitutes -Br with -OH to form an alcohol, and concentrated HCl(aq) substitutes -OH with -Cl.' },
  { id: 'm9a-6', adminOnly: true, cat: 'Dual Functional Group Test', prompt: 'Compound E rapidly decolourises cold acidified KMnO₄(aq) and produces effervescence with NaHCO₃(aq). Which functional groups must E contain?', sub: 'Practice Question Bank.', options: ['Both a C=C double bond and a -COOH group', 'Only a -COOH group', 'Only a -OH group and an ester group', 'Both an aldehyde group and a ketone group'], ans: 0, exp: 'Rapid decolourisation of cold acidified KMnO₄(aq) indicates a C=C bond, while effervescence with NaHCO₃(aq) confirms a -COOH group.' },
  { id: 'm9a-7', adminOnly: true, cat: 'Carboxylic Acid vs Ester', prompt: 'Compare butanoic acid (P, CH₃CH₂CH₂COOH) and methyl propanoate (Q, CH₃CH₂COOCH₃). Which statement is correct?', sub: 'Practice Question Bank.', options: ['P dissolves in water readily, whereas Q does not', 'P and Q are both acids', 'P is more volatile than Q', 'P and Q both decolourise bromine water rapidly'], ans: 0, exp: 'Butanoic acid forms extensive hydrogen bonds with water (high solubility, lower volatility), whereas the ester Q cannot form intermolecular hydrogen bonds with itself and is much less soluble.' },
  { id: 'm9a-8', adminOnly: true, cat: 'Ketone Formation', prompt: 'Which class of alcohol reacts with acidified potassium dichromate solution to form a ketone?', sub: 'Practice Question Bank.', options: ['Secondary alcohols only', 'Primary alcohols only', 'Tertiary alcohols only', 'Both primary and secondary alcohols'], ans: 0, exp: 'Secondary alcohols are oxidised to ketones. Primary alcohols give aldehydes or carboxylic acids, and tertiary alcohols resist oxidation.' },
  { id: 'm9a-9', adminOnly: true, cat: 'Selective Multi-Step Reduction', prompt: 'A molecule containing both a cyclic ketone (-CH₂CO-) and a -CO₂H group is converted into an alkene-alcohol (-CH=CH- and -CH₂OH) in two steps. Which reagent pair works?', sub: 'Practice Question Bank.', options: ['Step 1: LiAlH₄, dry ether; then H⁺(aq) | Step 2: concentrated H₂SO₄(l), heat', 'Step 1: NaBH₄, ethanol; then H⁺(aq) | Step 2: NaOH(aq), heat', 'Step 1: LiAlH₄, dry ether; then H⁺(aq) | Step 2: NaOH(aq), heat', 'Step 1: NaBH₄, ethanol; then H⁺(aq) | Step 2: concentrated H₂SO₄(l), heat'], ans: 0, exp: 'LiAlH₄ reduces both the ketone and -CO₂H to -OH groups; heating with conc. H₂SO₄ then dehydrates the ring -OH to a C=C bond.' },
  { id: 'm9a-10', adminOnly: true, cat: 'Identifying Secondary Alkanols', prompt: 'Which of the following alkanols forms a ketone on warming with acidified sodium dichromate solution?', sub: 'Practice Question Bank.', options: ['CH₃CH₂CH(OH)CH₃', '(CH₃)₃COH', 'CH₃CH(CH₃)CH₂OH', 'CH₃CH₂CH₂OH'], ans: 0, exp: 'CH₃CH₂CH(OH)CH₃ (butan-2-ol) is a secondary alcohol, which oxidises to butanone. The others are tertiary or primary alcohols.' },
  { id: 'm9a-11', adminOnly: true, cat: 'Intramolecular Esterification', prompt: 'A cyclic compound carrying both a -CHO group and a -CO₂H group is treated sequentially as shown. What functional group is formed in Z? | Reactant →(NaBH₄, H₂O) Y →(conc. H₂SO₄, heat) Z', sub: 'Practice Question Bank.', options: ['An intramolecular ester (-CO₂CH₂-) joining the reduced -CH₂OH and -CO₂H groups', 'A diene formed by reducing both groups', 'An amide formed by condensation', 'An unsubstituted ketone'], ans: 0, exp: 'NaBH₄ selectively reduces -CHO to -CH₂OH while leaving -CO₂H intact. Heating Y with conc. H₂SO₄ causes intramolecular esterification between -CH₂OH and -CO₂H.' },
  { id: 'm9a-12', adminOnly: true, cat: 'Reflux vs Distillation Set-up', prompt: 'Compare a reflux set-up (A) and a distillation set-up (B). Which statement(s) is/are correct? (1) Anti-bumping granules should be placed in the flasks in both set-ups. (2) Cooling water enters the condenser at the top and leaves at the bottom. (3) Reflux set-up A is suitable for preparing ethanal from ethanol and excess acidified K₂Cr₂O₇(aq) under prolonged heating.', sub: 'Practice Question Bank.', options: ['(1) only', '(2) only', '(1) and (3) only', '(2) and (3) only'], ans: 0, exp: 'Anti-bumping granules ensure smooth boiling. Water must enter at the bottom and exit at the top, and preparing ethanal requires distillation (reflux oxidises it further to ethanoic acid).' },
  { id: 'm9a-13', adminOnly: true, cat: 'Propan-2-ol Properties', prompt: 'Which statements concerning CH₃CH(OH)CH₃ are correct? (1) It is neutral to litmus. (2) Its systematic name is propanol. (3) It reacts with ethanoic acid in the presence of conc. H₂SO₄ to form an ester.', sub: 'Practice Question Bank.', options: ['(1) and (3) only', '(1) only', '(2) only', '(2) and (3) only'], ans: 0, exp: 'Alcohols are neutral to litmus and undergo esterification with carboxylic acids. Its exact systematic name is propan-2-ol, not propanol.' },
  { id: 'm9a-14', adminOnly: true, cat: 'Ester Reactant Deduction', prompt: 'An alkanol and an alkanoic acid are heated under reflux with conc. H₂SO₄ and pumice stones to obtain CH₃CH₂COOCH₃. Which reactants were used?', sub: 'Practice Question Bank.', options: ['Methanol and propanoic acid', 'Methanol and ethanoic acid', 'Ethanol and ethanoic acid', 'Ethanol and propanoic acid'], ans: 0, exp: 'The CH₃CH₂CO- acyl part comes from propanoic acid, and the -OCH₃ alkoxy part comes from methanol.' },
  { id: 'm9a-15', adminOnly: true, cat: 'Identifying Apparatus Process', prompt: 'A flask containing ethanol and acidified K₂Cr₂O₇(aq) is heated with a vertical water condenser attached on top (water in at the bottom, out at the top). What process is taking place?', sub: 'Practice Question Bank.', options: ['Reflux', 'Simple distillation', 'Emulsification', 'Fractional distillation'], ans: 0, exp: 'Evaporated liquid condenses vertically and flows back into the pear-shaped flask, which is heating under reflux.' },
  { id: 'm9a-16', adminOnly: true, cat: 'Sunblock Ester Reactivity', prompt: 'An active ingredient in sunblock contains a C=C double bond and an ester (-CO₂R) group, but no -OH group. Which reagents can react with it? (1) NaOH(aq) (2) PCl₃(l) (3) Acidified KMnO₄(aq)', sub: 'Practice Question Bank.', options: ['(1) and (3) only', '(1) only', '(2) only', '(2) and (3) only'], ans: 0, exp: 'The ester undergoes alkaline hydrolysis with NaOH(aq), and the C=C bond is oxidised by acidified KMnO₄(aq). Without an -OH group, it does not react with PCl₃(l).' },
  { id: 'm9a-17', adminOnly: true, cat: 'Diamide to Diester Conversion', prompt: 'Which combination of reagents achieves the conversion shown below? | H₂N-CO-(CH₂)₄-CO-NH₂ → CH₃O-CO-(CH₂)₄-CO-OCH₃', sub: 'Practice Question Bank.', options: ['NaOH(aq), H₂SO₄(aq) and CH₃OH(l)', 'NaOH(aq) and CH₃OH(l) only', 'CH₃OH(l) and CH₃COOH(l)', 'H₂SO₄(aq), NaOH(aq) and CH₃COOH(l)'], ans: 0, exp: 'Step 1: Hydrolyse the diamide with NaOH(aq) then acidify with H₂SO₄(aq) to obtain the dicarboxylic acid. Step 2: Esterify with CH₃OH(l) using conc. H₂SO₄.' },
  { id: 'm9a-18', adminOnly: true, cat: 'Miscibility After Reflux', prompt: 'Which mixtures would NOT separate into two liquid layers after heating under reflux for a period of time? (1) HCOOCH₂CH₃(l) and NaOH(aq) (2) CH₃CH₂CH₂Cl(l) and excess conc. NaOH(aq) (3) CH₃CH₂CHO(l) and excess acidified K₂Cr₂O₇(aq)', sub: 'Practice Question Bank.', options: ['(1), (2) and (3)', '(1) and (2) only', '(1) and (3) only', '(2) and (3) only'], ans: 0, exp: 'All three reactions convert water-insoluble/sparingly soluble organics into fully water-soluble products: (1) HCOO⁻Na⁺ + ethanol, (2) propan-1-ol + NaCl, and (3) propanoic acid.' },
  { id: 'm9a-19', adminOnly: true, cat: 'Cyclic Amide Acidification', prompt: 'A cyclic amide (5-membered lactam ring) is heated with excess NaOH(aq), followed by the addition of excess HCl(aq). What functional groups are present on the final open-chain product?', sub: 'Practice Question Bank.', options: ['A carboxylic acid (-COOH) group and an ammonium chloride (-NH₃⁺Cl⁻) group', 'A sodium carboxylate (-COONa) group and an amine (-NH₂) group', 'A carboxylic acid (-COOH) group and a free amine (-NH₂) group', 'An ester group and an ammonium chloride (-NH₃⁺Cl⁻) group'], ans: 0, exp: 'Alkaline hydrolysis opens the ring to Na⁺⁻OOC(CH₂)₃NH₂. Excess HCl(aq) then protonates -COO⁻ to -COOH and converts basic -NH₂ into -NH₃⁺Cl⁻.' },
  { id: 'm9a-20', adminOnly: true, cat: 'Esterification vs Neutralisation', prompt: 'Evaluate the two statements below: (1st) The reaction of ethanoic acid with ethanol is a neutralisation. (2nd) Water is one of the products in the reaction of ethanoic acid and ethanol.', sub: 'Practice Question Bank.', options: ['The 1st statement is false, but the 2nd statement is true', 'Both are true and the 2nd correctly explains the 1st', 'Both are true, but the 2nd does not explain the 1st', 'Both statements are false'], ans: 0, exp: 'Water is formed, so the 2nd statement is true. However, ethanol is not a base and no salt is formed—this is esterification, not neutralisation.' },
  { id: 'm9a-21', adminOnly: true, cat: 'Cyclic Amide Alkaline Hydrolysis', prompt: 'A 7-membered cyclic amide is heated with excess NaOH(aq). Which statement(s) is/are correct? (1) ⁻OCO(CH₂)₄CH₂NH₂ is formed. (2) Ammonia is formed. (3) It is a condensation reaction.', sub: 'Practice Question Bank.', options: ['(1) only', '(2) only', '(1) and (3) only', '(2) and (3) only'], ans: 0, exp: 'Alkaline hydrolysis cleaves the ring amide bond to form a carboxylate-amine chain. No free NH₃ is released, and the reaction is hydrolysis, not condensation.' },
  { id: 'm9a-22', adminOnly: true, cat: 'Aspirin Reactions', prompt: 'Which statements concerning aspirin are correct? (1) It undergoes esterification with ethanoic acid in the presence of an acid catalyst. (2) It reacts with Na₂CO₃(aq) to give a colourless gas. (3) It can be used to reduce inflammation.', sub: 'Practice Question Bank.', options: ['(2) and (3) only', '(1) only', '(2) only', '(1) and (3) only'], ans: 0, exp: 'Aspirin has -COOH (reacts with Na₂CO₃ to release CO₂) and an ester group, not a free -OH group, so it does not esterify with ethanoic acid.' },
  { id: 'm9a-23', adminOnly: true, cat: 'Aspirin Solubility & Groups', prompt: 'Which statements about aspirin are correct? (1) It has an ester group. (2) It can reduce inflammation. (3) It has a higher solubility in Na₂CO₃(aq) than in pure water.', sub: 'Practice Question Bank.', options: ['(1), (2) and (3)', '(1) and (2) only', '(1) and (3) only', '(2) and (3) only'], ans: 0, exp: 'Aspirin contains both an ester group and a -COOH group; in Na₂CO₃(aq), -COOH forms a water-soluble ionic sodium salt.' },
  { id: 'm9a-24', adminOnly: true, cat: 'Polyester Hydrolysis', prompt: 'Which statements concerning a polyester are correct? (1) Its intermolecular attraction is predominantly hydrogen bonding. (2) Its polymer chains can be broken in dilute HCl(aq). (3) Its polymer chains can be broken in dilute NaOH(aq).', sub: 'Practice Question Bank.', options: ['(2) and (3) only', '(1) and (2) only', '(1) and (3) only', '(1), (2) and (3)'], ans: 0, exp: 'Polyesters lack O-H or N-H bonds (so no hydrogen bonds between chains), but their ester linkages undergo both acidic and alkaline hydrolysis.' },
  { id: 'm9a-25', adminOnly: true, cat: 'Condensation Polymer Monomers', prompt: 'Which of the following compounds CANNOT form condensation polymers? (1) H₂N(CH₂)₅CO₂H (2) CH₃CO₂CH=CH₂ (3) CH₃CH(OH)CO₂H', sub: 'Practice Question Bank.', options: ['(2) only', '(1) only', '(1) and (3) only', '(2) and (3) only'], ans: 0, exp: '(1) forms a polyamide and (3) forms a polyester because both are bifunctional. (2) only has a C=C bond and forms an addition polymer instead.' }
];

// =========================================================================
// 5. MODE 10 DATA: HAZARD WARNING LABELS & SAFETY PRECAUTIONS
// =========================================================================

const HAZARD_LABELS = [
  {
    name: 'Explosive',
    icon: '💥',
    color: 'border-rose-500/50 bg-rose-950/25',
    badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    examples: 'Ammonium nitrate (NH₄NO₃)',
    precautions: [
      'Keep away from heat or naked flame.',
      'Handle with extreme care to avoid shock or friction.'
    ]
  },
  {
    name: 'Oxidizing',
    icon: '🔥⭕',
    color: 'border-amber-500/50 bg-amber-950/25',
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    examples: 'Conc. H₂SO₄, dilute & conc. HNO₃, KMnO₄, K₂Cr₂O₇',
    precautions: [
      'Make sure the container is properly closed.',
      'Keep away from heat and naked fire.',
      'Keep away from metals, combustible materials, and flammable chemicals.'
    ]
  },
  {
    name: 'Flammable',
    icon: '🔥',
    color: 'border-orange-500/50 bg-orange-950/25',
    badge: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
    examples: 'Hydrogen (H₂), carbon monoxide (CO), phosphorus (P₄), methane (CH₄), other organic compounds',
    precautions: [
      'Keep away from heat and naked fire.',
      'For gases: ensure there is no leakage into the laboratory.',
      'For solids/liquids: ensure containers are properly stoppered.',
      'Keep a fire extinguisher on standby.'
    ]
  },
  {
    name: 'Toxic',
    icon: '☠️',
    color: 'border-purple-500/50 bg-purple-950/25',
    badge: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    examples: 'Cl₂, Br₂, NH₃, NO₂, SO₂, CO, methanol (CH₃OH), lead (Pb) & mercury (Hg) compounds',
    precautions: [
      'Perform the experiment in a fume cupboard.',
      'For solids/liquids: make sure the containers are properly stoppered.'
    ]
  },
  {
    name: 'Corrosive',
    icon: '🧪⚠️',
    color: 'border-cyan-500/50 bg-cyan-950/25',
    badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    examples: 'Hydrogen chloride (HCl), concentrated acids (e.g. H₂SO₄, HNO₃), concentrated alkalis (e.g. NaOH, KOH)',
    precautions: [
      'Wear laboratory coat, safety spectacles, and gloves.',
      'Perform the experiment in a fume cupboard.',
      'Avoid contact with eyes and skin; if splashed, wash the affected area with a large amount of running water.'
    ]
  }
];

const MODE10_QUESTIONS = [
  { cat: 'Hazard Identification', prompt: 'Which hazard warning label should be displayed on a bottle of ammonium nitrate (NH₄NO₃)?', sub: 'Lab safety rules.', options: ['Explosive', 'Flammable', 'Corrosive', 'Toxic'], ans: 0, exp: 'NH₄NO₃ is explosive — keep away from heat/naked flame and handle with extreme care to avoid shock or friction.' },
  { cat: 'Hazard Identification', prompt: 'Which TWO hazard warning labels apply to concentrated sulphuric acid (H₂SO₄) and concentrated nitric acid (HNO₃)?', sub: 'Both oxidizing and corrosive properties.', options: ['Oxidizing and corrosive', 'Flammable and explosive', 'Flammable and toxic', 'Explosive and corrosive'], ans: 0, exp: 'Conc. H₂SO₄ and conc. HNO₃ are both oxidizing and corrosive.' },
  { cat: 'Hazard Identification', prompt: 'Which hazard warning label should be displayed on potassium permanganate (KMnO₄) and potassium dichromate (K₂Cr₂O₇)?', sub: 'Common redox reagents.', options: ['Oxidizing', 'Flammable', 'Explosive', 'Corrosive'], ans: 0, exp: 'KMnO₄ and K₂Cr₂O₇ are oxidizing agents — keep away from heat, metals, combustible materials, and flammable chemicals.' },
  { cat: 'Dual Hazard Trap', prompt: 'Carbon monoxide (CO) carries which TWO hazard warning labels?', sub: 'Check both flammable and toxic lists.', options: ['Flammable and toxic', 'Oxidizing and toxic', 'Corrosive and flammable', 'Explosive and corrosive'], ans: 0, exp: 'CO is both flammable (keep away from naked fire, check for leaks) and toxic (use fume cupboard).' },
  { cat: 'Hazard Identification', prompt: 'Methanol (CH₃OH), chlorine (Cl₂), bromine (Br₂), NO₂, SO₂, and Pb/Hg compounds all carry which hazard warning label?', sub: 'Lab safety rules.', options: ['Toxic', 'Explosive', 'Oxidizing', 'Corrosive'], ans: 0, exp: 'All of these are toxic — perform experiments in a fume cupboard and keep liquid/solid containers properly stoppered.' },
  { cat: 'Hazard Identification', prompt: 'Concentrated NaOH(aq), concentrated KOH(aq), and hydrogen chloride (HCl) carry which hazard warning label?', sub: 'Lab safety rules.', options: ['Corrosive', 'Flammable', 'Oxidizing', 'Explosive'], ans: 0, exp: 'HCl, conc. acids, and conc. alkalis (NaOH, KOH) are corrosive.' },
  { cat: 'Safety Precaution', prompt: 'What is the immediate first-aid action if a corrosive chemical (e.g. conc. H₂SO₄ or conc. NaOH) accidentally splashes onto skin or eyes?', sub: 'Emergency response.', options: ['Wash the affected area with a large amount of running water', 'Neutralize it with another acid or alkali', 'Wipe it off with a dry cloth only', 'Keep it away from shock or friction'], ans: 0, exp: 'Never neutralize on skin/eyes — always wash the affected area with a large amount of running water.' },
  { cat: 'Safety Precaution', prompt: 'When handling oxidizing chemicals (e.g. KMnO₄, conc. HNO₃), what substances must they be kept away from?', sub: 'Storage safety.', options: ['Metals, combustible materials, and flammable chemicals (plus heat/naked fire)', 'Water and glass containers', 'Fume cupboards', 'Safety spectacles and gloves'], ans: 0, exp: 'Oxidizing agents must be kept away from heat/naked fire, metals, combustible materials, and flammable chemicals.' },
  { cat: 'Safety Precaution', prompt: 'Which hazard label applies to hydrogen (H₂), phosphorus (P₄), methane (CH₄), and most organic compounds?', sub: 'Lab safety rules.', options: ['Flammable', 'Oxidizing', 'Corrosive', 'Explosive'], ans: 0, exp: 'H₂, CO, P₄, CH₄, and organic compounds are flammable — keep away from heat/naked fire, check for gas leaks, and keep a fire extinguisher on standby.' },
  { cat: 'Safety Precaution', prompt: 'Where should experiments producing toxic gases like Cl₂, Br₂, NH₃, NO₂, or SO₂ be performed?', sub: 'Standard lab safety.', options: ['In a fume cupboard', 'Near a Bunsen burner', 'In an open beaker on the bench', 'Inside a refrigerator'], ans: 0, exp: 'All experiments involving toxic gases must be performed in a fume cupboard.' }
];

// =========================================================================
// 6. MODE 9 ENGINE (INTERACTIVE FLASHCARD DECK + LIST VIEW + SILENT ACCESS)
// =========================================================================

const m9State = {
  deck: [],
  count: 0,
  current: null,
  answered: false,
  poolFilter: 'all',
  activeSub: 'sheet',
  exViewTier: 'all',
  exDisplayMode: 'flashcard', // 'flashcard' | 'list'
  exCardIdx: 0,
  exCardFlipped: false,
  exSearch: '',
  exShowAnswers: true,
  exRevealedSet: new Set()
};

function escapeHTML(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatReadablePrompt(rawPrompt) {
  let text = String(rawPrompt || '');
  let pathwayHtml = '';

  const pipeIdx = text.indexOf(' | ');
  if (pipeIdx !== -1) {
    const beforePipe = text.slice(0, pipeIdx).trim();
    const afterPipe = text.slice(pipeIdx + 3).trim();
    const stmtStart = afterPipe.search(/\s*\(1\)\s+/);
    if (stmtStart !== -1) {
      pathwayHtml = `<div class="m9-pathway-box">${escapeHTML(afterPipe.slice(0, stmtStart).trim())}</div>`;
      text = beforePipe + ' ' + afterPipe.slice(stmtStart).trim();
    } else {
      pathwayHtml = `<div class="m9-pathway-box">${escapeHTML(afterPipe)}</div>`;
      text = beforePipe;
    }
  }

  const evalMatch = text.match(/^(.*?)\s*\(1st\)\s*(.*?)\s*\(2nd\)\s*(.*)$/);
  if (evalMatch) {
    const stem = evalMatch[1].trim();
    const s1 = evalMatch[2].trim();
    const s2 = evalMatch[3].trim();
    return `
      <div class="m9-stem">${escapeHTML(stem)}</div>
      ${pathwayHtml}
      <div class="m9-stmt-list">
        <div class="m9-stmt-row"><span class="m9-stmt-num">1st</span><span>${escapeHTML(s1)}</span></div>
        <div class="m9-stmt-row"><span class="m9-stmt-num">2nd</span><span>${escapeHTML(s2)}</span></div>
      </div>
    `;
  }

  const numMatch = text.match(/^(.*?)\s*\(1\)\s*(.*?)\s*\(2\)\s*(.*?)(?:\s*\(3\)\s*(.*))?$/);
  if (numMatch) {
    const stem = numMatch[1].trim();
    const items = [
      { n: '(1)', body: numMatch[2].trim() },
      { n: '(2)', body: numMatch[3].trim() }
    ];
    if (numMatch[4] && numMatch[4].trim()) {
      items.push({ n: '(3)', body: numMatch[4].trim() });
    }
    return `
      <div class="m9-stem">${escapeHTML(stem)}</div>
      ${pathwayHtml}
      <div class="m9-stmt-list">
        ${items.map(it => `<div class="m9-stmt-row"><span class="m9-stmt-num">${it.n}</span><span>${escapeHTML(it.body)}</span></div>`).join('')}
      </div>
    `;
  }

  return `<div class="m9-stem">${escapeHTML(text)}</div>${pathwayHtml}`;
}

function hasExclusiveAccess() {
  return typeof window.canAccessExclusiveQuestions === 'function' && window.canAccessExclusiveQuestions();
}

function hasAdminAccess() {
  return typeof window.isAdminAccount === 'function' && window.isAdminAccount();
}

function getAllExclusiveForCurrentRole() {
  if (!hasExclusiveAccess()) return [];
  if (hasAdminAccess()) {
    return [...MODE9_EXCLUSIVE_QUESTIONS, ...MODE9_ADMIN_ONLY_QUESTIONS];
  }
  return [...MODE9_EXCLUSIVE_QUESTIONS];
}

function getFilteredExclusiveList() {
  let list = getAllExclusiveForCurrentRole();
  if (hasAdminAccess()) {
    if (m9State.exViewTier === 'vip') list = [...MODE9_EXCLUSIVE_QUESTIONS];
    else if (m9State.exViewTier === 'admin') list = [...MODE9_ADMIN_ONLY_QUESTIONS];
  }
  const qSearch = m9State.exSearch.trim().toLowerCase();
  if (qSearch) {
    list = list.filter(q =>
      q.prompt.toLowerCase().includes(qSearch) ||
      q.cat.toLowerCase().includes(qSearch) ||
      q.exp.toLowerCase().includes(qSearch) ||
      q.options.some(o => o.toLowerCase().includes(qSearch))
    );
  }
  return list;
}

function getAvailableMode9Questions() {
  if (!hasExclusiveAccess()) {
    return MODE9_QUESTIONS;
  }
  if (hasAdminAccess()) {
    if (m9State.poolFilter === 'admin') return MODE9_ADMIN_ONLY_QUESTIONS;
    if (m9State.poolFilter === 'exclusive') return MODE9_EXCLUSIVE_QUESTIONS;
    return [...MODE9_QUESTIONS, ...MODE9_EXCLUSIVE_QUESTIONS, ...MODE9_ADMIN_ONLY_QUESTIONS];
  }
  if (m9State.poolFilter === 'exclusive') {
    return MODE9_EXCLUSIVE_QUESTIONS;
  }
  return [...MODE9_QUESTIONS, ...MODE9_EXCLUSIVE_QUESTIONS];
}

function ensureMode9ExclusiveElements() {
  const mode9Sec = document.getElementById('screen-mode9');
  if (!mode9Sec) return;

  const quizTab = document.getElementById('m9-tab-quiz');
  const tabBar = quizTab?.parentElement;
  if (tabBar && !document.getElementById('m9-tab-exclusive')) {
    const exTab = document.createElement('button');
    exTab.id = 'm9-tab-exclusive';
    exTab.type = 'button';
    exTab.className = 'hidden';
    exTab.textContent = 'Flashcards';
    exTab.onclick = () => switchMode9Sub('exclusive');
    tabBar.appendChild(exTab);
  }

  if (!document.getElementById('m9-panel-exclusive-view')) {
    const panel = document.createElement('div');
    panel.id = 'm9-panel-exclusive-view';
    panel.className = 'hidden glass-card rounded-2xl p-6 sm:p-7 space-y-5';
    mode9Sec.appendChild(panel);
  }
}

window.setMode9PoolFilter = function (filter) {
  if (!hasExclusiveAccess()) return;
  if (filter === 'admin' && !hasAdminAccess()) return;
  m9State.poolFilter = (filter === 'exclusive' || filter === 'admin') ? filter : 'all';
  m9State.deck = [];
  m9State.count = 0;
  m9State.current = null;
  window.updateMode9ExclusiveUI();
  nextMode9Question();
};

window.setExclusiveViewTier = function (tier) {
  if (!hasAdminAccess()) return;
  m9State.exViewTier = (tier === 'vip' || tier === 'admin') ? tier : 'all';
  m9State.exCardIdx = 0;
  m9State.exCardFlipped = false;
  renderExclusiveAllPanel();
};

window.setExclusiveDisplayMode = function (mode) {
  m9State.exDisplayMode = mode === 'list' ? 'list' : 'flashcard';
  m9State.exCardFlipped = false;
  renderExclusiveAllPanel();
};

window.flipExclusiveFlashcard = function () {
  m9State.exCardFlipped = !m9State.exCardFlipped;
  renderExclusiveAllPanel();
};

window.stepExclusiveFlashcard = function (delta) {
  const list = getFilteredExclusiveList();
  if (list.length === 0) return;
  m9State.exCardIdx = (m9State.exCardIdx + delta + list.length) % list.length;
  m9State.exCardFlipped = false;
  renderExclusiveAllPanel();
};

window.jumpExclusiveFlashcard = function (idx) {
  const list = getFilteredExclusiveList();
  if (list.length === 0) return;
  m9State.exCardIdx = Math.max(0, Math.min(list.length - 1, Number(idx) || 0));
  m9State.exCardFlipped = false;
  renderExclusiveAllPanel();
};

window.shuffleExclusiveFlashcards = function () {
  if (hasAdminAccess() && m9State.exViewTier === 'admin') {
    MODE9_ADMIN_ONLY_QUESTIONS.sort(() => Math.random() - 0.5);
  } else if (hasAdminAccess() && m9State.exViewTier === 'vip') {
    MODE9_EXCLUSIVE_QUESTIONS.sort(() => Math.random() - 0.5);
  } else {
    MODE9_EXCLUSIVE_QUESTIONS.sort(() => Math.random() - 0.5);
    MODE9_ADMIN_ONLY_QUESTIONS.sort(() => Math.random() - 0.5);
  }
  m9State.exCardIdx = 0;
  m9State.exCardFlipped = false;
  renderExclusiveAllPanel();
};

window.filterExclusiveViewSearch = function (val) {
  m9State.exSearch = String(val || '');
  m9State.exCardIdx = 0;
  m9State.exCardFlipped = false;
  renderExclusiveAllPanel();
};

window.toggleExclusiveAnswersAll = function () {
  m9State.exShowAnswers = !m9State.exShowAnswers;
  if (!m9State.exShowAnswers) m9State.exRevealedSet.clear();
  renderExclusiveAllPanel();
};

window.toggleSingleExclusiveAns = function (id) {
  if (m9State.exRevealedSet.has(id)) {
    m9State.exRevealedSet.delete(id);
  } else {
    m9State.exRevealedSet.add(id);
  }
  renderExclusiveAllPanel();
};

function renderFlashcardDeckHTML(list, letters) {
  if (list.length === 0) {
    return `<div class="p-8 text-center rounded-2xl border border-slate-800 text-slate-400 text-sm">No cards match "${escapeHTML(m9State.exSearch)}".</div>`;
  }

  if (m9State.exCardIdx >= list.length) m9State.exCardIdx = 0;
  const idx = m9State.exCardIdx;
  const q = list[idx];
  const flipped = m9State.exCardFlipped;

  const frontOptionsHtml = q.options.map((opt, oi) => {
    const parts = opt.split(' | ').map(p => `<div>${escapeHTML(p)}</div>`).join('');
    return `
      <div class="m9-ex-opt-row">
        <span class="m9-opt-letter">${letters[oi] || (oi + 1)}</span>
        <div class="m9-opt-body">${parts}</div>
      </div>
    `;
  }).join('');

  const correctParts = q.options[q.ans].split(' | ').map(p => `<div>${escapeHTML(p)}</div>`).join('');

  return `
    <div class="space-y-4">
      <!-- Progress bar & card jump selector -->
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>Card ${idx + 1} of ${list.length} · ${escapeHTML(q.cat)}</span>
        <div class="flex items-center gap-2">
          <button type="button" onclick="shuffleExclusiveFlashcards()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition">Shuffle</button>
          <select onchange="jumpExclusiveFlashcard(this.value)" class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200">
            ${list.map((item, i) => `<option value="${i}" ${i === idx ? 'selected' : ''}>Card ${i + 1}: ${escapeHTML(item.cat)}</option>`).join('')}
          </select>
        </div>
      </div>

      <!-- Clickable Flashcard -->
      <div onclick="flipExclusiveFlashcard()" class="m9-flashcard ${flipped ? 'm9-flashcard-back' : ''} space-y-4">
        <div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>${flipped ? 'Answer & Explanation' : 'Question'}</span>
          <span class="text-emerald-600 dark:text-emerald-400">${flipped ? 'Click card to see question' : 'Click card to flip'}</span>
        </div>

        ${!flipped ? `
          <div>${formatReadablePrompt(q.prompt)}</div>
          <div class="grid grid-cols-1 gap-2 pt-1">
            ${frontOptionsHtml}
          </div>
        ` : `
          <div class="space-y-3">
            <div class="text-xs text-slate-500 dark:text-slate-400">${escapeHTML(q.prompt)}</div>
            <div class="m9-ex-opt-row m9-ex-opt-correct">
              <span class="m9-opt-letter">${letters[q.ans]}</span>
              <div class="m9-opt-body">${correctParts}</div>
              <span class="text-xs font-mono shrink-0 self-center">✓</span>
            </div>
            <div class="p-3.5 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-emerald-500/25 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              ${escapeHTML(q.exp)}
            </div>
          </div>
        `}
      </div>

      <!-- Prev / Flip / Next Navigation -->
      <div class="grid grid-cols-3 gap-2.5">
        <button type="button" onclick="stepExclusiveFlashcard(-1)" class="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs sm:text-sm border border-slate-700 transition">
          ← Previous
        </button>
        <button type="button" onclick="flipExclusiveFlashcard()" class="py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs sm:text-sm transition">
          ${flipped ? 'Show Question' : 'Flip Card'}
        </button>
        <button type="button" onclick="stepExclusiveFlashcard(1)" class="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs sm:text-sm border border-slate-700 transition">
          Next →
        </button>
      </div>
    </div>
  `;
}

function renderExclusiveAllPanel() {
  ensureMode9ExclusiveElements();
  const panel = document.getElementById('m9-panel-exclusive-view');
  if (!panel) return;

  if (!hasExclusiveAccess()) {
    panel.innerHTML = '';
    return;
  }

  const list = getFilteredExclusiveList();
  const totalCount = getAllExclusiveForCurrentRole().length;
  const letters = ['A', 'B', 'C', 'D'];
  const isFlashcard = m9State.exDisplayMode === 'flashcard';

  const adminTierControls = hasAdminAccess()
    ? `
      <div class="inline-flex flex-wrap rounded-lg bg-slate-900 p-0.5 border border-slate-800 gap-1 text-xs">
        <button type="button" onclick="setExclusiveViewTier('all')" class="px-2.5 py-1 rounded-md transition ${m9State.exViewTier === 'all' ? 'bg-teal-400 text-slate-950' : 'text-slate-400 hover:text-white'}">All (${totalCount})</button>
        <button type="button" onclick="setExclusiveViewTier('vip')" class="px-2.5 py-1 rounded-md transition ${m9State.exViewTier === 'vip' ? 'bg-teal-400 text-slate-950' : 'text-slate-400 hover:text-white'}">Set 1 (${MODE9_EXCLUSIVE_QUESTIONS.length})</button>
        <button type="button" onclick="setExclusiveViewTier('admin')" class="px-2.5 py-1 rounded-md transition ${m9State.exViewTier === 'admin' ? 'bg-teal-400 text-slate-950' : 'text-slate-400 hover:text-white'}">Set 2 (${MODE9_ADMIN_ONLY_QUESTIONS.length})</button>
      </div>
    `
    : '';

  const listCardsHtml = list.length === 0
    ? `<div class="p-8 text-center rounded-2xl border border-slate-800 text-slate-400 text-sm">No questions match "${escapeHTML(m9State.exSearch)}".</div>`
    : list.map((q, idx) => {
        const showAns = m9State.exShowAnswers || m9State.exRevealedSet.has(q.id);
        return `
          <div class="m9-ex-card space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>Q${idx + 1} · ${escapeHTML(q.cat)}</span>
              ${m9State.exShowAnswers ? '' : `
                <button type="button" onclick="toggleSingleExclusiveAns('${q.id}')" class="text-emerald-600 dark:text-emerald-400 hover:underline">
                  ${showAns ? 'Hide Answer' : 'Show Answer'}
                </button>
              `}
            </div>

            <div>${formatReadablePrompt(q.prompt)}</div>

            <div class="grid grid-cols-1 gap-2">
              ${q.options.map((opt, oi) => {
                const isRight = showAns && oi === q.ans;
                const parts = opt.split(' | ').map(p => `<div>${escapeHTML(p)}</div>`).join('');
                return `
                  <div class="m9-ex-opt-row ${isRight ? 'm9-ex-opt-correct' : ''}">
                    <span class="m9-opt-letter">${letters[oi] || (oi + 1)}</span>
                    <div class="m9-opt-body">${parts}</div>
                    ${isRight ? '<span class="text-xs font-mono shrink-0 self-center">✓</span>' : ''}
                  </div>
                `;
              }).join('')}
            </div>

            ${showAns ? `
              <div class="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                <span class="text-emerald-600 dark:text-emerald-400 font-medium">Answer (${letters[q.ans]}): </span>${escapeHTML(q.exp)}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

  panel.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
      <div>
        <h2 class="text-xl sm:text-2xl font-bold text-white">Organic Flashcards &amp; Bank (${list.length})</h2>
        <p class="text-sm text-slate-300 mt-0.5">${isFlashcard ? 'Click any card to flip between the question and answer.' : 'Browse all questions in a single scrollable list.'}</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <div class="inline-flex rounded-xl bg-slate-900 p-0.5 border border-slate-800 gap-1 text-xs">
          <button type="button" onclick="setExclusiveDisplayMode('flashcard')" class="px-3 py-1.5 rounded-lg transition ${isFlashcard ? 'bg-teal-400 text-slate-950' : 'text-slate-400 hover:text-white'}">Flashcards</button>
          <button type="button" onclick="setExclusiveDisplayMode('list')" class="px-3 py-1.5 rounded-lg transition ${!isFlashcard ? 'bg-teal-400 text-slate-950' : 'text-slate-400 hover:text-white'}">All Questions</button>
        </div>
        ${!isFlashcard ? `
          <button type="button" onclick="toggleExclusiveAnswersAll()" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-100 border border-slate-700 transition">
            ${m9State.exShowAnswers ? 'Hide Answers' : 'Show Answers'}
          </button>
        ` : ''}
      </div>
    </div>

    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      ${adminTierControls}
      <input
        type="text"
        value="${escapeHTML(m9State.exSearch)}"
        oninput="filterExclusiveViewSearch(this.value)"
        placeholder="Filter by reagent, functional group, or keyword..."
        class="w-full sm:w-72 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:border-emerald-400 focus:outline-none"
      />
    </div>

    ${isFlashcard ? renderFlashcardDeckHTML(list, letters) : `<div class="space-y-4">${listCardsHtml}</div>`}
  `;
}

window.updateMode9ExclusiveUI = function () {
  ensureMode9ExclusiveElements();

  const exTab = document.getElementById('m9-tab-exclusive');
  if (exTab) {
    if (hasExclusiveAccess()) {
      exTab.classList.remove('hidden');
      const cnt = getAllExclusiveForCurrentRole().length;
      exTab.textContent = `Flashcards (${cnt})`;
    } else {
      exTab.classList.add('hidden');
    }
  }

  if (!hasExclusiveAccess() && m9State.activeSub === 'exclusive') {
    switchMode9Sub('quiz');
    return;
  }

  if (hasExclusiveAccess() && m9State.activeSub === 'exclusive') {
    renderExclusiveAllPanel();
  }

  const quizPanel = document.getElementById('m9-panel-quiz');
  if (!quizPanel) return;

  let bar = document.getElementById('m9-exclusive-bar');

  if (!hasExclusiveAccess()) {
    if (bar) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
    }
    return;
  }

  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'm9-exclusive-bar';
    quizPanel.insertBefore(bar, quizPanel.firstElementChild);
  }
  bar.className = 'flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800 text-xs';

  if (hasAdminAccess()) {
    const total = MODE9_QUESTIONS.length + MODE9_EXCLUSIVE_QUESTIONS.length + MODE9_ADMIN_ONLY_QUESTIONS.length;
    const exTotal = MODE9_EXCLUSIVE_QUESTIONS.length + MODE9_ADMIN_ONLY_QUESTIONS.length;
    const f = m9State.poolFilter;
    bar.innerHTML = `
      <div class="flex flex-wrap items-center gap-3">
        <span class="text-slate-400">Question Pool (${total})</span>
        <button type="button" onclick="switchMode9Sub('exclusive')" class="text-emerald-400 hover:underline">Open Flashcards (${exTotal}) →</button>
      </div>
      <div class="inline-flex flex-wrap rounded-lg bg-slate-900 p-0.5 border border-slate-800 gap-1">
        <button type="button" onclick="setMode9PoolFilter('all')" class="px-2.5 py-1 rounded-md transition ${f === 'all' ? 'bg-teal-400 text-slate-950' : 'text-slate-400 hover:text-white'}">All (${total})</button>
        <button type="button" onclick="setMode9PoolFilter('exclusive')" class="px-2.5 py-1 rounded-md transition ${f === 'exclusive' ? 'bg-teal-400 text-slate-950' : 'text-slate-400 hover:text-white'}">Set 1 (${MODE9_EXCLUSIVE_QUESTIONS.length})</button>
        <button type="button" onclick="setMode9PoolFilter('admin')" class="px-2.5 py-1 rounded-md transition ${f === 'admin' ? 'bg-teal-400 text-slate-950' : 'text-slate-400 hover:text-white'}">Set 2 (${MODE9_ADMIN_ONLY_QUESTIONS.length})</button>
      </div>
    `;
  } else {
    const total = MODE9_QUESTIONS.length + MODE9_EXCLUSIVE_QUESTIONS.length;
    const isEx = m9State.poolFilter === 'exclusive';
    bar.innerHTML = `
      <div class="flex flex-wrap items-center gap-3">
        <span class="text-slate-400">Question Pool (${total})</span>
        <button type="button" onclick="switchMode9Sub('exclusive')" class="text-emerald-400 hover:underline">Open Flashcards (${MODE9_EXCLUSIVE_QUESTIONS.length}) →</button>
      </div>
      <div class="inline-flex rounded-lg bg-slate-900 p-0.5 border border-slate-800 gap-1">
        <button type="button" onclick="setMode9PoolFilter('all')" class="px-2.5 py-1 rounded-md transition ${!isEx ? 'bg-teal-400 text-slate-950' : 'text-slate-400 hover:text-white'}">All (${total})</button>
        <button type="button" onclick="setMode9PoolFilter('exclusive')" class="px-2.5 py-1 rounded-md transition ${isEx ? 'bg-teal-400 text-slate-950' : 'text-slate-400 hover:text-white'}">Extended (${MODE9_EXCLUSIVE_QUESTIONS.length})</button>
      </div>
    `;
  }
};

function startMode9(sub = 'sheet') {
  state.mode = 9;
  updateHUD();
  showScreen('screen-mode9');
  renderMode9Sheet();
  window.updateMode9ExclusiveUI();
  switchMode9Sub(sub);
}

function renderMode9Sheet() {
  const tbody = document.getElementById('m9-sheet-body');
  if (!tbody || tbody.children.length > 0) return;
  tbody.innerHTML = ORGANIC_REACTIONS.map(r => `
    <tr class="hover:bg-slate-900/50">
      <td class="py-3 px-3 font-medium text-white">${r.conv}</td>
      <td class="py-3 px-3 font-mono text-teal-300 text-xs sm:text-sm">${r.reagent}</td>
      <td class="py-3 px-3 text-slate-300 text-xs sm:text-sm">${r.remark}</td>
    </tr>
  `).join('');
}

function switchMode9Sub(sub) {
  ensureMode9ExclusiveElements();
  if (sub === 'exclusive' && !hasExclusiveAccess()) {
    sub = 'quiz';
  }
  m9State.activeSub = sub;

  const tabs = {
    sheet: document.getElementById('m9-tab-sheet'),
    quiz: document.getElementById('m9-tab-quiz'),
    exclusive: document.getElementById('m9-tab-exclusive')
  };
  const panels = {
    sheet: document.getElementById('m9-panel-sheet'),
    quiz: document.getElementById('m9-panel-quiz'),
    exclusive: document.getElementById('m9-panel-exclusive-view')
  };

  Object.keys(tabs).forEach(k => {
    const t = tabs[k];
    const p = panels[k];
    if (t) {
      t.className = (k === sub)
        ? 'px-3.5 py-1.5 rounded-lg bg-teal-400 text-slate-950 transition'
        : 'px-3.5 py-1.5 rounded-lg text-slate-400 hover:text-white transition';
      if (k === 'exclusive' && !hasExclusiveAccess()) t.classList.add('hidden');
    }
    if (p) {
      p.classList.toggle('hidden', k !== sub);
    }
  });

  if (sub === 'quiz') {
    window.updateMode9ExclusiveUI();
    if (!m9State.current) nextMode9Question();
  } else if (sub === 'exclusive') {
    renderExclusiveAllPanel();
  }
}

function nextMode9Question() {
  const pool = getAvailableMode9Questions();
  if (m9State.deck.length === 0) m9State.deck = shuffle(pool);
  const q = m9State.deck.pop();
  m9State.current = q; m9State.count++; m9State.answered = false;

  document.getElementById('m9-cat').textContent = q.cat;
  document.getElementById('m9-count').textContent = `Question #${m9State.count}`;
  document.getElementById('m9-prompt').innerHTML = formatReadablePrompt(q.prompt);
  document.getElementById('m9-sub').textContent = q.sub;
  document.getElementById('m9-feedback').classList.add('hidden');

  const letters = ['A', 'B', 'C', 'D'];
  const indexed = shuffle(q.options.map((text, i) => ({ text, isAns: i === q.ans })));
  const wrap = document.getElementById('m9-options');
  wrap.innerHTML = '';
  indexed.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'm9-opt-btn rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-left text-sm sm:text-base text-slate-100 transition';
    const parts = opt.text.split(' | ');
    const bodyHtml = parts.map(p => `<div>${escapeHTML(p)}</div>`).join('');
    btn.innerHTML = `
      <span class="m9-opt-letter">${letters[idx] || (idx + 1)}</span>
      <span class="m9-opt-body">${bodyHtml}</span>
    `;
    btn.onclick = () => gradeMode9(btn, opt.isAns, indexed, q);
    wrap.appendChild(btn);
  });
}

function gradeMode9(clickedBtn, isCorrect, indexed, q) {
  if (m9State.answered) return;
  m9State.answered = true;
  document.querySelectorAll('.m9-opt-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (indexed[i].isAns) btn.classList.add('border-emerald-400', 'bg-emerald-950/50', 'text-emerald-300');
  });
  const fb = document.getElementById('m9-feedback');
  const pts = (q.exclusive || q.adminOnly) ? 20 : 15;
  if (isCorrect) {
    state.score += pts;
    state.streak++;
    fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-3';
    document.getElementById('m9-fb-icon').textContent = '✅';
    document.getElementById('m9-fb-title').textContent = `Correct (+${pts} pts)`;
    document.getElementById('m9-fb-title').className = 'font-bold text-base text-emerald-300';
  } else {
    clickedBtn.classList.add('border-rose-400', 'bg-rose-950/50', 'text-rose-300');
    state.streak = 0;
    if (!state.weaknessQueue.some(item => item.q.prompt === q.prompt)) state.weaknessQueue.push({ q, mode: 9, countdown: 2 });
    fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-3';
    document.getElementById('m9-fb-icon').textContent = '❌';
    document.getElementById('m9-fb-title').textContent = 'Review Organic Reagent / Condition';
    document.getElementById('m9-fb-title').className = 'font-bold text-base text-rose-300';
  }
  document.getElementById('m9-fb-details').innerHTML = `<div class="leading-relaxed">${escapeHTML(q.exp)}</div>`;
  updateHUD();
  fb.classList.remove('hidden');
}

// =========================================================================
// 7. MODE 10 ENGINE (HAZARD WARNING & LAB SAFETY)
// =========================================================================

const m10State = { deck: [], count: 0, current: null, answered: false };

function startMode10(sub = 'guide') {
  state.mode = 10;
  updateHUD();
  showScreen('screen-mode10');
  renderMode10Guide();
  switchMode10Sub(sub);
}

function renderMode10Guide() {
  const wrap = document.getElementById('m10-guide-cards');
  if (!wrap || wrap.children.length > 0) return;
  wrap.innerHTML = HAZARD_LABELS.map(h => `
    <div class="p-4 sm:p-5 rounded-2xl border ${h.color} space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2.5">
          <span class="text-2xl">${h.icon}</span>
          <h3 class="text-lg font-extrabold text-white">${h.name}</h3>
        </div>
        <span class="text-xs font-bold uppercase px-2.5 py-1 rounded-lg border ${h.badge}">Hazard Label</span>
      </div>
      <div class="text-sm text-slate-200"><strong class="text-white">Examples:</strong> <span class="font-mono text-amber-200">${h.examples}</span></div>
      <ul class="list-disc list-inside text-sm text-slate-300 space-y-1">
        ${h.precautions.map(p => `<li>${p}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

function switchMode10Sub(sub) {
  const isGuide = (sub === 'guide');
  document.getElementById('m10-tab-guide').className = isGuide ? 'px-3.5 py-1.5 rounded-lg font-bold bg-yellow-400 text-slate-950 transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
  document.getElementById('m10-tab-quiz').className = !isGuide ? 'px-3.5 py-1.5 rounded-lg font-bold bg-yellow-400 text-slate-950 transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
  document.getElementById('m10-panel-guide').classList.toggle('hidden', !isGuide);
  document.getElementById('m10-panel-quiz').classList.toggle('hidden', isGuide);
  if (!isGuide && !m10State.current) nextMode10Question();
}

function nextMode10Question() {
  if (m10State.deck.length === 0) m10State.deck = shuffle(MODE10_QUESTIONS);
  const q = m10State.deck.pop();
  m10State.current = q; m10State.count++; m10State.answered = false;
  document.getElementById('m10-cat').textContent = q.cat;
  document.getElementById('m10-count').textContent = `Safety #${m10State.count}`;
  document.getElementById('m10-prompt').textContent = q.prompt;
  document.getElementById('m10-sub').textContent = q.sub;
  document.getElementById('m10-feedback').classList.add('hidden');

  const indexed = shuffle(q.options.map((text, i) => ({ text, isAns: i === q.ans })));
  const wrap = document.getElementById('m10-options');
  wrap.innerHTML = '';
  indexed.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'm10-opt-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-left text-sm text-slate-100 transition';
    btn.textContent = opt.text;
    btn.onclick = () => gradeMode10(btn, opt.isAns, indexed, q);
    wrap.appendChild(btn);
  });
}

function gradeMode10(clickedBtn, isCorrect, indexed, q) {
  if (m10State.answered) return;
  m10State.answered = true;
  document.querySelectorAll('.m10-opt-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (indexed[i].isAns) btn.classList.add('border-emerald-400', 'bg-emerald-950/50', 'text-emerald-300');
  });
  const fb = document.getElementById('m10-feedback');
  if (isCorrect) {
    state.score += 12; state.streak++;
    fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-3';
    document.getElementById('m10-fb-icon').textContent = '✅';
    document.getElementById('m10-fb-title').textContent = 'Correct (+12 pts)';
    document.getElementById('m10-fb-title').className = 'font-bold text-base text-emerald-300';
  } else {
    clickedBtn.classList.add('border-rose-400', 'bg-rose-950/50', 'text-rose-300');
    state.streak = 0;
    if (!state.weaknessQueue.some(item => item.q.prompt === q.prompt)) state.weaknessQueue.push({ q, mode: 10, countdown: 2 });
    fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-3';
    document.getElementById('m10-fb-icon').textContent = '❌';
    document.getElementById('m10-fb-title').textContent = 'Review Hazard Label & Precaution';
    document.getElementById('m10-fb-title').className = 'font-bold text-base text-rose-300';
  }
  document.getElementById('m10-fb-details').innerHTML = q.exp;
  updateHUD();
  fb.classList.remove('hidden');
}

// =========================================================================
// 8. AUTO-SYNC BRIDGE (Ensures UI loads cleanly regardless of script order)
// =========================================================================
function initMode9ExclusiveBridge() {
  ensureMode9ExclusiveElements();
  if (typeof window.updateMode9ExclusiveUI === 'function') {
    window.updateMode9ExclusiveUI();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setTimeout(initMode9ExclusiveBridge, 80));
} else {
  setTimeout(initMode9ExclusiveBridge, 80);
}
