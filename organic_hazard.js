// =========================================================================
// MODE 9 (ORGANIC SYNTHESIS), MODE 10 (HAZARD LABELS) & 6.1.3/6.1.4 PATCH
// Seamlessly extends app.js without needing to edit index.html or app.js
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
      { id: 'm3-19', category: 'Lab Storage (6.1.3 Tip)', prompt: 'Which FOUR chemicals must be stored in brown reagent bottles to prevent decomposition under sunlight?', type: 'mcq', options: ['Conc. HNO₃, KMnO₄, H₂O₂, and AgNO₃', 'Dilute H₂SO₄, NaOH, K₂Cr₂O₇, and NaCl', 'Conc. H₂SO₄, Conc. HCl, FeSO₄, and KI', 'Conc. HNO₃, K₂Cr₂O₇, Na₂SO₃, and CuSO₄'], answer: 'Conc. HNO₃, KMnO₄, H₂O₂, and AgNO₃', explanation: 'Section 6.1.3 Tip: Conc. HNO₃, KMnO₄, H₂O₂, and AgNO₃ all decompose under sunlight and require brown bottles.' },
      { id: 'm3-20', category: 'H₂O₂ Dual Role (6.1.4)', prompt: 'When H₂O₂(aq) reacts with acidified Fe²⁺(aq), what is the role of H₂O₂(aq) and the O.N. change of oxygen?', type: 'mcq', options: ['Oxidizing agent; O changes from -1 to -2 (in H₂O)', 'Reducing agent; O changes from -1 to 0 (in O₂)', 'Oxidizing agent; O changes from -2 to -1', 'Reducing agent; O changes from 0 to -1'], answer: 'Oxidizing agent; O changes from -1 to -2 (in H₂O)', explanation: 'Against a stronger reducing agent like Fe²⁺(aq), H₂O₂ acts as an oxidizing agent: H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O (-1 → -2).' },
      { id: 'm3-21', category: 'H₂O₂ Dual Role (6.1.4)', prompt: 'When H₂O₂(aq) reacts with Cl₂(aq) or acidified MnO₄⁻(aq), what is observed and what role does H₂O₂ play?', type: 'mcq', options: ['Colourless gas bubbles (O₂) evolve; H₂O₂ acts as a reducing agent (O: -1 → 0)', 'Brown gas evolves; H₂O₂ acts as an oxidizing agent', 'No reaction occurs because H₂O₂ is always an oxidizing agent', 'White precipitate forms; H₂O₂ acts as an acid'], answer: 'Colourless gas bubbles (O₂) evolve; H₂O₂ acts as a reducing agent (O: -1 → 0)', explanation: 'Against stronger oxidizing agents (Cl₂, MnO₄⁻), H₂O₂ is oxidized: H₂O₂ → O₂(g) + 2H⁺ + 2e⁻ (colourless gas bubbles evolved).' },
      { id: 'm3-22', category: 'Reducing Agents (6.1.4)', prompt: 'In a redox titration between acidified MnO₄⁻(aq) and oxalate ions, C₂O₄²⁻(aq), what is C₂O₄²⁻(aq) oxidized to?', type: 'mcq', options: ['CO₂(g) (O.N. of C: +3 → +4)', 'CO(g) (O.N. of C: +3 → +2)', 'C(s) (O.N. of C: +3 → 0)', 'CH₄(g) (O.N. of C: +3 → -4)'], answer: 'CO₂(g) (O.N. of C: +3 → +4)', explanation: 'Section 6.1.4: C₂O₄²⁻(aq) → 2CO₂(g) + 2e⁻.' }
    );
  }
})();

// 2. Hook into app.js showScreen() and updateHUD() so Mode 9 & 10 screens/badges work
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
// 3. MODE 9 DATA: ORGANIC CHEMISTRY REACTIONS (Topic XI c, 2021 HKDSE+)
// =========================================================================

const ORGANIC_REACTIONS = [
  { conv: 'Alkane → Haloalkane', reagent: 'X₂, UV light / light or heat', remark: 'X₂: Cl₂, Br₂ (substitution)' },
  { conv: 'Alkene → Haloalkane (dihaloalkane)', reagent: 'X₂ (in organic solvent)', remark: 'X₂: Cl₂, Br₂, I₂ (addition)' },
  { conv: 'Alkene → Alkane', reagent: 'H₂, Pt / Ni / Pd catalyst', remark: 'Hydrogenation (catalysts: Pt, Ni, or Pd)' },
  { conv: 'Alkene → Haloalkane', reagent: 'HX', remark: 'HX: HF, HCl, HBr, HI; Markovnikov\'s Rule required' },
  { conv: 'Haloalkane → Alcohol', reagent: 'OH⁻(aq), heat', remark: 'Hydrolysis; relative reactivity of haloalkanes not required' },
  { conv: 'Alcohol → Haloalkane', reagent: 'HX or PX₃', remark: 'HX: HCl, HBr, HI; PX₃: PCl₃, PBr₃, PI₃' },
  { conv: 'Alcohol → Alkene', reagent: 'Al₂O₃, heat  OR  conc. H₂SO₄, heat', remark: 'Dehydration' },
  { conv: '1° Alcohol → Aldehyde or Carboxylic acid', reagent: 'Cr₂O₇²⁻(aq) / H⁺(aq), heat', remark: 'Distil for aldehyde; heat under reflux for carboxylic acid' },
  { conv: '2° Alcohol → Ketone', reagent: 'Cr₂O₇²⁻(aq) / H⁺(aq), heat', remark: 'Oxidation (orange → green)' },
  { conv: 'Ketone or Aldehyde → Alcohol', reagent: '1. LiAlH₄, dry ether  2. H⁺(aq)', remark: 'Strong reduction' },
  { conv: 'Ketone or Aldehyde → Alcohol', reagent: 'NaBH₄(aq)', remark: 'Mild aqueous reduction (does NOT reduce carboxylic acids)' },
  { conv: 'Aldehyde → Carboxylic acid', reagent: 'Cr₂O₇²⁻(aq) / H⁺(aq), heat', remark: 'Oxidation (orange → green)' },
  { conv: 'Carboxylic acid + Alcohol ⇌ Ester + Water', reagent: 'conc. H₂SO₄, heat', remark: 'Esterification (reversible)' },
  { conv: 'Carboxylic acid → Alcohol', reagent: '1. LiAlH₄, dry ether  2. H⁺(aq)', remark: 'Must use LiAlH₄ (NaBH₄ does not work)' },
  { conv: 'Carboxylic acid → Unsubstituted amide', reagent: '1. PCl₃  2. NH₃   OR   NH₃, heat', remark: 'Two syllabus routes to unsubstituted amide' },
  { conv: 'Ester → Carboxylate + Alcohol (→ Carboxylic acid)', reagent: 'OH⁻(aq), heat  (then H⁺(aq))', remark: 'Alkaline hydrolysis (irreversible); acidify to get carboxylic acid' },
  { conv: 'Ester ⇌ Carboxylic acid + Alcohol', reagent: 'H⁺(aq), heat', remark: 'Acidic hydrolysis (reversible)' },
  { conv: 'N-Substituted amide → Carboxylate + Alkylamine', reagent: 'OH⁻(aq), heat  (or H⁺(aq), heat → Carboxylic acid + Alkylammonium salt)', remark: 'Alkaline vs acidic hydrolysis' },
  { conv: 'Unsubstituted amide → Carboxylate + Ammonia', reagent: 'OH⁻(aq), heat  (or H⁺(aq), heat → Carboxylic acid + Ammonium salt)', remark: 'Alkaline vs acidic hydrolysis' }
];

const MODE9_QUESTIONS = [
  { cat: 'Alkane Substitution', prompt: 'What reagent and condition convert an Alkane into a Haloalkane?', sub: 'Topic XI(c) — Halogenation of alkanes.', options: ['X₂ (Cl₂ or Br₂) with UV light / light or heat', 'X₂ in organic solvent in the dark', 'HX (HCl or HBr) at room temperature', 'PX₃ with dry ether'], ans: 0, exp: 'Alkanes require X₂ (Cl₂ or Br₂) with UV light, light, or heat to undergo free-radical substitution.' },
  { cat: 'Alkene Addition', prompt: 'Which catalyst can be used for the hydrogenation of an Alkene to an Alkane with H₂?', sub: 'Book 4B Reaction Sheet.', options: ['Platinum (Pt), Nickel (Ni), or Palladium (Pd)', 'Concentrated H₂SO₄', 'Aluminium oxide (Al₂O₃)', 'Phosphorus trichloride (PCl₃)'], ans: 0, exp: 'Alkene + H₂ → Alkane uses Pt, Ni, or Pd as a catalyst.' },
  { cat: 'Markovnikov\'s Rule', prompt: 'When an unsymmetrical Alkene reacts with HX (HF, HCl, HBr, HI), what rule predicts the major product?', sub: 'Topic XI(c) Remarks.', options: ['Markovnikov\'s Rule (H adds to the C=C carbon with more H atoms)', 'Le Chatelier\'s Principle', 'Hund\'s Rule', 'Relative reactivity of haloalkanes'], ans: 0, exp: 'Prediction of the major product of Alkene + HX by Markovnikov\'s Rule is explicitly required in HKDSE.' },
  { cat: 'Alcohol Dehydration', prompt: 'Which reagents/conditions dehydrate an Alcohol into an Alkene?', sub: 'Two syllabus options.', options: ['Al₂O₃ with heat, OR conc. H₂SO₄ with heat', 'Cr₂O₇²⁻(aq)/H⁺(aq) with heat', 'NaBH₄(aq)', 'OH⁻(aq) with heat'], ans: 0, exp: 'Alcohol → Alkene uses Al₂O₃ (heat) or conc. H₂SO₄ (heat).' },
  { cat: 'Alcohol → Haloalkane', prompt: 'Which reagents convert an Alcohol into a Haloalkane?', sub: 'Book 4B Reaction Sheet.', options: ['HX (HCl, HBr, HI) or PX₃ (PCl₃, PBr₃, PI₃)', 'X₂ with UV light', 'NaOH(aq) with heat', 'LiAlH₄ in dry ether'], ans: 0, exp: 'Alcohol → Haloalkane uses HX (HCl, HBr, HI) or PX₃ (PCl₃, PBr₃, PI₃).' },
  { cat: 'Oxidation of Alcohols', prompt: 'Heating a 2° Alcohol with acidified potassium dichromate, Cr₂O₇²⁻(aq)/H⁺(aq), produces which functional group?', sub: 'Topic XI(c).', options: ['Ketone', 'Aldehyde', 'Carboxylic acid', 'Ester'], ans: 0, exp: '2° Alcohol + Cr₂O₇²⁻(aq)/H⁺(aq) (heat) → Ketone. (1° Alcohol gives Aldehyde or Carboxylic acid).' },
  { cat: 'Reduction Trap (LiAlH₄ vs NaBH₄)', prompt: 'Which reducing agent can reduce BOTH a Carboxylic acid AND a Ketone/Aldehyde to an Alcohol?', sub: 'Key HKDSE distinction.', options: ['1. LiAlH₄, dry ether  2. H⁺(aq)', 'NaBH₄(aq)', 'H₂ with Ni catalyst', 'Cr₂O₇²⁻(aq)/H⁺(aq)'], ans: 0, exp: '1. LiAlH₄, dry ether followed by 2. H⁺(aq) reduces carboxylic acids, aldehydes, and ketones. NaBH₄(aq) only reduces aldehydes and ketones.' },
  { cat: 'Mild Reduction', prompt: 'What is the product when a Ketone or Aldehyde is treated with NaBH₄(aq)?', sub: 'Book 4B Reaction Sheet.', options: ['Alcohol', 'Alkane', 'Carboxylic acid', 'Ester'], ans: 0, exp: 'Ketone or Aldehyde + NaBH₄(aq) → Alcohol.' },
  { cat: 'Amide Formation', prompt: 'Which two routes convert a Carboxylic acid into an Unsubstituted amide?', sub: 'Book 4B Reaction Sheet (2021+ syllabus).', options: ['(1) 1. PCl₃, 2. NH₃   OR   (2) NH₃, heat', '(1) conc. H₂SO₄, heat   OR   (2) Al₂O₃, heat', '(1) NaBH₄(aq)   OR   (2) LiAlH₄, dry ether', '(1) OH⁻(aq), heat   OR   (2) H⁺(aq), heat'], ans: 0, exp: 'Carboxylic acid → Unsubstituted amide can be done via (1) 1. PCl₃ then 2. NH₃, OR (2) NH₃ with heat.' },
  { cat: 'Ester Hydrolysis (Alkaline)', prompt: 'Heating an Ester with OH⁻(aq) gives which immediate products, and what step is needed to obtain the Carboxylic acid?', sub: 'Book 4B Reaction Sheet.', options: ['Carboxylate + Alcohol; then add H⁺(aq) to protonate carboxylate to carboxylic acid', 'Carboxylic acid + Alcohol directly (reversible)', 'Aldehyde + Alcohol; then heat with Cr₂O₇²⁻/H⁺', 'Carboxylate + Ammonia; then add H⁺(aq)'], ans: 0, exp: 'Ester + OH⁻(aq), heat → Carboxylate + Alcohol. Adding H⁺(aq) converts the carboxylate ion into the carboxylic acid.' },
  { cat: 'Ester Hydrolysis (Acidic)', prompt: 'Heating an Ester with H⁺(aq) produces which products?', sub: 'Notice the reversible arrow (⇌).', options: ['Carboxylic acid + Alcohol (reversible)', 'Carboxylate + Alcohol (irreversible)', 'Alkene + Carboxylic acid', 'Unsubstituted amide + Alcohol'], ans: 0, exp: 'Ester + H⁺(aq), heat ⇌ Carboxylic acid + Alcohol.' },
  { cat: 'Amide Hydrolysis (Alkaline)', prompt: 'What are the products when an N-Substituted amide is heated with OH⁻(aq)?', sub: 'Book 4B Page II-12.', options: ['Carboxylate + Alkylamine', 'Carboxylic acid + Alkylammonium salt', 'Carboxylate + Ammonia', 'Carboxylic acid + Ammonium salt'], ans: 0, exp: 'N-Substituted amide + OH⁻(aq), heat → Carboxylate + Alkylamine. (If H⁺(aq) is added afterwards, it becomes Carboxylic acid + Alkylammonium salt).' },
  { cat: 'Amide Hydrolysis (Acidic)', prompt: 'What are the products when an Unsubstituted amide is heated with H⁺(aq)?', sub: 'Book 4B Page II-12.', options: ['Carboxylic acid + Ammonium salt', 'Carboxylate + Ammonia', 'Carboxylic acid + Alkylammonium salt', 'Alcohol + Ammonia'], ans: 0, exp: 'Unsubstituted amide + H⁺(aq), heat → Carboxylic acid + Ammonium salt.' },
  { cat: 'Esterification', prompt: 'What reagent and condition are required to form an Ester + Water from a Carboxylic acid and an Alcohol?', sub: 'Book 4B Page II-11.', options: ['conc. H₂SO₄, heat', 'dilute HCl, room temperature', 'NaOH(aq), heat', 'Al₂O₃, heat'], ans: 0, exp: 'Carboxylic acid + Alcohol ⇌ Ester + Water requires conc. H₂SO₄ and heat.' }
];

// =========================================================================
// 4. MODE 10 DATA: HAZARD WARNING LABELS & SAFETY PRECAUTIONS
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
    examples: 'Conc. H₂SO₄, Dilute & conc. HNO₃, KMnO₄, K₂Cr₂O₇',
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
    examples: 'Hydrogen (H₂), Carbon monoxide (CO), Phosphorus (P₄), Methane (CH₄), other organic compounds',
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
    examples: 'Cl₂, Br₂, NH₃, NO₂, SO₂, CO, Methanol (CH₃OH), Lead (Pb) & Mercury (Hg) compounds',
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
    examples: 'Hydrogen chloride (HCl), Concentrated acids (e.g. H₂SO₄, HNO₃), Concentrated alkalis (e.g. NaOH, KOH)',
    precautions: [
      'Wear laboratory coat, safety spectacles, and gloves.',
      'Perform the experiment in a fume cupboard.',
      'Avoid contact with eyes and skin; if splashed, wash the affected area with a large amount of running water.'
    ]
  }
];

const MODE10_QUESTIONS = [
  { cat: 'Hazard Identification', prompt: 'Which hazard warning label should be displayed on a bottle of Ammonium nitrate (NH₄NO₃)?', sub: 'Hazard Warning Notes.', options: ['Explosive', 'Flammable', 'Corrosive', 'Toxic'], ans: 0, exp: 'NH₄NO₃ is Explosive — keep away from heat/naked flame and handle with extreme care to avoid shock or friction.' },
  { cat: 'Hazard Identification', prompt: 'Which TWO hazard warning labels apply to Concentrated sulphuric acid (H₂SO₄) and Concentrated nitric acid (HNO₃)?', sub: 'Both oxidizing and corrosive properties.', options: ['Oxidizing and Corrosive', 'Flammable and Explosive', 'Flammable and Toxic', 'Explosive and Corrosive'], ans: 0, exp: 'Conc. H₂SO₄ and conc. HNO₃ are both Oxidizing and Corrosive.' },
  { cat: 'Hazard Identification', prompt: 'Which hazard warning label should be displayed on Potassium permanganate (KMnO₄) and Potassium dichromate (K₂Cr₂O₇)?', sub: 'Common redox reagents.', options: ['Oxidizing', 'Flammable', 'Explosive', 'Corrosive'], ans: 0, exp: 'KMnO₄ and K₂Cr₂O₇ are Oxidizing agents — keep away from heat, metals, combustible materials, and flammable chemicals.' },
  { cat: 'Dual Hazard Trap', prompt: 'Carbon monoxide (CO) carries which TWO hazard warning labels?', sub: 'Check both Flammable and Toxic lists.', options: ['Flammable and Toxic', 'Oxidizing and Toxic', 'Corrosive and Flammable', 'Explosive and Corrosive'], ans: 0, exp: 'CO is both Flammable (keep away from naked fire, check for leaks) and Toxic (use fume cupboard).' },
  { cat: 'Hazard Identification', prompt: 'Methanol (CH₃OH), Chlorine (Cl₂), Bromine (Br₂), NO₂, SO₂, and Pb/Hg compounds all carry which hazard warning label?', sub: 'Hazard Warning Notes.', options: ['Toxic', 'Explosive', 'Oxidizing', 'Corrosive'], ans: 0, exp: 'All of these are Toxic — perform experiments in a fume cupboard and keep liquid/solid containers properly stoppered.' },
  { cat: 'Hazard Identification', prompt: 'Concentrated NaOH(aq), concentrated KOH(aq), and Hydrogen chloride (HCl) carry which hazard warning label?', sub: 'Hazard Warning Notes.', options: ['Corrosive', 'Flammable', 'Oxidizing', 'Explosive'], ans: 0, exp: 'HCl, conc. acids, and conc. alkalis (NaOH, KOH) are Corrosive.' },
  { cat: 'Safety Precaution', prompt: 'What is the immediate first-aid action if a Corrosive chemical (e.g. conc. H₂SO₄ or conc. NaOH) accidentally splashes onto skin or eyes?', sub: 'Exact HKEAA wording.', options: ['Wash the affected area with a large amount of running water', 'Neutralize it with another acid or alkali', 'Wipe it off with a dry cloth only', 'Keep it away from shock or friction'], ans: 0, exp: 'Never neutralize on skin/eyes — always wash the affected area with a large amount of running water.' },
  { cat: 'Safety Precaution', prompt: 'When handling Oxidizing chemicals (e.g. KMnO₄, conc. HNO₃), what substances must they be kept away from?', sub: 'Hazard Warning Notes.', options: ['Metals, combustible materials, and flammable chemicals (plus heat/naked fire)', 'Water and glass containers', 'Fume cupboards', 'Safety spectacles and gloves'], ans: 0, exp: 'Oxidizing agents must be kept away from heat/naked fire, metals, combustible materials, and flammable chemicals.' },
  { cat: 'Safety Precaution', prompt: 'Which hazard label applies to Hydrogen (H₂), Phosphorus (P₄), Methane (CH₄), and most organic compounds?', sub: 'Hazard Warning Notes.', options: ['Flammable', 'Oxidizing', 'Corrosive', 'Explosive'], ans: 0, exp: 'H₂, CO, P₄, CH₄, and organic compounds are Flammable — keep away from heat/naked fire, check for gas leaks, and keep a fire extinguisher on standby.' },
  { cat: 'Safety Precaution', prompt: 'Where should experiments producing Toxic gases like Cl₂, Br₂, NH₃, NO₂, or SO₂ be performed?', sub: 'Standard HKDSE lab safety.', options: ['In a fume cupboard', 'Near a Bunsen burner', 'In an open beaker on the bench', 'Inside a refrigerator'], ans: 0, exp: 'All experiments involving toxic gases must be performed in a fume cupboard.' }
];

// =========================================================================
// 5. MODE 9 ENGINE (ORGANIC SYNTHESIS LAB)
// =========================================================================

const m9State = { deck: [], count: 0, current: null, answered: false };

function startMode9(sub = 'sheet') {
  state.mode = 9;
  updateHUD();
  showScreen('screen-mode9');
  renderMode9Sheet();
  switchMode9Sub(sub);
}

function renderMode9Sheet() {
  const tbody = document.getElementById('m9-sheet-body');
  if (!tbody || tbody.children.length > 0) return;
  tbody.innerHTML = ORGANIC_REACTIONS.map(r => `
    <tr class="hover:bg-slate-900/50">
      <td class="py-3 px-3 font-bold text-white">${r.conv}</td>
      <td class="py-3 px-3 font-mono text-teal-300 text-xs sm:text-sm">${r.reagent}</td>
      <td class="py-3 px-3 text-slate-300 text-xs sm:text-sm">${r.remark}</td>
    </tr>
  `).join('');
}

function switchMode9Sub(sub) {
  const isSheet = (sub === 'sheet');
  document.getElementById('m9-tab-sheet').className = isSheet ? 'px-3.5 py-1.5 rounded-lg font-bold bg-teal-400 text-slate-950 transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
  document.getElementById('m9-tab-quiz').className = !isSheet ? 'px-3.5 py-1.5 rounded-lg font-bold bg-teal-400 text-slate-950 transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
  document.getElementById('m9-panel-sheet').classList.toggle('hidden', !isSheet);
  document.getElementById('m9-panel-quiz').classList.toggle('hidden', isSheet);
  if (!isSheet && !m9State.current) nextMode9Question();
}

function nextMode9Question() {
  if (m9State.deck.length === 0) m9State.deck = shuffle(MODE9_QUESTIONS);
  const q = m9State.deck.pop();
  m9State.current = q; m9State.count++; m9State.answered = false;
  document.getElementById('m9-cat').textContent = q.cat;
  document.getElementById('m9-count').textContent = `Quiz #${m9State.count}`;
  document.getElementById('m9-prompt').textContent = q.prompt;
  document.getElementById('m9-sub').textContent = q.sub;
  document.getElementById('m9-feedback').classList.add('hidden');

  const indexed = shuffle(q.options.map((text, i) => ({ text, isAns: i === q.ans })));
  const wrap = document.getElementById('m9-options');
  wrap.innerHTML = '';
  indexed.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'm9-opt-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-left text-sm text-slate-100 transition';
    btn.textContent = opt.text;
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
  if (isCorrect) {
    state.score += 15; state.streak++;
    fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-3';
    document.getElementById('m9-fb-icon').textContent = '✅';
    document.getElementById('m9-fb-title').textContent = 'Exact Organic Pathway! (+15 pts)';
    document.getElementById('m9-fb-title').className = 'font-bold text-base text-emerald-300';
  } else {
    clickedBtn.classList.add('border-rose-400', 'bg-rose-950/50', 'text-rose-300');
    state.streak = 0;
    if (!state.weaknessQueue.some(item => item.q.prompt === q.prompt)) state.weaknessQueue.push({ q, mode: 9, countdown: 2 });
    fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-3';
    document.getElementById('m9-fb-icon').textContent = '❌';
    document.getElementById('m9-fb-title').textContent = 'Review Organic Reagent/Condition';
    document.getElementById('m9-fb-title').className = 'font-bold text-base text-rose-300';
  }
  document.getElementById('m9-fb-details').innerHTML = q.exp;
  updateHUD();
  fb.classList.remove('hidden');
}

// =========================================================================
// 6. MODE 10 ENGINE (HAZARD WARNING & LAB SAFETY)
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
    document.getElementById('m10-fb-title').textContent = 'Lab Safety Cleared! (+12 pts)';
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
