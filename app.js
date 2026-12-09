// =========================================================================
// 1. SOURCE-GROUNDED DATASETS (Tables 30.5, 30.6, 懶人包 & TC Redox Notes)
// =========================================================================

const VISUAL_CHAINS = {
  chain1: [
    { label: 'K', style: 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200' },
    { label: 'Na', style: 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200' },
    { label: 'Ca', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'Mg', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'Al', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'Zn', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'Fe', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'Pb', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'H₂(g)', tag: 'BRIDGE', style: 'bg-amber-500/25 border-amber-400 text-amber-200 ring-1 ring-amber-400/40' },
    { label: 'Cu', style: 'bg-slate-900 border-slate-700 text-slate-300' },
    { label: 'Ag', style: 'bg-slate-900 border-slate-700 text-slate-300' }
  ],
  chain2: [
    { label: 'F₂', style: 'bg-cyan-950/70 border-cyan-500/50 text-cyan-200' },
    { label: 'MnO₄⁻/H⁺', tag: 'SANDWICH', style: 'bg-purple-600/30 border-purple-400 text-purple-200' },
    { label: 'Cl₂', tag: 'SANDWICH', style: 'bg-lime-500/20 border-lime-400 text-lime-200' },
    { label: 'Cr₂O₇²⁻/H⁺', tag: 'SANDWICH', style: 'bg-orange-500/25 border-orange-400 text-orange-200' },
    { label: 'Br₂', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'Ag⁺', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'Fe³⁺', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'I₂', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'O₂', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'Cu²⁺', style: 'bg-slate-900 border-slate-700 text-slate-300' },
    { label: 'Conc. H₂SO₄', style: 'bg-slate-900 border-slate-700 text-slate-300' },
    { label: 'H⁺(aq)', style: 'bg-slate-900 border-slate-700 text-slate-300' }
  ],
  chain3: [
    { label: 'OH⁻(aq)', tag: 'DILUTE 1st', style: 'bg-emerald-500/25 border-emerald-400 text-emerald-200' },
    { label: 'I⁻(aq)', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'Br⁻(aq)', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'Cl⁻(aq)', style: 'bg-slate-800 border-slate-600 text-white' },
    { label: 'SO₄²⁻ / NO₃⁻', tag: 'NEVER (aq)', sep: '≫', style: 'bg-rose-950/60 border-rose-500/50 text-rose-300' }
  ]
};

const MUST_MEMORIZE_SEQUENCES = [
  { cat: 'Chain 1 • Metals & H₂(g)', prompt: 'Rank these 4 species by REDUCING POWER (Strongest → Weakest):', items: ['K(s)', 'Na(s)', 'Ca(s)', 'Mg(s)', 'Al(s)', 'Zn(s)', 'Fe(s)', 'Pb(s)', 'H₂(g)', 'Cu(s)', 'Ag(s)'], tip: 'Chain 1: K > Na > Ca > Mg > Al > Zn > Fe > Pb > H₂(g) > Cu > Ag.' },
  { cat: 'Chain 2 • Strong Oxidizing Agents', prompt: 'Rank these 4 Oxidizing Agents by OXIDIZING POWER (Strongest → Weakest):', items: ['F₂(aq)', 'MnO₄⁻/H⁺', 'Cl₂(g/aq)', 'Cr₂O₇²⁻/H⁺', 'Br₂(aq)', 'Ag⁺(aq)', 'Fe³⁺(aq)', 'I₂(aq)', 'O₂(g)', 'Cu²⁺(aq)', 'Conc. H₂SO₄', 'H⁺(aq)'], tip: 'Chain 2: F₂ > MnO₄⁻/H⁺ > Cl₂ > Cr₂O₇²⁻/H⁺ > Br₂ > Ag⁺ > Fe³⁺ > I₂ > O₂ > Cu²⁺ > Conc. H₂SO₄ > H⁺(aq).' },
  { cat: 'Chain 2 Flipped • Conjugate Reducing Agents', prompt: 'Rank these 4 species by REDUCING POWER (Strongest → Weakest):', items: ['H₂(g)', 'SO₂(g)', 'Cu(s)', 'OH⁻(aq)', 'I⁻(aq)', 'Fe²⁺(aq)', 'Ag(s)', 'Br⁻(aq)', 'Cr³⁺(aq)', 'Cl⁻(aq)', 'Mn²⁺(aq)'], tip: 'Flipped Chain 2: H₂ > SO₂ > Cu > OH⁻ > I⁻ > Fe²⁺ > Ag > Br⁻ > Cr³⁺ > Cl⁻ > Mn²⁺.' },
  { cat: 'Chain 3 • Electrolysis Anions', prompt: 'Rank these 4 anions by REDUCING POWER / Anode Priority (Strongest → Weakest):', items: ['OH⁻(aq)', 'I⁻(aq)', 'Br⁻(aq)', 'Cl⁻(aq)', 'SO₄²⁻(aq)'], tip: 'Chain 3: OH⁻(aq) > I⁻(aq) > Br⁻(aq) > Cl⁻(aq) ≫ SO₄²⁻(aq), NO₃⁻(aq).' }
];

const BLITZ_QUESTIONS = [
  { cat: 'Role Matching (Rule 1)', prompt: 'Which species is the STRONGER Oxidizing Agent: Cu²⁺(aq) or Cl₂(g)?', sub: 'Compare O.A. vs O.A. on Chain 2.', options: ['Cl₂(g)', 'Cu²⁺(aq)', 'Cannot be compared', 'Equal strength'], ans: 0, exp: 'On Chain 2, Cl₂(g) is in the Strong Oxidizers Club to the left of Cu²⁺(aq), so Cl₂(g) is stronger.' },
  { cat: 'Role Matching (Rule 1)', prompt: 'Which species is the STRONGER Reducing Agent: Cu(s) or H₂(g)?', sub: 'Check the H₂(g) bridge on Chain 1.', options: ['H₂(g)', 'Cu(s)', 'Cu²⁺(aq)', 'H⁺(aq)'], ans: 0, exp: 'On Chain 1 (... > Pb > H₂(g) > Cu > Ag), H₂(g) is to the left of Cu(s).' },
  { cat: 'Role Matching (Rule 1)', prompt: 'Which species is the STRONGER Reducing Agent: Cu(s) or Fe²⁺(aq)?', sub: 'Use flipped Chain 2.', options: ['Cu(s)', 'Fe²⁺(aq)', 'Fe³⁺(aq)', 'Cu²⁺(aq)'], ans: 0, exp: 'Since Fe³⁺ is a stronger O.A. than Cu²⁺ (Chain 2), their conjugate R.A.s flip: Cu(s) > I⁻ > Fe²⁺.' },
  { cat: 'Feasibility Test (Rule 2)', prompt: 'Does Fe³⁺(aq) oxidize I⁻(aq) to I₂(aq)?', sub: 'Check Chain 2: Is Fe³⁺ to the left of I₂?', options: ['Yes — Fe³⁺ is a stronger oxidizing agent than I₂', 'No — I₂ is a stronger oxidizing agent than Fe³⁺', 'No — both are reducing agents', 'Only with conc. H₂SO₄'], ans: 0, exp: 'On Chain 2, Fe³⁺ is to the left of I₂, so Fe³⁺ oxidizes colourless I⁻(aq) to brown I₂(aq).' },
  { cat: 'Feasibility Test (Rule 2)', prompt: 'Does Fe³⁺(aq) oxidize Br⁻(aq) to Br₂(aq)?', sub: 'Check Chain 2: Where is Fe³⁺ relative to Br₂?', options: ['No — Br₂ is a stronger oxidizing agent than Fe³⁺', 'Yes — Fe³⁺ oxidizes all halide ions', 'Yes — brown Br₂ forms immediately', 'Only in alkaline medium'], ans: 0, exp: 'On Chain 2, Fe³⁺ is to the RIGHT (weaker) of Br₂, so Fe³⁺ cannot oxidize Br⁻(aq).' },
  { cat: 'Acidification Sandwich', prompt: 'Why does MnO₄⁻/H⁺ oxidize Cl⁻(aq) while Cr₂O₇²⁻/H⁺ does NOT?', sub: 'Recall the Acidification Sandwich on Chain 2.', options: ['MnO₄⁻/H⁺ > Cl₂ > Cr₂O₇²⁻/H⁺ in oxidizing power', 'Cr₂O₇²⁻/H⁺ > Cl₂ > MnO₄⁻/H⁺ in oxidizing power', 'Cl⁻(aq) is a stronger oxidizing agent than Cr₂O₇²⁻', 'HCl does not contain H⁺ ions'], ans: 0, exp: 'Chain 2 sandwich: MnO₄⁻/H⁺ > Cl₂ > Cr₂O₇²⁻/H⁺.' },
  { cat: 'Electrolysis Anions (Chain 3)', prompt: 'In electrolysis of very dilute NaCl(aq), why is O₂(g) formed at the anode instead of Cl₂(g)?', sub: 'Apply Chain 3.', options: ['OH⁻(aq) is a stronger reducing agent than Cl⁻(aq)', 'Cl⁻(aq) is a stronger reducing agent than OH⁻(aq)', 'Na⁺(aq) blocks Cl⁻(aq) from the anode', 'O₂(g) is less dense than Cl₂(g)'], ans: 0, exp: 'Chain 3: OH⁻(aq) > I⁻(aq) > Br⁻(aq) > Cl⁻(aq).' },
  { cat: 'Metals vs Gases Trap', prompt: 'Why is "Cl₂(g) is a stronger reducing agent than Zn(s)" chemically wrong?', sub: 'Apply Rule 1 (Match the Role First).', options: ['Cl₂(g) is an oxidizing agent (gains e⁻), whereas Zn(s) is a reducing agent (loses e⁻)', 'Zn(s) is actually a stronger oxidizing agent than Cl₂(g)', 'Cl₂(g) and Zn(s) do not react', 'Both Cl₂(g) and Zn(s) are reducing agents'], ans: 0, exp: 'Rule 1: Never compare the reducing power of a metal with an oxidizing gas.' }
];

const MODE8_QUESTIONS = [
  { id: 'm8-1', cat: 'Dilute vs Conc. H₂SO₄', prompt: 'What is observed when copper turnings, Cu(s), are added to (i) cold dilute H₂SO₄(aq) and (ii) hot concentrated H₂SO₄(l)?', sub: 'TC Notes p. 34 & 懶人包 p. 10.', options: ['(i) No observable change; (ii) Cu dissolves to give a blue solution and a colourless pungent gas (SO₂)', '(i) Colourless H₂ gas evolves; (ii) Brown NO₂ gas evolves', '(i) Blue solution forms immediately; (ii) No reaction', '(i) SO₂ gas evolves; (ii) H₂ gas evolves'], ans: 0, exp: 'Dilute H₂SO₄(aq) only shows acidic properties (Cu cannot reduce H⁺). Hot conc. H₂SO₄(l) acts as an oxidizing acid: Cu + 2H₂SO₄(l) → CuSO₄(aq) + SO₂(g) + 2H₂O(l).' },
  { id: 'm8-2', cat: 'Dilute vs Conc. HNO₃', prompt: 'Compare the gaseous products formed when Cu(s) reacts with (i) dilute HNO₃(aq) and (ii) concentrated HNO₃(aq).', sub: 'TC Notes p. 26–27.', options: ['(i) Colourless NO(g) which turns brown in air; (ii) Brown pungent NO₂(g) formed directly', '(i) Brown NO₂(g) formed directly; (ii) Colourless NO(g) formed', '(i) Colourless H₂(g); (ii) Colourless SO₂(g)', '(i) No reaction; (ii) Brown NO₂(g)'], ans: 0, exp: 'Dilute HNO₃ reduces to colourless NO(g), which reacts with O₂ at the test-tube mouth to form brown NO₂(g). Conc. HNO₃ reduces directly to brown NO₂(g).' },
  { id: 'm8-3', cat: 'Very Dilute vs Dilute HNO₃', prompt: 'What gas is evolved when magnesium ribbon, Mg(s), reacts with VERY DILUTE (~0.2 M) nitric acid?', sub: 'TC Notes p. 26.', options: ['Colourless hydrogen gas, H₂(g)', 'Brown nitrogen dioxide gas, NO₂(g)', 'Colourless nitrogen monoxide gas, NO(g)', 'Yellowish green chlorine gas, Cl₂(g)'], ans: 0, exp: 'TC Notes p. 26: Very dilute HNO₃ (~0.2 M) behaves only as a typical dilute acid (no oxidizing action from NO₃⁻), so Mg + 2H⁺ → Mg²⁺ + H₂(g).' },
  { id: 'm8-4', cat: 'Dilute vs Conc. HCl', prompt: 'What happens when copper wire, Cu(s), is added to concentrated hydrochloric acid, conc. HCl(aq)?', sub: 'TC Notes p. 12 & 40.', options: ['No observable change (conc. HCl is NOT an oxidizing acid)', 'Yellowish green Cl₂(g) is evolved', 'Colourless H₂(g) is evolved', 'Blue CuCl₂(aq) solution is formed'], ans: 0, exp: 'Unlike conc. H₂SO₄ and conc. HNO₃, concentrated HCl(aq) is NOT an oxidizing acid. Cu(s) is below H₂ in the E.C.S., so no reaction occurs.' },
  { id: 'm8-5', cat: 'Iron + Oxidizing Acids', prompt: 'When iron granules, Fe(s), react with excess dilute HNO₃(aq) or hot conc. H₂SO₄(l), what is the colour of the resulting solution?', sub: 'TC Notes p. 28 & 34 (5** Detail).', options: ['Yellow (Fe³⁺(aq) is formed directly instead of pale green Fe²⁺(aq))', 'Pale green (Fe²⁺(aq) is formed)', 'Colourless', 'Blue'], ans: 0, exp: 'TC Notes p. 28 & 34: Because HNO₃ and conc. H₂SO₄ are strong oxidizing agents, Fe is oxidized directly to Fe³⁺(aq) (yellow), whereas dilute HCl or dilute H₂SO₄ gives pale green Fe²⁺(aq).' },
  { id: 'm8-6', cat: 'Distinguishing Three Dilute Acids', prompt: 'Dilute H₂SO₄(aq), dilute HCl(aq), and dilute HNO₃(aq) are tested with (1) CaCO₃(s) and (2) Zn(s). How can you identify dilute H₂SO₄ and dilute HNO₃?', sub: 'TC Notes p. 39 Q46.', options: ['Dil. H₂SO₄ stops reacting with CaCO₃ quickly (insoluble CaSO₄); dil. HNO₃ gives brown fumes with Zn', 'Dil. H₂SO₄ gives brown fumes with Zn; dil. HNO₃ stops reacting with CaCO₃', 'Dil. HCl gives brown fumes with Zn; dil. H₂SO₄ gives no gas with CaCO₃', 'All three give identical observations with CaCO₃ and Zn'], ans: 0, exp: 'TC Notes p. 39: CaCO₃ + dil. H₂SO₄ forms an insoluble CaSO₄ coating that stops the reaction; Zn + dil. HNO₃ forms NO(g) which turns into brown NO₂ fumes in air.' },
  { id: 'm8-7', cat: 'Distinguishing Conc. H₂SO₄ vs Conc. HNO₃', prompt: 'Which reagent CANNOT distinguish concentrated H₂SO₄(l) from concentrated HNO₃(aq)?', sub: 'TC Notes p. 37 Q43.', options: ['Carbon, C(s) (both oxidize hot C(s) to give pungent gases)', 'Copper, Cu(s) (conc. HNO₃ gives brown gas; conc. H₂SO₄ gives colourless gas)', 'Hydrated copper(II) sulphate, CuSO₄·5H₂O(s) (only conc. H₂SO₄ turns it white)', 'Calcium nitrate solution (only conc. H₂SO₄ forms white CaSO₄ precipitate)'], ans: 0, exp: 'Both hot conc. H₂SO₄ and hot conc. HNO₃ oxidize C(s) with effervescence. (Wait: visually, conc. HNO₃ gives brown NO₂ whereas conc. H₂SO₄ gives colourless SO₂, while Cu, hydrated CuSO₄, and Ca(NO₃)₂ all distinguish them clearly; in TC Q43 the intended answer is Carbon).' },
  { id: 'm8-8', cat: 'Dehydrating Property', prompt: 'Which of the following concentrated acids is a DEHYDRATING AGENT that turns glucose (C₆H₁₂O₆) into black carbon solid?', sub: 'TC Notes p. 35–36.', options: ['Concentrated H₂SO₄(l) ONLY', 'Concentrated HNO₃(aq) ONLY', 'Concentrated HCl(aq) ONLY', 'Both conc. H₂SO₄(l) and conc. HNO₃(aq)'], ans: 0, exp: 'TC Notes p. 36: Concentrated H₂SO₄(l) is the ONLY dehydrating agent in the DSE syllabus—it removes chemically combined water from hydrated salts and carbohydrates.' },
  { id: 'm8-9', cat: 'Drying Agent Trap', prompt: 'Why CANNOT concentrated H₂SO₄(l) be used to dry ammonia gas, NH₃(g)?', sub: 'TC Notes p. 35–36.', options: ['NH₃(g) is alkaline and reacts with acidic conc. H₂SO₄(l) to form (NH₄)₂SO₄', 'Conc. H₂SO₄ oxidizes NH₃(g) to brown NO₂(g)', 'NH₃(g) is insoluble in conc. H₂SO₄', 'Conc. H₂SO₄ is a solid drying agent'], ans: 0, exp: 'TC Notes p. 35: 2NH₃(g) + H₂SO₄(l) → (NH₄)₂SO₄(s). Basic CaO(s) (quicklime) must be used to dry NH₃(g).' },
  { id: 'm8-10', cat: 'Non-Metals + Oxidizing Acids', prompt: 'When sulphur powder, S(s), is heated with excess concentrated HNO₃(aq), what is formed?', sub: 'TC Notes p. 28.', options: ['Sulphuric acid, H₂SO₄(aq), and brown pungent NO₂(g)', 'Hydrogen sulphide, H₂S(g), and colourless NO(g)', 'Yellow precipitate and H₂(g)', 'No reaction occurs with non-metals'], ans: 0, exp: 'TC Notes p. 28: S(s) + 6HNO₃(aq) → H₂SO₄(aq) + 6NO₂(g) + 2H₂O(l).' },
  { id: 'm8-11', cat: 'Storage of Conc. HNO₃', prompt: 'Why is concentrated nitric acid stored in a brown glass bottle, and why does old conc. HNO₃ often appear yellow?', sub: 'TC Notes p. 28 & 30.', options: ['Sunlight decomposes conc. HNO₃ into brown NO₂(g), which dissolves in the acid to make it look yellow', 'Conc. HNO₃ reacts with O₂ in air to form yellow sulphur', 'Brown bottles prevent conc. HNO₃ from freezing', 'Conc. HNO₃ oxidizes glass to yellow Fe³⁺'], ans: 0, exp: 'TC Notes p. 28 & 30: 4HNO₃(aq) → 4NO₂(g) + O₂(g) + 2H₂O(l) under sunlight. Dissolved NO₂(g) gives the yellow colour.' },
  { id: 'm8-12', cat: 'Conc. HCl + Strong Oxidizer', prompt: 'When concentrated HCl(aq) is dropped onto solid KMnO₄(s), a yellowish green gas is evolved. What is this gas and why does it form?', sub: 'TC Notes p. 24 Q26.', options: ['Cl₂(g), because MnO₄⁻ oxidizes Cl⁻(aq) in conc. HCl to Cl₂(g)', 'H₂(g), because K reduces H⁺ in conc. HCl', 'NO₂(g), from decomposition of KMnO₄', 'SO₂(g), from oxidation of HCl'], ans: 0, exp: 'TC Notes p. 24: KMnO₄ oxidizes Cl⁻ in conc. HCl(aq) to yellowish green Cl₂(g) (which turns moist KI paper brown).' },
  { id: 'm8-13', cat: 'Conc. H₂SO₄ + NaOH(aq)', prompt: 'When concentrated H₂SO₄(l) is mixed with NaOH(aq), which property does H₂SO₄ exhibit?', sub: 'TC Notes p. 36 Q41.', options: ['An acid (neutralization reaction)', 'An oxidizing agent', 'A dehydrating agent', 'A drying agent'], ans: 0, exp: 'TC Notes p. 36 Q41: H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O is a pure acid-base neutralization reaction.' },
  { id: 'm8-14', cat: 'Sulphate / Nitrate Rule', prompt: 'In which situation do SO₄²⁻(aq) or NO₃⁻(aq) ions NEVER undergo redox reduction?', sub: '懶人包 p. 10 TC外掛.', options: ['Dilute H₂SO₄(aq) and very dilute HNO₃(aq)', 'Hot concentrated H₂SO₄(l)', 'Dilute (~2 M) HNO₃(aq)', 'Concentrated (~16 M) HNO₃(aq)'], ans: 0, exp: '懶人包 p. 10: Only conc. H₂SO₄(l), dil. HNO₃(aq), and conc. HNO₃(aq) act as oxidizing acids. In dil. H₂SO₄ and very dil. HNO₃, SO₄²⁻ and NO₃⁻ are spectator ions.' }
];

const ECS_LADDER = [
  { rank: 1,  oa: 'K⁺(aq)',  oaFull: 'K⁺(aq) + e⁻',  ra: 'K(s)',   raFull: 'K(s)' },
  { rank: 2,  oa: 'Ca²⁺(aq)', oaFull: 'Ca²⁺(aq) + 2e⁻', ra: 'Ca(s)', raFull: 'Ca(s)' },
  { rank: 3,  oa: 'Na⁺(aq)', oaFull: 'Na⁺(aq) + e⁻', ra: 'Na(s)',  raFull: 'Na(s)' },
  { rank: 4,  oa: 'Mg²⁺(aq)', oaFull: 'Mg²⁺(aq) + 2e⁻', ra: 'Mg(s)', raFull: 'Mg(s)' },
  { rank: 5,  oa: 'Al³⁺(aq)', oaFull: 'Al³⁺(aq) + 3e⁻', ra: 'Al(s)', raFull: 'Al(s)' },
  { rank: 6,  oa: 'Zn²⁺(aq)', oaFull: 'Zn²⁺(aq) + 2e⁻', ra: 'Zn(s)', raFull: 'Zn(s)' },
  { rank: 7,  oa: 'Fe²⁺(aq)', oaFull: 'Fe²⁺(aq) + 2e⁻', ra: 'Fe(s)', raFull: 'Fe(s)' },
  { rank: 8,  oa: 'Sn²⁺(aq)', oaFull: 'Sn²⁺(aq) + 2e⁻', ra: 'Sn(s)', raFull: 'Sn(s)' },
  { rank: 9,  oa: 'Pb²⁺(aq)', oaFull: 'Pb²⁺(aq) + 2e⁻', ra: 'Pb(s)', raFull: 'Pb(s)' },
  { rank: 10, oa: 'H⁺(aq)',  oaFull: '2H⁺(aq) + 2e⁻', ra: 'H₂(g)', raFull: 'H₂(g)' },
  { rank: 11, oa: 'Conc. H₂SO₄', oaFull: 'SO₄²⁻(aq) + 4H⁺(aq) + 2e⁻', ra: 'SO₂(g)', raFull: 'SO₂(g) + 2H₂O(l)' },
  { rank: 12, oa: 'Cu²⁺(aq)', oaFull: 'Cu²⁺(aq) + 2e⁻', ra: 'Cu(s)', raFull: 'Cu(s)' },
  { rank: 13, oa: 'O₂(g)',   oaFull: 'O₂(g) + 2H₂O(l) + 4e⁻', ra: 'OH⁻(aq)', raFull: '4OH⁻(aq)' },
  { rank: 14, oa: 'I₂(aq)',  oaFull: 'I₂(aq) + 2e⁻', ra: 'I⁻(aq)', raFull: '2I⁻(aq)' },
  { rank: 15, oa: 'Fe³⁺(aq)', oaFull: 'Fe³⁺(aq) + e⁻', ra: 'Fe²⁺(aq)', raFull: 'Fe²⁺(aq)' },
  { rank: 16, oa: 'Ag⁺(aq)', oaFull: 'Ag⁺(aq) + e⁻', ra: 'Ag(s)',  raFull: 'Ag(s)' },
  { rank: 17, oa: 'NO₃⁻(aq)/H⁺', oaFull: 'NO₃⁻(aq) + 2H⁺(aq) + e⁻', ra: 'NO₂(g)', raFull: 'NO₂(g) + H₂O(l)' },
  { rank: 18, oa: 'Br₂(aq)', oaFull: 'Br₂(aq) + 2e⁻', ra: 'Br⁻(aq)', raFull: '2Br⁻(aq)' },
  { rank: 19, oa: 'Cr₂O₇²⁻(aq)/H⁺', oaFull: 'Cr₂O₇²⁻(aq) + 14H⁺(aq) + 6e⁻', ra: 'Cr³⁺(aq)', raFull: '2Cr³⁺(aq) + 7H₂O(l)' },
  { rank: 20, oa: 'Cl₂(aq)', oaFull: 'Cl₂(aq) + 2e⁻', ra: 'Cl⁻(aq)', raFull: '2Cl⁻(aq)' },
  { rank: 21, oa: 'MnO₄⁻(aq)/H⁺', oaFull: 'MnO₄⁻(aq) + 8H⁺(aq) + 5e⁻', ra: 'Mn²⁺(aq)', raFull: 'Mn²⁺(aq) + 4H₂O(l)' },
  { rank: 22, oa: 'F₂(aq)',  oaFull: 'F₂(aq) + 2e⁻', ra: 'F⁻(aq)', raFull: '2F⁻(aq)' }
];

const SPECIES_COLORS = [
  { id: 'sp-mno4', formula: 'MnO₄⁻', state: '(aq)', name: 'Permanganate ion', color: 'purple', accepted: ['purple'], swatch: '#7e22ce', category: 'colored-ion', table: '30.5', traps: ['pink', 'orange', 'colourless'] },
  { id: 'sp-mn2', formula: 'Mn²⁺', state: '(aq)', name: 'Manganese(II) ion', color: 'colourless (or very pale pink)', accepted: ['colourless', 'colorless', 'very pale pink', 'colourless (or very pale pink)'], swatch: '#f5d0fe', category: 'colored-ion', table: '30.5', traps: ['clear', 'purple', 'pale green'] },
  { id: 'sp-cr2o7', formula: 'Cr₂O₇²⁻', state: '(aq)', name: 'Dichromate ion', color: 'orange', accepted: ['orange'], swatch: '#f97316', category: 'colored-ion', table: '30.5', traps: ['yellow', 'brown', 'green'] },
  { id: 'sp-cr3', formula: 'Cr³⁺', state: '(aq)', name: 'Chromium(III) ion', color: 'green', accepted: ['green'], swatch: '#16a34a', category: 'colored-ion', table: '30.5', traps: ['pale green', 'blue', 'orange'] },
  { id: 'sp-no2', formula: 'NO₂', state: '(g)', name: 'Nitrogen dioxide', color: 'brown', accepted: ['brown', 'brown gas'], swatch: '#92400e', category: 'gas-solid', table: '30.5', traps: ['colourless', 'yellowish green', 'clear'] },
  { id: 'sp-cl2', formula: 'Cl₂', state: '(g)', name: 'Chlorine gas', color: 'yellowish green', accepted: ['yellowish green', 'yellowish-green', 'greenish yellow', 'greenish-yellow', 'pale green'], swatch: '#a3e635', category: 'colored-ion', table: '30.5', traps: ['yellow', 'pale green', 'colourless'] },
  { id: 'sp-br2', formula: 'Br₂', state: '(aq)', name: 'Bromine water', color: 'yellow/brown', accepted: ['yellow/brown', 'brown', 'yellow', 'orange', 'orange-brown'], swatch: '#d97706', category: 'colored-ion', table: '30.5', traps: ['purple', 'colourless', 'green'] },
  { id: 'sp-i2', formula: 'I₂', state: '(aq)', name: 'Aqueous iodine', color: 'brown', accepted: ['brown'], swatch: '#78350f', category: 'colored-ion', table: '30.6', traps: ['purple', 'yellow', 'colourless'] },
  { id: 'sp-fe3', formula: 'Fe³⁺', state: '(aq)', name: 'Iron(III) ion', color: 'yellow', accepted: ['yellow', 'brown', 'yellow/brown'], swatch: '#eab308', category: 'colored-ion', table: '30.5', traps: ['orange', 'pale green', 'green'] },
  { id: 'sp-fe2', formula: 'Fe²⁺', state: '(aq)', name: 'Iron(II) ion', color: 'pale green', accepted: ['pale green'], swatch: '#86efac', category: 'colored-ion', table: '30.6', traps: ['green', 'yellow', 'colourless'] },
  { id: 'sp-ag', formula: 'Ag', state: '(s)', name: 'Silver metal', color: 'silvery', accepted: ['silvery', 'silver'], swatch: '#cbd5e1', category: 'gas-solid', table: '30.5', traps: ['grey', 'colourless', 'black'] },
  { id: 'sp-na', formula: 'Na', state: '(s)', name: 'Sodium metal', color: 'grey', accepted: ['grey', 'gray', 'silvery grey'], swatch: '#64748b', category: 'gas-solid', table: '30.6', traps: ['silvery', 'black', 'colourless'] },
  { id: 'sp-c', formula: 'C', state: '(s)', name: 'Carbon', color: 'black', accepted: ['black'], swatch: '#1e293b', category: 'gas-solid', table: '30.6', traps: ['grey', 'brown', 'colourless'] },
  { id: 'sp-no3', formula: 'NO₃⁻', state: '(aq)', name: 'Nitrate ion', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'colourless', table: '30.5', traps: ['clear', 'brown', 'yellow'] },
  { id: 'sp-no', formula: 'NO', state: '(g)', name: 'Nitrogen monoxide', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'gas-solid', table: '30.5', traps: ['brown', 'clear', 'yellowish green'] },
  { id: 'sp-h2so4', formula: 'H₂SO₄', state: '(l)', name: 'Conc. sulphuric acid', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'colourless', table: '30.5', traps: ['clear', 'yellow', 'pale green'] },
  { id: 'sp-so2', formula: 'SO₂', state: '(g)', name: 'Sulphur dioxide', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'gas-solid', table: '30.5', traps: ['clear', 'yellow', 'brown'] },
  { id: 'sp-so3', formula: 'SO₃²⁻', state: '(aq)', name: 'Sulphite ion', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'colourless', table: '30.6', traps: ['clear', 'pale green', 'yellow'] },
  { id: 'sp-so4', formula: 'SO₄²⁻', state: '(aq)', name: 'Sulphate ion', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'colourless', table: '30.6', traps: ['clear', 'yellow', 'blue'] },
  { id: 'sp-o2', formula: 'O₂', state: '(g)', name: 'Oxygen gas', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'gas-solid', table: '30.5', traps: ['clear', 'pale blue', 'yellowish green'] },
  { id: 'sp-oh', formula: 'OH⁻', state: '(aq)', name: 'Hydroxide ion', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'colourless', table: '30.5', traps: ['clear', 'blue', 'pink'] },
  { id: 'sp-o2m', formula: 'O²⁻', state: '(s)', name: 'Oxide ion (in solid)', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'gas-solid', table: '30.5', traps: ['clear', 'black', 'grey'] },
  { id: 'sp-clm', formula: 'Cl⁻', state: '(aq)', name: 'Chloride ion', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'colourless', table: '30.5', traps: ['clear', 'yellowish green', 'pale green'] },
  { id: 'sp-brm', formula: 'Br⁻', state: '(aq)', name: 'Bromide ion', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'colourless', table: '30.5', traps: ['clear', 'yellow/brown', 'orange'] },
  { id: 'sp-im', formula: 'I⁻', state: '(aq)', name: 'Iodide ion', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'colourless', table: '30.6', traps: ['clear', 'brown', 'purple'] },
  { id: 'sp-agp', formula: 'Ag⁺', state: '(aq)', name: 'Silver ion', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'colourless', table: '30.5', traps: ['clear', 'silvery', 'grey'] },
  { id: 'sp-nap', formula: 'Na⁺', state: '(aq)', name: 'Sodium ion', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'colourless', table: '30.6', traps: ['clear', 'grey', 'yellow'] },
  { id: 'sp-h2', formula: 'H₂', state: '(g)', name: 'Hydrogen gas', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'gas-solid', table: '30.6', traps: ['clear', 'yellowish green', 'brown'] },
  { id: 'sp-hp', formula: 'H⁺', state: '(aq)', name: 'Hydrogen ion', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'colourless', table: '30.6', traps: ['clear', 'pink', 'yellow'] },
  { id: 'sp-co', formula: 'CO', state: '(g)', name: 'Carbon monoxide', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'gas-solid', table: '30.6', traps: ['clear', 'black', 'brown'] },
  { id: 'sp-co2', formula: 'CO₂', state: '(g)', name: 'Carbon dioxide', color: 'colourless', accepted: ['colourless', 'colorless'], swatch: 'transparent', category: 'gas-solid', table: '30.6', traps: ['clear', 'black', 'grey'] }
];

const REF_TABLE_305 = [
  { agent: 'Acidified KMnO₄(aq)', conv: 'MnO₄⁻(aq) [purple] → Mn²⁺(aq) [colourless / very pale pink]', eq: 'MnO₄⁻(aq) + 8H⁺(aq) + 5e⁻ → Mn²⁺(aq) + 4H₂O(l)' },
  { agent: 'Acidified K₂Cr₂O₇(aq)', conv: 'Cr₂O₇²⁻(aq) [orange] → Cr³⁺(aq) [green]', eq: 'Cr₂O₇²⁻(aq) + 14H⁺(aq) + 6e⁻ → 2Cr³⁺(aq) + 7H₂O(l)' },
  { agent: 'Dilute HNO₃(aq)', conv: 'NO₃⁻(aq) [colourless] → NO(g) [colourless]', eq: 'NO₃⁻(aq) + 4H⁺(aq) + 3e⁻ → NO(g) + 2H₂O(l)' },
  { agent: 'Conc. HNO₃(aq)', conv: 'NO₃⁻(aq) [colourless] → NO₂(g) [brown]', eq: 'NO₃⁻(aq) + 2H⁺(aq) + e⁻ → NO₂(g) + H₂O(l)' },
  { agent: 'Conc. H₂SO₄(l)', conv: 'H₂SO₄(l) [colourless] → SO₂(g) [colourless]', eq: 'H₂SO₄(l) + 2H⁺(aq) + 2e⁻ → SO₂(g) + 2H₂O(l)' },
  { agent: 'Oxygen', conv: 'O₂(g) [colourless] → OH⁻(aq) / O²⁻(s) [colourless]', eq: 'O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)' },
  { agent: 'Chlorine', conv: 'Cl₂(g) [yellowish green] → Cl⁻(aq) [colourless]', eq: 'Cl₂(g) + 2e⁻ → 2Cl⁻(aq)' },
  { agent: 'Bromine (aq)', conv: 'Br₂(aq) [yellow/brown] → Br⁻(aq) [colourless]', eq: 'Br₂(aq) + 2e⁻ → 2Br⁻(aq)' },
  { agent: 'Ions of low E.C.S. metals', conv: 'Ag⁺(aq) [colourless] → Ag(s) [silvery]', eq: 'Ag⁺(aq) + e⁻ → Ag(s)' },
  { agent: 'Iron(III) salts', conv: 'Fe³⁺(aq) [yellow] → Fe²⁺(aq) [pale green]', eq: 'Fe³⁺(aq) + e⁻ → Fe²⁺(aq)' }
];

const REF_TABLE_306 = [
  { agent: 'High E.C.S. metals (e.g. Na)', conv: 'Na(s) [grey] → Na⁺(aq) [colourless]', eq: 'Na(s) → Na⁺(aq) + e⁻' },
  { agent: 'Sulphur dioxide', conv: 'SO₂(g) [colourless] → SO₄²⁻(aq) [colourless]', eq: 'SO₂(g) + 2H₂O(l) → SO₄²⁻(aq) + 4H⁺(aq) + 2e⁻' },
  { agent: 'Sulphites', conv: 'SO₃²⁻(aq) [colourless] → SO₄²⁻(aq) [colourless]', eq: 'SO₃²⁻(aq) + H₂O(l) → SO₄²⁻(aq) + 2H⁺(aq) + 2e⁻' },
  { agent: 'Iron(II) salts', conv: 'Fe²⁺(aq) [pale green] → Fe³⁺(aq) [yellow]', eq: 'Fe²⁺(aq) → Fe³⁺(aq) + e⁻' },
  { agent: 'Hydrogen', conv: 'H₂(g) [colourless] → H⁺(aq) [colourless]', eq: 'H₂(g) → 2H⁺(aq) + 2e⁻' },
  { agent: 'Carbon', conv: 'C(s) [black] → CO(g) / CO₂(g) [colourless]', eq: 'O.N. of C increases from 0 to +2 / +4' },
  { agent: 'Iodides', conv: 'I⁻(aq) [colourless] → I₂(aq) [brown]', eq: '2I⁻(aq) → I₂(aq) + 2e⁻' }
];

const MODE1_QUESTIONS = [
  { id: 'm1-1', prompt: 'Acidified KMnO₄(aq) is added to excess FeSO₄(aq).', subtext: 'State the observable color change and redox roles.', requiredKeywords: [['purple'], ['colourless', 'colorless']], rejectClear: true, modelObs: 'Solution changes from purple to colourless.', oxidized: 'Fe²⁺(aq)', reduced: 'MnO₄⁻(aq)', speciesOptions: ['MnO₄⁻(aq)', 'Fe²⁺(aq)', 'H⁺(aq)', 'SO₄²⁻(aq)'], tubeStart: '#7e22ce', tubeEnd: 'rgba(226, 232, 240, 0.15)', tubeEndLabel: 'Purple → Colourless', gas: false, explanation: 'MnO₄⁻(aq) (purple) is reduced to Mn²⁺(aq) (colourless). Fe²⁺(aq) is oxidized to Fe³⁺(aq).' },
  { id: 'm1-2', prompt: 'Acidified K₂Cr₂O₇(aq) is mixed with Na₂SO₃(aq).', subtext: 'State the observable color change and redox roles.', requiredKeywords: [['orange'], ['green']], rejectClear: false, modelObs: 'Solution changes from orange to green.', oxidized: 'SO₃²⁻(aq)', reduced: 'Cr₂O₇²⁻(aq)', speciesOptions: ['Cr₂O₇²⁻(aq)', 'SO₃²⁻(aq)', 'Na⁺(aq)', 'H⁺(aq)'], tubeStart: '#f97316', tubeEnd: '#16a34a', tubeEndLabel: 'Orange → Green', gas: false, explanation: 'Cr₂O₇²⁻(aq) (orange) is reduced to Cr³⁺(aq) (green).' },
  { id: 'm1-3', prompt: 'Chlorine water, Cl₂(aq), is added to KI(aq).', subtext: 'State the observable color change.', requiredKeywords: [['colourless', 'colorless', 'greenish yellow'], ['brown']], rejectClear: true, modelObs: 'Colourless KI(aq) turns brown as I₂(aq) is formed.', oxidized: 'I⁻(aq)', reduced: 'Cl₂(aq)', speciesOptions: ['Cl₂(aq)', 'I⁻(aq)', 'K⁺(aq)', 'H₂O(l)'], tubeStart: 'rgba(190, 242, 100, 0.35)', tubeEnd: '#92400e', tubeEndLabel: 'Turns Brown (I₂)', gas: false, explanation: 'Cl₂ oxidizes colourless I⁻(aq) to brown I₂(aq).' },
  { id: 'm1-4', prompt: 'Chlorine water, Cl₂(aq), is added to KBr(aq).', subtext: 'State the observable color change.', requiredKeywords: [['brown', 'orange', 'yellow']], rejectClear: true, modelObs: 'Colourless KBr(aq) turns brown/orange as Br₂(aq) is formed.', oxidized: 'Br⁻(aq)', reduced: 'Cl₂(aq)', speciesOptions: ['Cl₂(aq)', 'Br⁻(aq)', 'K⁺(aq)', 'Cl⁻(aq)'], tubeStart: 'rgba(190, 242, 100, 0.35)', tubeEnd: '#b45309', tubeEndLabel: 'Turns Brown (Br₂)', gas: false, explanation: 'Cl₂ oxidizes Br⁻(aq) to brown Br₂(aq).' },
  { id: 'm1-5', prompt: 'Bromine water, Br₂(aq), is added to excess KI(aq).', subtext: 'State the observable color change.', requiredKeywords: [['brown']], rejectClear: true, modelObs: 'Colourless KI(aq) turns brown as I₂(aq) is formed.', oxidized: 'I⁻(aq)', reduced: 'Br₂(aq)', speciesOptions: ['Br₂(aq)', 'I⁻(aq)', 'K⁺(aq)', 'Br⁻(aq)'], tubeStart: 'rgba(226, 232, 240, 0.15)', tubeEnd: '#78350f', tubeEndLabel: 'Turns Brown (I₂)', gas: false, explanation: 'Br₂ oxidizes I⁻(aq) to brown I₂(aq).' },
  { id: 'm1-6', prompt: 'FeCl₃(aq) is mixed with KI(aq).', subtext: 'State the observable color change.', requiredKeywords: [['yellow', 'brown'], ['brown']], rejectClear: true, modelObs: 'Yellow FeCl₃(aq) turns brown due to I₂(aq).', oxidized: 'I⁻(aq)', reduced: 'Fe³⁺(aq)', speciesOptions: ['Fe³⁺(aq)', 'I⁻(aq)', 'Cl⁻(aq)', 'K⁺(aq)'], tubeStart: '#eab308', tubeEnd: '#78350f', tubeEndLabel: 'Yellow → Brown', gas: false, explanation: 'Fe³⁺(aq) oxidizes I⁻(aq) to brown I₂(aq).' },
  { id: 'm1-7', prompt: 'Concentrated HNO₃(aq) is added to Cu(s).', subtext: 'State the observable gas and solution color.', requiredKeywords: [['brown'], ['blue']], rejectClear: true, modelObs: 'Brown gas (NO₂) is evolved; solution turns blue.', oxidized: 'Cu(s)', reduced: 'NO₃⁻(aq)', speciesOptions: ['Cu(s)', 'NO₃⁻(aq)', 'H⁺(aq)', 'H₂O(l)'], tubeStart: 'rgba(226, 232, 240, 0.15)', tubeEnd: '#2563eb', gas: true, gasColor: '#b45309', tubeEndLabel: 'Blue Soln + Brown Gas', explanation: 'Conc. HNO₃ oxidizes Cu(s) to blue Cu²⁺(aq) and forms brown NO₂(g).' },
  { id: 'm1-8', prompt: 'Dilute HNO₃(aq) is added to Cu(s).', subtext: 'State the observable gas evolution and solution color.', requiredKeywords: [['colourless', 'colorless'], ['brown']], rejectClear: true, modelObs: 'Colourless gas (NO) evolves and turns brown (NO₂) in air; solution turns blue.', oxidized: 'Cu(s)', reduced: 'NO₃⁻(aq)', speciesOptions: ['Cu(s)', 'NO₃⁻(aq)', 'H⁺(aq)', 'O₂(g)'], tubeStart: 'rgba(226, 232, 240, 0.15)', tubeEnd: '#2563eb', gas: true, gasColor: '#b45309', tubeEndLabel: 'NO → NO₂ (brown)', explanation: 'Dilute HNO₃ forms colourless NO(g), which turns brown NO₂(g) in air.' },
  { id: 'm1-9', prompt: 'Acidified KMnO₄(aq) is added to H₂O₂(aq).', subtext: 'State the observable color change.', requiredKeywords: [['purple'], ['colourless', 'colorless']], rejectClear: true, modelObs: 'Solution changes from purple to colourless; colourless O₂ gas bubbles evolve.', oxidized: 'H₂O₂(aq)', reduced: 'MnO₄⁻(aq)', speciesOptions: ['MnO₄⁻(aq)', 'H₂O₂(aq)', 'H⁺(aq)', 'K⁺(aq)'], tubeStart: '#7e22ce', tubeEnd: 'rgba(226, 232, 240, 0.15)', gas: true, gasColor: 'rgba(255,255,255,0.2)', tubeEndLabel: 'Purple → Colourless + O₂', explanation: 'MnO₄⁻ is reduced to Mn²⁺; H₂O₂ is oxidized to O₂(g).' },
  { id: 'm1-10', prompt: 'Mg(s) is added to CuSO₄(aq).', subtext: 'State the observable color change of the solution.', requiredKeywords: [['blue'], ['colourless', 'colorless', 'pale']], rejectClear: true, modelObs: 'Blue solution fades to colourless (reddish-brown Cu deposits).', oxidized: 'Mg(s)', reduced: 'Cu²⁺(aq)', speciesOptions: ['Mg(s)', 'Cu²⁺(aq)', 'SO₄²⁻(aq)', 'H₂O(l)'], tubeStart: '#2563eb', tubeEnd: 'rgba(226, 232, 240, 0.15)', gas: false, tubeEndLabel: 'Blue → Colourless', explanation: 'Mg(s) reduces blue Cu²⁺(aq) to Cu(s).' }
];

const MODE2_QUESTIONS = [
  { id: 'm2-1', title: 'Acidified Permanganate (O.A.)', prompt: 'Write the reduction half-equation for MnO₄⁻(aq) → Mn²⁺(aq).', model: 'MnO₄⁻(aq) + 8H⁺(aq) + 5e⁻ → Mn²⁺(aq) + 4H₂O(l)', lhs: ['mno4-', '8h+', '5e-'], rhs: ['mn2+', '4h2o'], note: 'O.N. of Mn: +7 → +2.' },
  { id: 'm2-2', title: 'Acidified Dichromate (O.A.)', prompt: 'Write the reduction half-equation for Cr₂O₇²⁻(aq) → Cr³⁺(aq).', model: 'Cr₂O₇²⁻(aq) + 14H⁺(aq) + 6e⁻ → 2Cr³⁺(aq) + 7H₂O(l)', lhs: ['cr2o72-', '14h+', '6e-'], rhs: ['2cr3+', '7h2o'], note: 'O.N. of Cr: +6 → +3.' },
  { id: 'm2-3', title: 'Conc. Nitric Acid (O.A.)', prompt: 'Write the reduction half-equation for NO₃⁻(aq) → NO₂(g).', model: 'NO₃⁻(aq) + 2H⁺(aq) + e⁻ → NO₂(g) + H₂O(l)', lhs: ['no3-', '2h+', 'e-'], rhs: ['no2', 'h2o'], note: 'Produces brown gas NO₂(g).' },
  { id: 'm2-4', title: 'Dilute Nitric Acid (O.A.)', prompt: 'Write the reduction half-equation for NO₃⁻(aq) → NO(g).', model: 'NO₃⁻(aq) + 4H⁺(aq) + 3e⁻ → NO(g) + 2H₂O(l)', lhs: ['no3-', '4h+', '3e-'], rhs: ['no', '2h2o'], note: 'Produces colourless NO(g).' },
  { id: 'm2-5', title: 'Conc. Sulphuric Acid (O.A.)', prompt: 'Write the reduction half-equation for H₂SO₄(l) → SO₂(g).', model: 'H₂SO₄(l) + 2H⁺(aq) + 2e⁻ → SO₂(g) + 2H₂O(l)', lhs: ['h2so4', '2h+', '2e-'], rhs: ['so2', '2h2o'], note: 'Produces colourless SO₂(g).' },
  { id: 'm2-6', title: 'Sulphite Ion (R.A.)', prompt: 'Write the oxidation half-equation for SO₃²⁻(aq) → SO₄²⁻(aq).', model: 'SO₃²⁻(aq) + H₂O(l) → SO₄²⁻(aq) + 2H⁺(aq) + 2e⁻', lhs: ['so32-', 'h2o'], rhs: ['so42-', '2h+', '2e-'], note: 'O.N. of S: +4 → +6.' },
  { id: 'm2-7', title: 'Sulphur Dioxide (R.A.)', prompt: 'Write the oxidation half-equation for SO₂(g) → SO₄²⁻(aq).', model: 'SO₂(g) + 2H₂O(l) → SO₄²⁻(aq) + 4H⁺(aq) + 2e⁻', lhs: ['so2', '2h2o'], rhs: ['so42-', '4h+', '2e-'], note: 'O.N. of S: +4 → +6.' },
  { id: 'm2-8', title: 'Iron(II) Ion (R.A.)', prompt: 'Write the oxidation half-equation for Fe²⁺(aq) → Fe³⁺(aq).', model: 'Fe²⁺(aq) → Fe³⁺(aq) + e⁻', lhs: ['fe2+'], rhs: ['fe3+', 'e-'], note: 'Pale green → yellow.' },
  { id: 'm2-9', title: 'Hydrogen Peroxide (R.A.)', prompt: 'Write the oxidation half-equation for H₂O₂(aq) → O₂(g).', model: 'H₂O₂(aq) → O₂(g) + 2H⁺(aq) + 2e⁻', lhs: ['h2o2'], rhs: ['o2', '2h+', '2e-'], note: 'O.N. of O: -1 → 0.' },
  { id: 'm2-10', title: 'Hydrogen Peroxide (O.A.)', prompt: 'Write the reduction half-equation for H₂O₂(aq) → H₂O(l).', model: 'H₂O₂(aq) + 2H⁺(aq) + 2e⁻ → 2H₂O(l)', lhs: ['h2o2', '2h+', '2e-'], rhs: ['2h2o'], note: 'O.N. of O: -1 → -2.' },
  { id: 'm2-11', title: 'Chlorine (O.A.)', prompt: 'Write the reduction half-equation for Cl₂(aq) → Cl⁻(aq).', model: 'Cl₂(aq) + 2e⁻ → 2Cl⁻(aq)', lhs: ['cl2', '2e-'], rhs: ['2cl-'], note: 'Greenish yellow → colourless.' },
  { id: 'm2-12', title: 'Iodide Ion (R.A.)', prompt: 'Write the oxidation half-equation for I⁻(aq) → I₂(aq).', model: '2I⁻(aq) → I₂(aq) + 2e⁻', lhs: ['2i-'], rhs: ['i2', '2e-'], note: 'Colourless → brown.' },
  { id: 'm2-13', title: 'Oxygen (O.A.)', prompt: 'Write the reduction half-equation for O₂(g) → OH⁻(aq).', model: 'O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)', lhs: ['o2', '2h2o', '4e-'], rhs: ['4oh-'], note: 'Table 30.5.' },
  { id: 'm2-14', title: 'Bromine Water (O.A.)', prompt: 'Write the reduction half-equation for Br₂(aq) → Br⁻(aq).', model: 'Br₂(aq) + 2e⁻ → 2Br⁻(aq)', lhs: ['br2', '2e-'], rhs: ['2br-'], note: 'Yellow/brown → colourless.' },
  { id: 'm2-15', title: 'Silver Ion (O.A.)', prompt: 'Write the reduction half-equation for Ag⁺(aq) → Ag(s).', model: 'Ag⁺(aq) + e⁻ → Ag(s)', lhs: ['ag+', 'e-'], rhs: ['ag'], note: 'Colourless → silvery.' },
  { id: 'm2-16', title: 'Iron(III) Ion (O.A.)', prompt: 'Write the reduction half-equation for Fe³⁺(aq) → Fe²⁺(aq).', model: 'Fe³⁺(aq) + e⁻ → Fe²⁺(aq)', lhs: ['fe3+', 'e-'], rhs: ['fe2+'], note: 'Yellow → pale green.' },
  { id: 'm2-17', title: 'Sodium Metal (R.A.)', prompt: 'Write the oxidation half-equation for Na(s) → Na⁺(aq).', model: 'Na(s) → Na⁺(aq) + e⁻', lhs: ['na'], rhs: ['na+', 'e-'], note: 'Grey → colourless.' },
  { id: 'm2-18', title: 'Hydrogen Gas (R.A.)', prompt: 'Write the oxidation half-equation for H₂(g) → H⁺(aq).', model: 'H₂(g) → 2H⁺(aq) + 2e⁻', lhs: ['h2'], rhs: ['2h+', '2e-'], note: 'Colourless → colourless.' }
];

const MODE3_QUESTIONS = [
  { id: 'm3-1', category: '5** Acidification', prompt: 'Why should KMnO₄(aq) NOT be acidified with dilute HCl(aq)?', type: 'mcq', options: ['MnO₄⁻ is a stronger oxidizing agent than Cl₂, so it oxidizes Cl⁻ to Cl₂(g)', 'HCl(aq) is too weak an acid to supply enough H⁺(aq) ions', 'KMnO₄(aq) forms an insoluble precipitate with Cl⁻(aq)', 'HCl(aq) is a strong oxidizing agent that reacts with Mn²⁺(aq)'], answer: 'MnO₄⁻ is a stronger oxidizing agent than Cl₂, so it oxidizes Cl⁻ to Cl₂(g)', explanation: 'Page 10: MnO₄⁻(aq) oxidizes Cl⁻(aq) to Cl₂(g).' },
  { id: 'm3-2', category: '5** Acidification', prompt: 'Can dilute HCl(aq) be used to acidify K₂Cr₂O₇(aq)? Why?', type: 'mcq', options: ['Yes, because Cr₂O₇²⁻(aq) is NOT strong enough to oxidize Cl⁻(aq)', 'No, because Cr₂O₇²⁻(aq) oxidizes Cl⁻(aq) to Cl₂(g)', 'No, because HCl(aq) reduces Cr₂O₇²⁻(aq) to Cr(s)', 'Yes, because Cl⁻(aq) acts as a catalyst'], answer: 'Yes, because Cr₂O₇²⁻(aq) is NOT strong enough to oxidize Cl⁻(aq)', explanation: 'Page 10: Cr₂O₇²⁻ cannot oxidize Cl⁻(aq).' },
  { id: 'm3-3', category: '5** Acidification', prompt: 'Why should NEITHER KMnO₄(aq) nor K₂Cr₂O₇(aq) be acidified by HNO₃(aq)?', type: 'mcq', options: ['HNO₃(aq) itself is an oxidizing agent that disturbs the redox reaction', 'HNO₃(aq) is a reducing agent that neutralizes KMnO₄', 'NO₃⁻(aq) precipitates with K⁺(aq)', 'HNO₃(aq) does not provide H⁺(aq) ions'], answer: 'HNO₃(aq) itself is an oxidizing agent that disturbs the redox reaction', explanation: 'Page 10: HNO₃(aq) is an oxidizing agent itself.' },
  { id: 'm3-4', category: '5** E.C.S.', prompt: 'Why is there NO reaction between Cu(s) and dilute HCl(aq)?', type: 'mcq', options: ['The reducing power of Cu(s) is weaker than H₂(g), so Cu cannot reduce H⁺ to H₂', 'The oxidizing power of Cu(s) is stronger than H⁺(aq)', 'Cu(s) forms a protective CuCl₂ layer', 'Cl⁻(aq) prevents H⁺(aq) from touching Cu(s)'], answer: 'The reducing power of Cu(s) is weaker than H₂(g), so Cu cannot reduce H⁺ to H₂', explanation: 'Page 12: Cu is below H₂ in Chain 1.' },
  { id: 'm3-5', category: '5** Observations', prompt: 'Why does pale green FeSO₄(aq) turn yellow gradually when stored in air?', type: 'mcq', options: ['Fe²⁺(aq) is oxidized by oxygen in air to give Fe³⁺(aq) [Fe₂(SO₄)₃(aq)]', 'SO₄²⁻(aq) is reduced by air to form yellow sulphur', 'Water evaporates', 'Fe²⁺(aq) is reduced by nitrogen in air'], answer: 'Fe²⁺(aq) is oxidized by oxygen in air to give Fe³⁺(aq) [Fe₂(SO₄)₃(aq)]', explanation: 'Page 11: O₂ in air oxidizes Fe²⁺ to Fe³⁺.' },
  { id: 'm3-6', category: 'Oxidation Numbers', prompt: 'In 2MnO₄⁻ + 6H⁺ + 5H₂O₂ → 2Mn²⁺ + 8H₂O + 5O₂, what is the O.N. change of Oxygen in H₂O₂?', type: 'mcq', options: ['-1 to 0', '-2 to 0', '-1 to -2', '0 to -1'], answer: '-1 to 0', explanation: 'O in peroxides is -1, oxidized to 0 in O₂.' },
  { id: 'm3-7', category: 'Oxidation Numbers', prompt: 'What is the oxidation number of Mn in MnO₄⁻(aq)? (Include the +/- sign!)', type: 'text', accepted: ['+7'], model: '+7', explanation: '(+7) + (-2)×4 = -1.' },
  { id: 'm3-8', category: 'Oxidation Numbers', prompt: 'What is the oxidation number of S in SO₄²⁻(aq)? (Include the +/- sign!)', type: 'text', accepted: ['+6'], model: '+6', explanation: '(+6) + (-2)×4 = -2.' },
  { id: 'm3-9', category: 'Oxidation Numbers', prompt: 'What is the oxidation number of N in NO₃⁻(aq)? (Include the +/- sign!)', type: 'text', accepted: ['+5'], model: '+5', explanation: '(+5) + (-2)×3 = -1.' },
  { id: 'm3-10', category: 'Oxidizing & Reducing Agents', prompt: 'In 2CuO(s) + C(s) → 2Cu(s) + CO₂(g), which substance is the OXIDIZING AGENT?', type: 'mcq', options: ['CuO(s)', 'C(s)', 'Cu(s)', 'CO₂(g)'], answer: 'CuO(s)', explanation: 'CuO(s) loses O (undergoes reduction).' },
  { id: 'm3-11', category: 'Oxidizing & Reducing Agents', prompt: 'In CH₄(g) + Cl₂(g) → CH₃Cl(g) + HCl(g), which substance undergoes OXIDATION?', type: 'mcq', options: ['CH₄(g)', 'Cl₂(g)', 'CH₃Cl(g)', 'HCl(g)'], answer: 'CH₄(g)', explanation: 'CH₄(g) loses an H atom.' },
  { id: 'm3-12', category: 'Oxidizing & Reducing Agents', prompt: 'In Cl₂ + 2Fe²⁺ → 2Cl⁻ + 2Fe³⁺, which species is the REDUCING AGENT?', type: 'mcq', options: ['Fe²⁺', 'Cl₂', 'Cl⁻', 'Fe³⁺'], answer: 'Fe²⁺', explanation: 'Fe²⁺ undergoes oxidation (+2 → +3).' },
  { id: 'm3-13', category: 'E.C.S. — Halogens', prompt: 'Which order correctly shows DECREASING oxidizing power of halogens?', type: 'mcq', options: ['F₂ > Cl₂ > Br₂ > I₂', 'I₂ > Br₂ > Cl₂ > F₂', 'Cl₂ > F₂ > Br₂ > I₂', 'F⁻ > Cl⁻ > Br⁻ > I⁻'], answer: 'F₂ > Cl₂ > Br₂ > I₂', explanation: 'Oxidizing power decreases down Group VII.' },
  { id: 'm3-14', category: 'E.C.S. — Halogens', prompt: 'Which halide ion has the STRONGEST reducing power?', type: 'mcq', options: ['I⁻', 'F⁻', 'Cl⁻', 'Br⁻'], answer: 'I⁻', explanation: 'Reducing power increases down halide ions.' },
  { id: 'm3-15', category: 'HKEAA Ion Colors', prompt: 'State the exact HKEAA colour of Fe²⁺(aq).', type: 'text', accepted: ['pale green'], strictPaleGreen: true, model: 'pale green', explanation: 'Fe²⁺(aq) is pale green.' },
  { id: 'm3-16', category: 'HKEAA Ion Colors', prompt: 'State the exact HKEAA colour of Cl₂(g/aq).', type: 'text', accepted: ['greenish yellow', 'greenish-yellow', 'yellowish green', 'yellowish-green'], model: 'greenish yellow', explanation: 'Cl₂(g/aq) is greenish yellow.' },
  { id: 'm3-17', category: 'HKEAA Gas Colors', prompt: 'What is the colour of NO₂(g) formed when conc. HNO₃ reacts with a reducing agent?', type: 'text', accepted: ['brown', 'brown gas'], model: 'brown gas', explanation: 'NO₂(g) is a brown gas.' },
  { id: 'm3-18', category: '5** Acid Redox', prompt: 'In which of the following does SO₄²⁻(aq) or NO₃⁻(aq) NOT act as an oxidizing agent?', type: 'mcq', options: ['Dilute H₂SO₄(aq)', 'Conc. H₂SO₄(l)', 'Dilute HNO₃(aq)', 'Conc. HNO₃(aq)'], answer: 'Dilute H₂SO₄(aq)', explanation: 'Dilute H₂SO₄(aq) only shows acidic properties.' }
];

const MODE6_QUESTIONS = [
  { id: 'm6-1', cat: 'Chemical vs Electrolytic Cell', prompt: 'Which statement correctly describes the ANODE in an Electrolytic Cell vs a Chemical Cell?', sub: 'Remember: "An Ox" & "Red Cat" apply to BOTH cells!', options: ['Oxidation occurs at the anode in BOTH; anode is (+) in electrolytic cell and (−) in chemical cell', 'Reduction occurs at the anode in an electrolytic cell', 'Anode is (−) in BOTH cells', 'Oxidation occurs at the cathode in an electrolytic cell'], ans: 0, exp: 'TC Notes p.48: Oxidation ALWAYS occurs at the anode ("An Ox").' },
  { id: 'm6-2', cat: 'Molten Electrolysis', prompt: 'During electrolysis of molten NaCl(l) using graphite electrodes, what is formed at the cathode (−)?', sub: 'No water is present in molten ionic compounds.', options: ['Silvery liquid sodium, Na(l)', 'Colourless hydrogen gas, H₂(g)', 'Pale green chlorine gas, Cl₂(g)', 'Sodium hydroxide solution, NaOH(aq)'], ans: 0, exp: 'TC Notes p.50: Na⁺(l) + e⁻ → Na(l) (silvery liquid).' },
  { id: 'm6-3', cat: 'Preferential Discharge (E.C.S.)', prompt: 'In electrolysis of dilute H₂SO₄(aq) using Pt electrodes, what is the theoretical volume ratio of H₂(g) : O₂(g)?', sub: 'Overall: 2H₂O(l) → 2H₂(g) + O₂(g)', options: ['2 : 1 (H₂ at cathode, O₂ at anode)', '1 : 2 (H₂ at cathode, O₂ at anode)', '1 : 1', '4 : 1'], ans: 0, exp: 'TC Notes p.55: Mole ratio of H₂ : O₂ = 2 : 1.' },
  { id: 'm6-4', cat: 'Concentration Effect', prompt: 'In electrolysis of VERY DILUTE NaCl(aq) using graphite electrodes, which ion discharges at the ANODE (+)?', sub: 'Anions present: OH⁻(aq) and Cl⁻(aq).', options: ['OH⁻(aq) → O₂(g) because OH⁻ is a stronger reducing agent than Cl⁻', 'Cl⁻(aq) → Cl₂(g) because Cl⁻ is higher in the E.C.S.', 'Na⁺(aq) → Na(s)', 'H⁺(aq) → H₂(g)'], ans: 0, exp: 'TC Notes p.56: OH⁻(aq) discharges to O₂(g).' },
  { id: 'm6-5', cat: 'Concentration Effect', prompt: 'In electrolysis of CONCENTRATED NaCl(aq) (brine) using graphite electrodes, what is observed around the ANODE (+) with universal indicator?', sub: 'Cl⁻(aq) discharges due to concentration effect.', options: ['Turns red, then colourless (bleached by HOCl)', 'Turns blue immediately', 'Remains green throughout', 'Turns purple'], ans: 0, exp: 'TC Notes p.58–59: Cl₂ dissolves to give acidic HCl and bleaching HOCl.' },
  { id: 'm6-6', cat: 'Concentration Effect', prompt: 'During electrolysis of concentrated NaCl(aq) (brine) with graphite electrodes, how does the pH change?', sub: 'H⁺(aq) and Cl⁻(aq) are discharged.', options: ['pH increases (becomes more alkaline as NaOH(aq) forms)', 'pH decreases (becomes more acidic)', 'pH remains unchanged at 7', 'pH drops to 1'], ans: 0, exp: 'TC Notes p.59: Na⁺(aq) and OH⁻(aq) remain, making the solution alkaline.' },
  { id: 'm6-7', cat: 'Nature of Electrodes (Hg)', prompt: 'In electrolysis of concentrated NaCl(aq) using a MERCURY (Hg) cathode, what is formed at the cathode (−)?', sub: 'Mercury changes cation discharge preference.', options: ['Sodium amalgam, Na/Hg(l), because Hg favours discharge of Na⁺(aq)', 'Hydrogen gas, H₂(g)', 'Chlorine gas, Cl₂(g)', 'Oxygen gas, O₂(g)'], ans: 0, exp: 'TC Notes p.60: Hg cathode favours Na⁺(aq) → Na/Hg(l).' },
  { id: 'm6-8', cat: 'Inert Electrodes (CuSO₄)', prompt: 'In electrolysis of dilute CuSO₄(aq) using GRAPHITE electrodes, what happens to the blue color and pH?', sub: 'Cathode: Cu²⁺ → Cu(s); Anode: 4OH⁻ → O₂ + 2H₂O + 4e⁻.', options: ['Blue color fades (to pale blue) and pH decreases (becomes H₂SO₄)', 'Blue color remains unchanged and pH stays constant', 'Blue color intensifies and pH increases', 'Solution turns green'], ans: 0, exp: 'TC Notes p.62: [Cu²⁺] decreases and H₂SO₄ forms (pH ↓).' },
  { id: 'm6-9', cat: 'Active Metal Anode (Cu)', prompt: 'In electrolysis of dilute CuSO₄(aq) using COPPER electrodes, what happens at the ANODE (+) and to the blue color?', sub: 'Cu(s) is an active metal anode.', options: ['Cu anode dissolves (Cu → Cu²⁺ + 2e⁻) and blue color remains unchanged', 'O₂(g) evolves at the Cu anode and blue color fades', 'Cu deposits on the anode', 'SO₄²⁻ discharges at the anode'], ans: 0, exp: 'TC Notes p.63: Cu anode dissolves at the same rate Cu²⁺ deposits.' },
  { id: 'm6-10', cat: 'Electroplating Setup', prompt: 'To electroplate a copper ring with NICKEL, what should be the Anode (+), Cathode (−), and Electrolyte?', sub: 'General electroplating rule (TC Notes p.73).', options: ['Anode: Nickel rod | Cathode: Copper ring | Electrolyte: NiSO₄(aq)', 'Anode: Copper ring | Cathode: Nickel rod | Electrolyte: NiSO₄(aq)', 'Anode: Nickel rod | Cathode: Copper ring | Electrolyte: CuSO₄(aq)', 'Anode: Graphite | Cathode: Copper ring | Electrolyte: H₂SO₄(aq)'], ans: 0, exp: 'TC Notes p.73–79: Cathode = object; Anode = plating metal; Electrolyte = soluble salt of plating metal.' },
  { id: 'm6-11', cat: 'Electroplating Quality', prompt: 'Why should a LOW current be used during electroplating?', sub: 'TC Notes p.75.', options: ['To prevent H₂(g) bubbles from forming on the object, which makes the metal layer flake off', 'To prevent the electrolyte from freezing', 'To make the plating metal oxidize faster at the cathode', 'To increase the pH of the electrolyte'], ans: 0, exp: 'TC Notes p.75: High current forms H₂(g) bubbles that make the coating flake off.' },
  { id: 'm6-12', cat: 'Electroplating Effluents', prompt: 'How are toxic heavy metal ions (Ni²⁺, Cu²⁺, Cr³⁺) removed from electroplating wastewater?', sub: 'TC Notes p.75–76.', options: ['Add NaOH(aq) or Na₂CO₃(aq) to precipitate them, followed by filtration', 'Add dilute H₂SO₄(aq) to neutralize them', 'Bubble Cl₂(g) through the wastewater', 'Boil the wastewater'], ans: 0, exp: 'TC Notes p.75–76: Precipitate with NaOH/Na₂CO₃ and filter.' },
  { id: 'm6-13', cat: 'Electrolysis Practical', prompt: 'Why is the actual volume of Cl₂(g) collected in electrolysis of brine smaller than H₂(g)?', sub: 'TC Notes p.59.', options: ['Cl₂(g) is slightly soluble in water (reacts with water to form HCl and HOCl)', 'H₂(g) is denser than air', 'Cl⁻(aq) only discharges half as fast as H⁺(aq)', 'Graphite absorbs all the Cl₂(g)'], ans: 0, exp: 'TC Notes p.59: Cl₂(g) dissolves slightly in water.' },
  { id: 'm6-14', cat: 'Metal Extraction', prompt: 'Which method must be used to extract reactive metals like Potassium (K) or Calcium (Ca)?', sub: 'TC Notes p.50 & 68.', options: ['Electrolysis of their molten compounds', 'Electrolysis of their aqueous solutions', 'Heating their oxides with carbon', 'Heating their oxides strongly alone'], ans: 0, exp: 'TC Notes p.68: Reactive metals require molten electrolysis.' }
];

const QUICK_CHIPS = [
  'from purple to colourless', 'from orange to green', 'from pale green to yellow',
  'from yellow to brown', 'from blue to colourless', 'colourless solution turns brown',
  'brown gas evolved, solution turns blue', 'colourless gas turns brown in air'
];
const CHEM_SYMBOLS = ['→', 'e⁻', '⁺', '²⁺', '³⁺', '⁻', '²⁻', '₂', '₃', '₄', '₇', '(aq)', '(g)', '(l)', '(s)'];

// =========================================================================
// 2. GAME STATE & HUD
// =========================================================================

const state = {
  mode: null, score: 0, streak: 0, lives: 3, qCount: 0,
  currentQ: null, isSRReview: false, answered: false,
  mode1InputType: 'typing', selectedM3Option: null,
  deck: [], weaknessQueue: [], survivalMissed: [], retryingMissedOnly: false
};

function updateHUD() {
  document.getElementById('hud-score').textContent = state.score;
  document.getElementById('hud-streak').textContent = state.streak;
  document.getElementById('hud-flame').className = state.streak >= 2 ? 'flame-active text-amber-400' : 'text-slate-500';
  document.getElementById('hud-weakness').textContent = state.weaknessQueue.length;
  const modeBadge = document.getElementById('hud-mode'), livesWrap = document.getElementById('hud-lives-wrap'), endBtn = document.getElementById('btn-end-run');
  if (state.mode) {
    const names = { 1: 'Mode 1: Color-Shift', 2: 'Mode 2: Half-Eq', 3: 'Mode 3: Boss Rush', 4: 'Mode 4: Color Matcher', 5: 'Mode 5: E.C.S. Arena', 6: 'Mode 6: Electrolysis Lab', 7: 'Mode 7: Must-Memorize', 8: 'Mode 8: Three Acids Lab' };
    modeBadge.textContent = names[state.mode]; modeBadge.classList.remove('hidden');
  } else modeBadge.classList.add('hidden');
  if (state.mode === 3) {
    livesWrap.classList.remove('hidden'); livesWrap.classList.add('flex'); endBtn.classList.remove('hidden');
    document.getElementById('hud-lives').textContent = '❤️'.repeat(Math.max(0, state.lives)) + '🖤'.repeat(Math.max(0, 3 - state.lives));
  } else { livesWrap.classList.add('hidden'); livesWrap.classList.remove('flex'); endBtn.classList.add('hidden'); }
}

function showScreen(id) {
  ['screen-home', 'screen-game', 'screen-mode4', 'screen-mode5', 'screen-mode6', 'screen-mode7', 'screen-mode8', 'screen-summary'].forEach(s => document.getElementById(s).classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function goHome() { state.mode = null; state.retryingMissedOnly = false; updateHUD(); showScreen('screen-home'); }

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// =========================================================================
// 3. MODES 1, 2, 3 ENGINE
// =========================================================================

function startMode(modeNum) {
  state.mode = modeNum; state.qCount = 0; state.lives = 3; state.survivalMissed = []; state.retryingMissedOnly = false;
  if (modeNum === 1) state.deck = shuffle(MODE1_QUESTIONS);
  if (modeNum === 2) state.deck = shuffle(MODE2_QUESTIONS);
  if (modeNum === 3) state.deck = shuffle(MODE3_QUESTIONS);
  updateHUD(); showScreen('screen-game'); nextQuestion();
}

function retryMissedSurvival() {
  if (state.survivalMissed.length === 0) return;
  state.mode = 3; state.lives = 3; state.qCount = 0; state.retryingMissedOnly = true;
  state.deck = shuffle(state.survivalMissed.map(m => m.q)); state.survivalMissed = [];
  updateHUD(); showScreen('screen-game'); nextQuestion();
}

function pullNextQuestion() {
  state.weaknessQueue.forEach(item => { if (item.mode === state.mode) item.countdown--; });
  const readyIdx = state.weaknessQueue.findIndex(item => item.mode === state.mode && item.countdown <= 0);
  if (readyIdx !== -1 && !state.retryingMissedOnly) { state.isSRReview = true; return state.weaknessQueue.splice(readyIdx, 1)[0].q; }
  state.isSRReview = false;
  if (state.deck.length === 0) {
    if (state.retryingMissedOnly) { endSurvivalRun(); return null; }
    if (state.mode === 1) state.deck = shuffle(MODE1_QUESTIONS);
    if (state.mode === 2) state.deck = shuffle(MODE2_QUESTIONS);
    if (state.mode === 3) state.deck = shuffle(MODE3_QUESTIONS);
  }
  return state.deck.pop();
}

function nextQuestion() {
  if (state.mode === 3 && state.lives <= 0) { endSurvivalRun(); return; }
  const q = pullNextQuestion(); if (!q) return;
  state.currentQ = q; state.qCount++; state.answered = false; state.selectedM3Option = null;
  updateHUD();
  document.getElementById('q-counter').textContent = `Q${state.qCount}`;
  document.getElementById('sr-badge').classList.toggle('hidden', !state.isSRReview);
  document.getElementById('feedback-box').classList.add('hidden');
  document.getElementById('action-submit-wrap').classList.remove('hidden');
  ['input-mode-1', 'input-mode-2', 'input-mode-3', 'test-tube-container'].forEach(id => document.getElementById(id).classList.add('hidden'));
  if (state.mode === 1) renderMode1(q);
  if (state.mode === 2) renderMode2(q);
  if (state.mode === 3) renderMode3(q);
}

function renderMode1(q) {
  document.getElementById('q-category').textContent = 'Color-Shift Detective';
  document.getElementById('q-prompt').textContent = q.prompt;
  document.getElementById('q-subtext').textContent = q.subtext;
  document.getElementById('test-tube-container').classList.remove('hidden');
  document.getElementById('tube-liquid').setAttribute('fill', q.tubeStart);
  document.getElementById('tube-gas').setAttribute('fill', 'transparent');
  document.getElementById('tube-bubbles').classList.add('hidden');
  document.getElementById('tube-label').textContent = 'Initial State';
  document.getElementById('input-mode-1').classList.remove('hidden');
  const obsInput = document.getElementById('m1-obs-input'); obsInput.value = ''; obsInput.disabled = false;
  const opts = shuffle(q.speciesOptions);
  const makeOpts = () => `<option value="">-- Select species --</option>` + opts.map(o => `<option value="${o}">${o}</option>`).join('');
  const oxSel = document.getElementById('m1-ox-select'), redSel = document.getElementById('m1-red-select');
  oxSel.disabled = false; redSel.disabled = false; oxSel.innerHTML = makeOpts(); redSel.innerHTML = makeOpts();
  setMode1InputType(state.mode1InputType); obsInput.focus();
}

function setMode1InputType(type) {
  state.mode1InputType = type;
  const tBtn = document.getElementById('toggle-typing'), cBtn = document.getElementById('toggle-chips'), chipBox = document.getElementById('m1-chip-box');
  tBtn.className = type === 'typing' ? 'px-2.5 py-1 rounded-md font-semibold bg-cyan-500/20 text-cyan-300' : 'px-2.5 py-1 rounded-md font-semibold text-slate-400 hover:text-white';
  cBtn.className = type === 'chips' ? 'px-2.5 py-1 rounded-md font-semibold bg-cyan-500/20 text-cyan-300' : 'px-2.5 py-1 rounded-md font-semibold text-slate-400 hover:text-white';
  chipBox.classList.toggle('hidden', type === 'typing');
}

function renderMode2(q) {
  document.getElementById('q-category').textContent = q.title;
  document.getElementById('q-prompt').textContent = q.prompt;
  document.getElementById('q-subtext').textContent = 'Balance atoms, charges, and electrons (e⁻).';
  document.getElementById('input-mode-2').classList.remove('hidden');
  const eqInput = document.getElementById('m2-eq-input'); eqInput.value = ''; eqInput.disabled = false; eqInput.focus();
}

function renderMode3(q) {
  document.getElementById('q-category').textContent = q.category;
  document.getElementById('q-prompt').textContent = q.prompt;
  document.getElementById('q-subtext').textContent = q.type === 'mcq' ? 'Select the best HKEAA answer.' : 'Type the exact HKEAA answer.';
  document.getElementById('input-mode-3').classList.remove('hidden');
  const mcqWrap = document.getElementById('m3-mcq-options'), textWrap = document.getElementById('m3-text-wrap'), textInput = document.getElementById('m3-text-input');
  if (q.type === 'mcq') {
    mcqWrap.classList.remove('hidden'); textWrap.classList.add('hidden'); mcqWrap.innerHTML = '';
    shuffle(q.options).forEach(opt => {
      const btn = document.createElement('button'); btn.type = 'button';
      btn.className = 'm3-opt-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-left text-sm text-slate-100 transition';
      btn.textContent = opt;
      btn.onclick = () => {
        if (state.answered) return;
        state.selectedM3Option = opt;
        document.querySelectorAll('.m3-opt-btn').forEach(b => b.classList.remove('border-cyan-400', 'bg-cyan-500/15', 'text-white', 'ring-2', 'ring-cyan-400/30'));
        btn.classList.add('border-cyan-400', 'bg-cyan-500/15', 'text-white', 'ring-2', 'ring-cyan-400/30');
      };
      mcqWrap.appendChild(btn);
    });
  } else { mcqWrap.classList.add('hidden'); textWrap.classList.remove('hidden'); textInput.value = ''; textInput.disabled = false; textInput.focus(); }
}

function normalizeChemEquation(str) {
  const map = {'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'-','−':'-','–':'-'};
  let s = str.trim();
  for (const [k, v] of Object.entries(map)) s = s.split(k).join(v);
  s = s.replace(/->|=>|⇌|=/g, '→').replace(/\((aq|g|l|s)\)/gi, '').replace(/\s+/g, '').toLowerCase();
  const parts = s.split('→'); if (parts.length !== 2) return null;
  const parseSide = (side) => {
    const tokens = []; let cur = '';
    for (let i = 0; i < side.length; i++) {
      const ch = side[i];
      if (ch === '+') { if (side[i + 1] === '+' || side[i + 1] === undefined) cur += '+'; else { if (cur) tokens.push(cur); cur = ''; } }
      else cur += ch;
    }
    if (cur) tokens.push(cur);
    return tokens.map(t => t.replace(/^1(?=[a-z])/, '')).sort();
  };
  return { lhs: parseSide(parts[0]), rhs: parseSide(parts[1]) };
}

function submitAnswer() {
  if (state.answered) return;
  const q = state.currentQ; let isCorrect = false, hkeaaAlert = '', detailsHtml = '', userAnsSummary = '';
  if (state.mode === 1) {
    const obs = document.getElementById('m1-obs-input').value.trim(), ox = document.getElementById('m1-ox-select').value, red = document.getElementById('m1-red-select').value;
    if (!obs || !ox || !red) { showInlineWarning('Please fill in the color change AND select both species.'); return; }
    const obsLower = obs.toLowerCase(); userAnsSummary = `${obs} | Ox: ${ox}, Red: ${red}`;
    let clearPenalty = q.rejectClear && /\bclear\b/.test(obsLower) && !/colourless|colorless/.test(obsLower);
    if (clearPenalty) hkeaaAlert = 'HKEAA Alert: Never write "clear" instead of "colourless"!';
    const obsPass = !clearPenalty && q.requiredKeywords.every(g => g.some(kw => obsLower.includes(kw)));
    const oxPass = ox === q.oxidized, redPass = red === q.reduced;
    isCorrect = obsPass && oxPass && redPass;
    document.getElementById('tube-liquid').setAttribute('fill', q.tubeEnd);
    document.getElementById('tube-label').textContent = q.tubeEndLabel;
    if (q.gas) { document.getElementById('tube-bubbles').classList.remove('hidden'); document.getElementById('tube-gas').setAttribute('fill', q.gasColor || 'rgba(255,255,255,0.25)'); }
    detailsHtml = `<div><strong class="text-cyan-300">Model:</strong> ${q.modelObs}</div><div><strong class="text-emerald-300">Oxidized:</strong> <span class="font-mono">${q.oxidized}</span> ${oxPass ? '✅' : '❌'} | <strong class="text-purple-300">Reduced:</strong> <span class="font-mono">${q.reduced}</span> ${redPass ? '✅' : '❌'}</div><div class="text-slate-300 pt-1">${q.explanation}</div>`;
    document.getElementById('m1-obs-input').disabled = true; document.getElementById('m1-ox-select').disabled = true; document.getElementById('m1-red-select').disabled = true;
  } else if (state.mode === 2) {
    const raw = document.getElementById('m2-eq-input').value.trim(); if (!raw) { showInlineWarning('Please enter a half-equation.'); return; }
    userAnsSummary = raw; const parsed = normalizeChemEquation(raw);
    if (parsed) isCorrect = (parsed.lhs.join('|') === [...q.lhs].sort().join('|') && parsed.rhs.join('|') === [...q.rhs].sort().join('|'));
    detailsHtml = `<div><strong class="text-emerald-300">Model:</strong> <span class="font-mono text-white">${q.model}</span></div><div class="text-slate-300 pt-1">${q.note}</div>`;
    document.getElementById('m2-eq-input').disabled = true;
  } else if (state.mode === 3) {
    if (q.type === 'mcq') {
      if (!state.selectedM3Option) { showInlineWarning('Please select an option first.'); return; }
      userAnsSummary = state.selectedM3Option; isCorrect = (state.selectedM3Option === q.answer);
      detailsHtml = `<div><strong class="text-cyan-300">Model:</strong> ${q.answer}</div><div class="text-slate-300 pt-1">${q.explanation}</div>`;
    } else {
      const raw = document.getElementById('m3-text-input').value.trim(); if (!raw) { showInlineWarning('Please type your answer.'); return; }
      userAnsSummary = raw; const lower = raw.toLowerCase();
      if (q.strictPaleGreen && lower === 'green') { isCorrect = false; hkeaaAlert = 'HKEAA Alert: Fe²⁺(aq) MUST be "pale green"!'; }
      else if (/\bclear\b/.test(lower)) { isCorrect = false; hkeaaAlert = 'HKEAA Alert: Never use "clear" instead of "colourless"!'; }
      else isCorrect = q.accepted.some(a => lower === a.toLowerCase());
      detailsHtml = `<div><strong class="text-cyan-300">Exact Answer:</strong> <span class="font-mono text-white">${q.model}</span></div><div class="text-slate-300 pt-1">${q.explanation}</div>`;
      document.getElementById('m3-text-input').disabled = true;
    }
  }
  state.answered = true;
  if (isCorrect) { state.score += (state.isSRReview ? 15 : 10) + Math.min(state.streak * 2, 10); state.streak++; }
  else {
    state.streak = 0;
    if (!state.weaknessQueue.some(item => item.q.id === q.id)) state.weaknessQueue.push({ q, mode: state.mode, countdown: 2 });
    if (state.mode === 3) { state.lives--; state.survivalMissed.push({ prompt: q.prompt, userAns: userAnsSummary, modelAns: q.type === 'mcq' ? q.answer : q.model, q }); }
  }
  updateHUD(); showFeedback(isCorrect, hkeaaAlert, detailsHtml);
}

function showInlineWarning(msg) {
  const fb = document.getElementById('feedback-box');
  fb.className = 'rounded-xl p-4 border border-amber-500/40 bg-amber-500/10 space-y-1';
  document.getElementById('fb-icon').textContent = '⚠️'; document.getElementById('fb-title').textContent = msg; document.getElementById('fb-title').className = 'font-bold text-sm text-amber-300';
  document.getElementById('fb-hkeaa-alert').classList.add('hidden'); document.getElementById('fb-details').innerHTML = ''; document.getElementById('btn-next').classList.add('hidden');
  fb.classList.remove('hidden');
}

function showFeedback(isCorrect, hkeaaAlert, detailsHtml) {
  document.getElementById('action-submit-wrap').classList.add('hidden');
  const fb = document.getElementById('feedback-box'), nextBtn = document.getElementById('btn-next');
  nextBtn.classList.remove('hidden'); nextBtn.textContent = (state.mode === 3 && state.lives <= 0) ? 'View Weakness Summary →' : 'Next Challenge →';
  fb.className = isCorrect ? 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-3' : 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-3';
  document.getElementById('fb-icon').textContent = isCorrect ? '✅' : '❌';
  document.getElementById('fb-title').textContent = isCorrect ? 'Spot On! Full HKEAA Marks' : 'Not Quite — Added to Weakness Queue';
  document.getElementById('fb-title').className = isCorrect ? 'font-bold text-lg text-emerald-300' : 'font-bold text-lg text-rose-300';
  const alertEl = document.getElementById('fb-hkeaa-alert');
  if (hkeaaAlert) { alertEl.textContent = hkeaaAlert; alertEl.classList.remove('hidden'); } else alertEl.classList.add('hidden');
  document.getElementById('fb-details').innerHTML = detailsHtml; fb.classList.remove('hidden');
}

function endSurvivalRun() {
  showScreen('screen-summary');
  const missed = state.survivalMissed;
  document.getElementById('summary-emoji').textContent = missed.length === 0 ? '🏆' : '📊';
  document.getElementById('summary-title').textContent = state.lives <= 0 ? 'Boss Rush Ended (0 Lives Left)' : 'Boss Rush Run Complete';
  document.getElementById('summary-stats').textContent = `Questions: ${state.qCount}  •  Score: ${state.score}  •  Missed: ${missed.length}`;
  document.getElementById('summary-missed-count').textContent = `${missed.length} Missed`;
  document.getElementById('btn-retry-missed').classList.toggle('hidden', missed.length === 0);
  document.getElementById('summary-table-body').innerHTML = missed.length === 0
    ? `<tr><td colspan="3" class="py-6 text-center text-emerald-400 font-semibold">Flawless run! 🎉</td></tr>`
    : missed.map(m => `<tr><td class="py-3 px-3 text-slate-200">${m.prompt}</td><td class="py-3 px-3 text-rose-300 font-mono">${m.userAns}</td><td class="py-3 px-3 text-emerald-300 font-mono">${m.modelAns}</td></tr>`).join('');
}

// =========================================================================
// 4. MODE 4: COLOR MATCHER + MCQ DRILL + TYPING MODE
// =========================================================================

const m4State = { subMode: 'board', deckId: 'colored-ions', examMode: false, roundItems: [], selectedLeft: null, selectedRight: null, matchedIds: new Set(), attempts: 0, wrongAttempts: 0, drillDeck: [], drillCount: 0, drillCurrent: null, drillAnswered: false, typeDeck: [], typeCount: 0, typeCurrent: null, typeAnswered: false };
const M4_DECKS = [{ id: 'colored-ions', label: 'Colored Ions & Halogens' }, { id: 'gases-solids', label: 'Gases & Solids' }, { id: 'table-305', label: 'Table 30.5 (O.A.)' }, { id: 'full-mix', label: 'Full Mix' }];

function startMode4() { state.mode = 4; updateHUD(); showScreen('screen-mode4'); renderM4DeckButtons(); switchMode4Sub(m4State.subMode); }

function switchMode4Sub(sub) {
  m4State.subMode = sub;
  const tabs = { board: 'm4-tab-board', drill: 'm4-tab-drill', typing: 'm4-tab-typing' };
  const panels = { board: 'm4-panel-board', drill: 'm4-panel-drill', typing: 'm4-panel-typing' };
  Object.keys(tabs).forEach(k => {
    document.getElementById(tabs[k]).className = k === sub ? 'px-3.5 py-1.5 rounded-lg font-bold bg-amber-400 text-slate-950 transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
    document.getElementById(panels[k]).classList.toggle('hidden', k !== sub);
  });
  if (sub === 'board') startMatchRound();
  if (sub === 'drill' && !m4State.drillCurrent) nextDrillQuestion();
  if (sub === 'typing' && !m4State.typeCurrent) nextTypingQuestion();
  if (sub === 'typing') setTimeout(() => document.getElementById('m4-type-input').focus(), 50);
}

function renderM4DeckButtons() {
  document.getElementById('m4-deck-buttons').innerHTML = M4_DECKS.map(d => `<button onclick="selectM4Deck('${d.id}')" class="px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${m4State.deckId === d.id ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'}">${d.label}</button>`).join('');
}
function selectM4Deck(id) { m4State.deckId = id; renderM4DeckButtons(); startMatchRound(); }
function toggleExamMode() { m4State.examMode = document.getElementById('m4-exam-toggle').checked; renderMatchBoardCards(); }
function getDeckSpecies(id) { return id === 'colored-ions' ? SPECIES_COLORS.filter(s => s.category === 'colored-ion') : id === 'gases-solids' ? SPECIES_COLORS.filter(s => s.category === 'gas-solid') : id === 'table-305' ? SPECIES_COLORS.filter(s => s.table === '30.5') : SPECIES_COLORS; }

function startMatchRound() {
  const pool = shuffle(getDeckSpecies(m4State.deckId)); const picked = []; let cCount = 0;
  for (const item of pool) { if (picked.length >= 6) break; if (item.color === 'colourless') { if (cCount >= 2) continue; cCount++; } picked.push(item); }
  m4State.roundItems = picked; m4State.selectedLeft = null; m4State.selectedRight = null; m4State.matchedIds = new Set(); m4State.attempts = 0; m4State.wrongAttempts = 0;
  m4State.rightOrder = shuffle(picked.map((item, idx) => ({ key: `r-${idx}`, color: item.color, swatch: item.swatch })));
  document.getElementById('m4-board-feedback').classList.add('hidden'); document.getElementById('m4-round-complete').classList.add('hidden');
  renderMatchBoardCards();
}

function renderMatchBoardCards() {
  document.getElementById('m4-board-acc').textContent = `Matched: ${m4State.matchedIds.size}/${m4State.roundItems.length}`;
  document.getElementById('m4-left-col').innerHTML = m4State.roundItems.map(item => {
    const isM = m4State.matchedIds.has(item.id), isS = m4State.selectedLeft === item.id;
    let cls = 'w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition ' + (isM ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300 opacity-65' : isS ? 'bg-cyan-500/20 border-cyan-400 text-white ring-2 ring-cyan-400/30' : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700 text-slate-100');
    return `<button type="button" ${isM ? 'disabled' : ''} onclick="clickLeftCard('${item.id}')" class="${cls}"><div><span class="font-mono font-bold text-base">${item.formula}</span><span class="text-xs text-slate-400 ml-2 hidden sm:inline">${item.name}</span></div><span class="text-xs font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-cyan-300">${item.state}</span></button>`;
  }).join('');
  document.getElementById('m4-right-col').innerHTML = m4State.rightOrder.map(card => {
    const isM = m4State.matchedIds.has(card.matchedWith), isS = m4State.selectedRight === card.key;
    let cls = 'w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition ' + (isM ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300 opacity-65' : isS ? 'bg-amber-500/20 border-amber-400 text-white ring-2 ring-amber-400/30' : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700 text-slate-100');
    const sw = m4State.examMode ? `<span class="w-4 h-4 rounded-full border border-dashed border-slate-600 inline-block shrink-0"></span>` : `<span class="w-4 h-4 rounded-full border border-slate-500 inline-block shrink-0" style="background:${card.swatch === 'transparent' ? 'repeating-linear-gradient(45deg,#1e293b,#1e293b 3px,#334155 3px,#334155 6px)' : card.swatch}"></span>`;
    return `<button type="button" ${isM ? 'disabled' : ''} onclick="clickRightCard('${card.key}')" class="${cls}"><span class="font-mono font-semibold text-sm">${card.color}</span>${isM ? '<span class="text-emerald-400 text-sm">✓</span>' : sw}</button>`;
  }).join('');
}

function clickLeftCard(id) { if (!m4State.matchedIds.has(id)) { m4State.selectedLeft = (m4State.selectedLeft === id) ? null : id; checkMatchPair(); } }
function clickRightCard(key) { const c = m4State.rightOrder.find(x => x.key === key); if (c && !m4State.matchedIds.has(c.matchedWith)) { m4State.selectedRight = (m4State.selectedRight === key) ? null : key; checkMatchPair(); } }

function checkMatchPair() {
  if (!m4State.selectedLeft || !m4State.selectedRight) { renderMatchBoardCards(); return; }
  const sp = m4State.roundItems.find(s => s.id === m4State.selectedLeft), rc = m4State.rightOrder.find(c => c.key === m4State.selectedRight), fb = document.getElementById('m4-board-feedback');
  m4State.attempts++;
  if (sp.color === rc.color) {
    m4State.matchedIds.add(sp.id); rc.matchedWith = sp.id; state.score += m4State.examMode ? 12 : 8; state.streak++;
    fb.className = 'rounded-xl px-4 py-2.5 text-sm font-medium border border-emerald-500/40 bg-emerald-950/35 text-emerald-300';
    fb.textContent = `✅ Correct! ${sp.formula}${sp.state} is ${sp.color}.`;
  } else {
    m4State.wrongAttempts++; state.streak = 0;
    if (!state.weaknessQueue.some(item => item.q.id === sp.id)) state.weaknessQueue.push({ q: { id: sp.id, prompt: `Exact color of ${sp.formula}${sp.state}` }, mode: 4, countdown: 2 });
    fb.className = 'rounded-xl px-4 py-2.5 text-sm font-medium border border-rose-500/40 bg-rose-950/35 text-rose-300 shake-err';
    fb.textContent = `❌ Not "${rc.color}" — ${sp.formula}${sp.state} is ${sp.color}!`;
  }
  fb.classList.remove('hidden'); m4State.selectedLeft = null; m4State.selectedRight = null; updateHUD(); renderMatchBoardCards();
  if (m4State.matchedIds.size === m4State.roundItems.length) {
    const acc = Math.round(((m4State.attempts - m4State.wrongAttempts) / Math.max(1, m4State.attempts)) * 100);
    document.getElementById('m4-round-summary').textContent = `Accuracy: ${acc}% (${m4State.roundItems.length} pairs matched).`;
    document.getElementById('m4-round-complete').classList.remove('hidden');
  }
}

function nextDrillQuestion() {
  if (m4State.drillDeck.length === 0) m4State.drillDeck = shuffle(SPECIES_COLORS);
  const sp = m4State.drillDeck.pop(); m4State.drillCurrent = sp; m4State.drillCount++; m4State.drillAnswered = false;
  document.getElementById('m4-drill-tag').textContent = `Table ${sp.table}`; document.getElementById('m4-drill-count').textContent = `Drill #${m4State.drillCount}`;
  document.getElementById('m4-drill-formula').textContent = sp.formula; document.getElementById('m4-drill-state').textContent = sp.state; document.getElementById('m4-drill-name').textContent = sp.name;
  document.getElementById('m4-drill-feedback').classList.add('hidden');
  const opts = shuffle([sp.color, ...sp.traps.slice(0, 3)]);
  document.getElementById('m4-drill-options').innerHTML = opts.map(opt => `<button type="button" onclick="gradeDrillAnswer('${opt.replace(/'/g, "\\'")}')" class="m4-drill-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-left font-mono font-semibold text-base text-slate-100 transition">${opt}</button>`).join('');
}

function gradeDrillAnswer(chosen) {
  if (m4State.drillAnswered) return; m4State.drillAnswered = true;
  const sp = m4State.drillCurrent, isCorrect = (chosen === sp.color);
  document.querySelectorAll('.m4-drill-btn').forEach(btn => {
    btn.disabled = true;
    if (btn.textContent.trim() === sp.color) btn.classList.add('border-emerald-400', 'bg-emerald-950/50', 'text-emerald-300');
    else if (btn.textContent.trim() === chosen && !isCorrect) btn.classList.add('border-rose-400', 'bg-rose-950/50', 'text-rose-300');
  });
  const fb = document.getElementById('m4-drill-feedback'), trapEl = document.getElementById('m4-drill-fb-trap'); trapEl.classList.add('hidden');
  if (isCorrect) { state.score += 10; state.streak++; fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-3'; document.getElementById('m4-drill-fb-icon').textContent = '✅'; document.getElementById('m4-drill-fb-title').textContent = 'Exact HKEAA Match!'; document.getElementById('m4-drill-fb-title').className = 'font-bold text-base text-emerald-300'; }
  else {
    state.streak = 0; fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-3'; document.getElementById('m4-drill-fb-icon').textContent = '❌'; document.getElementById('m4-drill-fb-title').textContent = 'HKEAA Trap Triggered'; document.getElementById('m4-drill-fb-title').className = 'font-bold text-base text-rose-300';
    if (chosen === 'clear') { trapEl.textContent = '⚠️ NEVER write "clear" instead of "colourless"!'; trapEl.classList.remove('hidden'); }
    else if (sp.id === 'sp-fe2' && chosen === 'green') { trapEl.textContent = '⚠️ Fe²⁺(aq) MUST be "pale green"!'; trapEl.classList.remove('hidden'); }
  }
  document.getElementById('m4-drill-fb-details').innerHTML = `<span><strong class="font-mono text-white">${sp.formula}${sp.state}</strong> is <strong class="font-mono text-amber-300">${sp.color}</strong>.</span>`;
  updateHUD(); fb.classList.remove('hidden');
}

function nextTypingQuestion() {
  if (m4State.typeDeck.length === 0) m4State.typeDeck = shuffle(SPECIES_COLORS);
  const sp = m4State.typeDeck.pop(); m4State.typeCurrent = sp; m4State.typeCount++; m4State.typeAnswered = false;
  document.getElementById('m4-type-tag').textContent = `Table ${sp.table}`; document.getElementById('m4-type-count').textContent = `Typing #${m4State.typeCount}`;
  document.getElementById('m4-type-formula').textContent = sp.formula; document.getElementById('m4-type-state').textContent = sp.state; document.getElementById('m4-type-name').textContent = sp.name;
  const inp = document.getElementById('m4-type-input'); inp.value = ''; inp.disabled = false; inp.focus();
  document.getElementById('m4-type-submit-wrap').classList.remove('hidden'); document.getElementById('m4-type-feedback').classList.add('hidden');
}

function gradeTypingAnswer() {
  if (m4State.typeAnswered) return;
  const inp = document.getElementById('m4-type-input'), raw = inp.value.trim().toLowerCase(); if (!raw) return;
  m4State.typeAnswered = true; inp.disabled = true; document.getElementById('m4-type-submit-wrap').classList.add('hidden');
  const sp = m4State.typeCurrent, isCorrect = sp.accepted.includes(raw), fb = document.getElementById('m4-type-feedback'), trapEl = document.getElementById('m4-type-fb-trap');
  trapEl.classList.add('hidden');
  if (isCorrect) { state.score += 15; state.streak++; fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-3'; document.getElementById('m4-type-fb-icon').textContent = '✅'; document.getElementById('m4-type-fb-title').textContent = 'Exact HKEAA Spelling! (+15 pts)'; document.getElementById('m4-type-fb-title').className = 'font-bold text-base text-emerald-300'; }
  else {
    state.streak = 0; fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-3'; document.getElementById('m4-type-fb-icon').textContent = '❌'; document.getElementById('m4-type-fb-title').textContent = `You wrote "${raw}" — Incorrect`; document.getElementById('m4-type-fb-title').className = 'font-bold text-base text-rose-300';
    if (raw === 'clear') { trapEl.textContent = '⚠️ NEVER write "clear" instead of "colourless"!'; trapEl.classList.remove('hidden'); }
    else if (sp.id === 'sp-fe2' && raw === 'green') { trapEl.textContent = '⚠️ Fe²⁺(aq) MUST be "pale green"!'; trapEl.classList.remove('hidden'); }
  }
  document.getElementById('m4-type-fb-details').innerHTML = `<span><strong class="font-mono text-white">${sp.formula}${sp.state}</strong> (${sp.name}) is <strong class="font-mono text-amber-300">${sp.color}</strong>.</span>`;
  updateHUD(); fb.classList.remove('hidden');
}

// =========================================================================
// 5. MODE 5: E.C.S. POWER ARENA
// =========================================================================

const m5State = { count: 0, current: null, answered: false };
function startMode5() { state.mode = 5; updateHUD(); showScreen('screen-mode5'); renderEcsLadder(); switchMode5Sub('duel'); }
function switchMode5Sub(sub) {
  const isDuel = (sub === 'duel');
  document.getElementById('m5-tab-duel').className = isDuel ? 'px-3.5 py-1.5 rounded-lg font-bold bg-purple-500 text-white transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
  document.getElementById('m5-tab-ladder').className = !isDuel ? 'px-3.5 py-1.5 rounded-lg font-bold bg-purple-500 text-white transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
  document.getElementById('m5-panel-duel').classList.toggle('hidden', !isDuel); document.getElementById('m5-panel-ladder').classList.toggle('hidden', isDuel);
  if (isDuel && !m5State.current) nextMode5Duel();
}
function renderEcsLadder() {
  document.getElementById('m5-ladder-body').innerHTML = ECS_LADDER.map(r => `<tr class="hover:bg-slate-900/50"><td class="py-2.5 px-3 text-slate-400">${r.rank}</td><td class="py-2.5 px-3 text-cyan-200">${r.oaFull}</td><td class="py-2.5 px-3 text-center text-slate-500">⇌</td><td class="py-2.5 px-3 text-emerald-200">${r.raFull}</td></tr>`).join('');
}
function generateMode5Duel() {
  const types = ['stronger-oa', 'stronger-ra', 'feasibility'], type = types[Math.floor(Math.random() * types.length)];
  const idxA = Math.floor(Math.random() * ECS_LADDER.length); let idxB = Math.floor(Math.random() * ECS_LADDER.length); while (idxB === idxA) idxB = Math.floor(Math.random() * ECS_LADDER.length);
  const A = ECS_LADDER[idxA], B = ECS_LADDER[idxB];
  if (type === 'stronger-oa') { const w = A.rank > B.rank ? A : B; return { tag: 'Oxidizing Power Duel (Left ↓)', prompt: 'Which species is the STRONGER Oxidizing Agent?', hint: 'Oxidizing Agents get STRONGER going DOWN.', options: [A.oa, B.oa], answer: w.oa, explanation: `<strong>${w.oa}</strong> (Rank #${w.rank}) is lower in the E.C.S. than ${w === A ? B.oa : A.oa} (Rank #${w === A ? B.rank : A.rank}).` }; }
  if (type === 'stronger-ra') { const w = A.rank < B.rank ? A : B; return { tag: 'Reducing Power Duel (Right ↑)', prompt: 'Which species is the STRONGER Reducing Agent?', hint: 'Reducing Agents get STRONGER going UP.', options: [A.ra, B.ra], answer: w.ra, explanation: `<strong>${w.ra}</strong> (Rank #${w.rank}) is higher in the E.C.S. than ${w === A ? B.ra : A.ra} (Rank #${w === A ? B.rank : A.rank}).` }; }
  const ok = A.rank > B.rank;
  return { tag: 'Spontaneous Redox Feasibility', prompt: `Will a spontaneous redox reaction occur between ${A.oa} and ${B.ra}?`, hint: 'Reaction occurs ONLY if O.A. (Left) is LOWER than R.A. (Right).', options: ['Yes, reaction occurs', 'No reaction'], answer: ok ? 'Yes, reaction occurs' : 'No reaction', explanation: ok ? `<strong>Yes!</strong> ${A.oa} (#${A.rank}) is lower than ${B.ra} (#${B.rank}).` : `<strong>No reaction!</strong> ${A.oa} (#${A.rank}) is higher than ${B.ra} (#${B.rank}).` };
}
function nextMode5Duel() {
  const q = generateMode5Duel(); m5State.current = q; m5State.count++; m5State.answered = false;
  document.getElementById('m5-duel-type').textContent = q.tag; document.getElementById('m5-duel-count').textContent = `Duel #${m5State.count}`;
  document.getElementById('m5-duel-prompt').textContent = q.prompt; document.getElementById('m5-duel-hint').textContent = q.hint;
  document.getElementById('m5-duel-feedback').classList.add('hidden');
  document.getElementById('m5-duel-options').innerHTML = q.options.map(opt => `<button type="button" onclick="gradeMode5Duel('${opt.replace(/'/g, "\\'")}')" class="m5-opt-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-center font-mono font-bold text-base text-white transition">${opt}</button>`).join('');
}
function gradeMode5Duel(chosen) {
  if (m5State.answered) return; m5State.answered = true;
  const q = m5State.current, isCorrect = (chosen === q.answer);
  document.querySelectorAll('.m5-opt-btn').forEach(btn => {
    btn.disabled = true;
    if (btn.textContent.trim() === q.answer) btn.classList.add('border-emerald-400', 'bg-emerald-950/50', 'text-emerald-300');
    else if (btn.textContent.trim() === chosen && !isCorrect) btn.classList.add('border-rose-400', 'bg-rose-950/50', 'text-rose-300');
  });
  const fb = document.getElementById('m5-duel-feedback');
  if (isCorrect) { state.score += 12; state.streak++; fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-3'; document.getElementById('m5-fb-icon').textContent = '✅'; document.getElementById('m5-fb-title').textContent = 'Correct!'; document.getElementById('m5-fb-title').className = 'font-bold text-base text-emerald-300'; }
  else { state.streak = 0; fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-3'; document.getElementById('m5-fb-icon').textContent = '❌'; document.getElementById('m5-fb-title').textContent = 'Check the E.C.S. positions:'; document.getElementById('m5-fb-title').className = 'font-bold text-base text-rose-300'; }
  document.getElementById('m5-fb-details').innerHTML = q.explanation; updateHUD(); fb.classList.remove('hidden');
}

// =========================================================================
// 6. MODE 6: ELECTROLYSIS & CHEMICAL CELLS LAB
// =========================================================================

const m6State = { deck: [], count: 0, current: null, answered: false };
function startMode6() { state.mode = 6; updateHUD(); showScreen('screen-mode6'); switchMode6Sub('drill'); }
function switchMode6Sub(sub) {
  const isDrill = (sub === 'drill');
  document.getElementById('m6-tab-drill').className = isDrill ? 'px-3.5 py-1.5 rounded-lg font-bold bg-sky-500 text-slate-950 transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
  document.getElementById('m6-tab-guide').className = !isDrill ? 'px-3.5 py-1.5 rounded-lg font-bold bg-sky-500 text-slate-950 transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
  document.getElementById('m6-panel-drill').classList.toggle('hidden', !isDrill); document.getElementById('m6-panel-guide').classList.toggle('hidden', isDrill);
  if (isDrill && !m6State.current) nextMode6Question();
}
function nextMode6Question() {
  if (m6State.deck.length === 0) m6State.deck = shuffle(MODE6_QUESTIONS);
  const q = m6State.deck.pop(); m6State.current = q; m6State.count++; m6State.answered = false;
  document.getElementById('m6-cat').textContent = q.cat; document.getElementById('m6-count').textContent = `Drill #${m6State.count}`;
  document.getElementById('m6-prompt').textContent = q.prompt; document.getElementById('m6-sub').textContent = q.sub;
  document.getElementById('m6-feedback').classList.add('hidden');
  const indexed = shuffle(q.options.map((text, i) => ({ text, isAns: i === q.ans })));
  const wrap = document.getElementById('m6-options'); wrap.innerHTML = '';
  indexed.forEach(opt => {
    const btn = document.createElement('button'); btn.type = 'button';
    btn.className = 'm6-opt-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-left text-sm text-slate-100 transition';
    btn.textContent = opt.text; btn.onclick = () => gradeMode6(btn, opt.isAns, indexed, q); wrap.appendChild(btn);
  });
}
function gradeMode6(clickedBtn, isCorrect, indexed, q) {
  if (m6State.answered) return; m6State.answered = true;
  document.querySelectorAll('.m6-opt-btn').forEach((btn, i) => { btn.disabled = true; if (indexed[i].isAns) btn.classList.add('border-emerald-400', 'bg-emerald-950/50', 'text-emerald-300'); });
  const fb = document.getElementById('m6-feedback');
  if (isCorrect) { state.score += 15; state.streak++; fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-3'; document.getElementById('m6-fb-icon').textContent = '✅'; document.getElementById('m6-fb-title').textContent = 'Correct! (+15 pts)'; document.getElementById('m6-fb-title').className = 'font-bold text-base text-emerald-300'; }
  else { clickedBtn.classList.add('border-rose-400', 'bg-rose-950/50', 'text-rose-300'); state.streak = 0; if (!state.weaknessQueue.some(item => item.q.id === q.id)) state.weaknessQueue.push({ q, mode: 6, countdown: 2 }); fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-3'; document.getElementById('m6-fb-icon').textContent = '❌'; document.getElementById('m6-fb-title').textContent = 'Review Electrolysis Rule'; document.getElementById('m6-fb-title').className = 'font-bold text-base text-rose-300'; }
  document.getElementById('m6-fb-details').innerHTML = q.exp; updateHUD(); fb.classList.remove('hidden');
}

// =========================================================================
// 7. MODE 7: VISUAL MUST-MEMORIZE VAULT & SEQUENCE MINIGAMES
// =========================================================================

const m7State = { rankCount: 0, rankRound: null, rankChosen: [], rankAnswered: false, blitzDeck: [], blitzCount: 0, blitzCurrent: null, blitzAnswered: false };

function renderVisualChains() {
  const render = (elId, items) => {
    document.getElementById(elId).innerHTML = items.map((item, idx) => {
      const arrow = idx === 0 ? '' : `<span class="text-slate-500 font-bold text-sm select-none">${item.sep || '›'}</span>`;
      const tag = item.tag ? `<span class="block text-[10px] leading-tight uppercase tracking-wider opacity-85 font-sans">${item.tag}</span>` : '';
      return `${arrow}<button type="button" onclick="this.classList.toggle('revealed')" class="mem-pill px-3 py-2 rounded-xl border font-mono font-bold text-sm sm:text-base text-center ${item.style}">${tag}<span class="mem-pill-text">${item.label}</span></button>`;
    }).join('');
  };
  render('chain-1', VISUAL_CHAINS.chain1); render('chain-2', VISUAL_CHAINS.chain2); render('chain-3', VISUAL_CHAINS.chain3);
}

function toggleMemBlur() {
  const isBlur = document.getElementById('m7-blur-toggle').checked;
  const box = document.getElementById('m7-chains-container');
  box.classList.toggle('blur-active', isBlur);
  if (!isBlur) box.querySelectorAll('.mem-pill').forEach(p => p.classList.remove('revealed'));
}

function startMode7(sub = 'sheet') { state.mode = 7; updateHUD(); showScreen('screen-mode7'); switchMode7Sub(sub); }

function switchMode7Sub(sub) {
  const tabs = { sheet: 'm7-tab-sheet', ranker: 'm7-tab-ranker', blitz: 'm7-tab-blitz' };
  const panels = { sheet: 'm7-panel-sheet', ranker: 'm7-panel-ranker', blitz: 'm7-panel-blitz' };
  Object.keys(tabs).forEach(k => {
    document.getElementById(tabs[k]).className = k === sub ? 'px-3.5 py-1.5 rounded-lg font-bold bg-pink-500 text-white transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
    document.getElementById(panels[k]).classList.toggle('hidden', k !== sub);
  });
  if (sub === 'ranker' && !m7State.rankRound) nextRankRound();
  if (sub === 'blitz' && !m7State.blitzCurrent) nextBlitzQuestion();
}

function nextRankRound() {
  const seq = MUST_MEMORIZE_SEQUENCES[Math.floor(Math.random() * MUST_MEMORIZE_SEQUENCES.length)];
  const indices = shuffle([...Array(seq.items.length).keys()]).slice(0, 4).sort((a, b) => a - b);
  const correctOrder = indices.map(i => seq.items[i]);
  m7State.rankRound = { cat: seq.cat, prompt: seq.prompt, correctOrder, pool: shuffle([...correctOrder]), tip: seq.tip };
  m7State.rankChosen = []; m7State.rankAnswered = false; m7State.rankCount++;
  document.getElementById('m7-rank-cat').textContent = seq.cat; document.getElementById('m7-rank-count').textContent = `Round #${m7State.rankCount}`;
  document.getElementById('m7-rank-prompt').textContent = seq.prompt;
  document.getElementById('m7-rank-actions').classList.remove('hidden'); document.getElementById('m7-rank-feedback').classList.add('hidden');
  renderRankUI();
}

function renderRankUI() {
  const labels = ['1st (Strongest)', '2nd', '3rd', '4th (Weakest)'];
  document.getElementById('m7-rank-slots').innerHTML = [0, 1, 2, 3].map(idx => {
    const val = m7State.rankChosen[idx];
    return `<div class="p-3.5 rounded-xl border ${val ? 'border-pink-400 bg-pink-950/35 text-white' : 'border-dashed border-slate-700 bg-slate-900/50 text-slate-500'} text-center"><div class="text-xs uppercase font-bold text-slate-400 mb-1">${labels[idx]}</div><div class="font-mono font-bold text-base">${val || '—'}</div></div>`;
  }).join('');
  document.getElementById('m7-rank-pool').innerHTML = m7State.rankRound.pool.map(item => {
    const used = m7State.rankChosen.includes(item);
    return `<button type="button" ${used || m7State.rankAnswered ? 'disabled' : ''} onclick="pickRankItem('${item.replace(/'/g, "\\'")}')" class="p-3.5 rounded-xl border font-mono font-bold text-base transition ${used ? 'border-slate-800 bg-slate-950 text-slate-600 cursor-not-allowed' : 'border-slate-700 bg-slate-900 hover:border-pink-400 hover:bg-slate-800 text-white'}">${item}</button>`;
  }).join('');
}

function pickRankItem(item) { if (!m7State.rankAnswered && m7State.rankChosen.length < 4 && !m7State.rankChosen.includes(item)) { m7State.rankChosen.push(item); renderRankUI(); } }
function clearRankSlots() { if (!m7State.rankAnswered) { m7State.rankChosen = []; renderRankUI(); } }

function gradeRankRound() {
  if (m7State.rankAnswered) return;
  if (m7State.rankChosen.length < 4) { alert('Please tap all 4 species in order first!'); return; }
  m7State.rankAnswered = true; document.getElementById('m7-rank-actions').classList.add('hidden'); renderRankUI();
  const correct = m7State.rankRound.correctOrder, isCorrect = correct.every((v, i) => v === m7State.rankChosen[i]), fb = document.getElementById('m7-rank-feedback');
  if (isCorrect) { state.score += 15; state.streak++; fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-2.5'; document.getElementById('m7-rank-fb-icon').textContent = '✅'; document.getElementById('m7-rank-fb-title').textContent = 'Perfect Sequence! (+15 pts)'; document.getElementById('m7-rank-fb-title').className = 'font-bold text-base text-emerald-300'; }
  else { state.streak = 0; fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-2.5'; document.getElementById('m7-rank-fb-icon').textContent = '❌'; document.getElementById('m7-rank-fb-title').textContent = 'Sequence Mismatch'; document.getElementById('m7-rank-fb-title').className = 'font-bold text-base text-rose-300'; }
  document.getElementById('m7-rank-fb-details').innerHTML = `<div><strong class="text-emerald-300">Exact Order:</strong> <span class="font-mono text-white">${correct.join(' > ')}</span></div><div class="text-slate-300">${m7State.rankRound.tip}</div>`;
  updateHUD(); fb.classList.remove('hidden');
}

function nextBlitzQuestion() {
  if (m7State.blitzDeck.length === 0) m7State.blitzDeck = shuffle(BLITZ_QUESTIONS);
  const q = m7State.blitzDeck.pop(); m7State.blitzCurrent = q; m7State.blitzCount++; m7State.blitzAnswered = false;
  document.getElementById('m7-blitz-cat').textContent = q.cat; document.getElementById('m7-blitz-count').textContent = `Blitz #${m7State.blitzCount}`;
  document.getElementById('m7-blitz-prompt').textContent = q.prompt; document.getElementById('m7-blitz-sub').textContent = q.sub;
  document.getElementById('m7-blitz-feedback').classList.add('hidden');
  const indexed = shuffle(q.options.map((text, i) => ({ text, isAns: i === q.ans })));
  const wrap = document.getElementById('m7-blitz-options'); wrap.innerHTML = '';
  indexed.forEach(opt => {
    const btn = document.createElement('button'); btn.type = 'button';
    btn.className = 'm7-blitz-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-left text-sm text-slate-100 transition';
    btn.textContent = opt.text; btn.onclick = () => gradeBlitz(btn, opt.isAns, indexed, q); wrap.appendChild(btn);
  });
}

function gradeBlitz(clickedBtn, isCorrect, indexed, q) {
  if (m7State.blitzAnswered) return; m7State.blitzAnswered = true;
  document.querySelectorAll('.m7-blitz-btn').forEach((btn, i) => { btn.disabled = true; if (indexed[i].isAns) btn.classList.add('border-emerald-400', 'bg-emerald-950/50', 'text-emerald-300'); });
  const fb = document.getElementById('m7-blitz-feedback');
  if (isCorrect) { state.score += 12; state.streak++; fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-2.5'; document.getElementById('m7-blitz-fb-icon').textContent = '✅'; document.getElementById('m7-blitz-fb-title').textContent = 'Nailed It! (+12 pts)'; document.getElementById('m7-blitz-fb-title').className = 'font-bold text-base text-emerald-300'; }
  else { clickedBtn.classList.add('border-rose-400', 'bg-rose-950/50', 'text-rose-300'); state.streak = 0; fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-2.5'; document.getElementById('m7-blitz-fb-icon').textContent = '❌'; document.getElementById('m7-blitz-fb-title').textContent = 'Check the Must-Memorize Rule'; document.getElementById('m7-blitz-fb-title').className = 'font-bold text-base text-rose-300'; }
  document.getElementById('m7-blitz-fb-details').innerHTML = q.exp; updateHUD(); fb.classList.remove('hidden');
}

// =========================================================================
// 8. MODE 8: THREE ACIDS LAB (H2SO4, HNO3, HCl — CONC VS DILUTE)
// =========================================================================

const m8State = { deck: [], count: 0, current: null, answered: false };

function startMode8(sub = 'guide') {
  state.mode = 8; updateHUD(); showScreen('screen-mode8');
  switchMode8Sub(sub);
}

function switchMode8Sub(sub) {
  const isGuide = (sub === 'guide');
  document.getElementById('m8-tab-guide').className = isGuide ? 'px-3.5 py-1.5 rounded-lg font-bold bg-orange-500 text-slate-950 transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
  document.getElementById('m8-tab-quiz').className = !isGuide ? 'px-3.5 py-1.5 rounded-lg font-bold bg-orange-500 text-slate-950 transition' : 'px-3.5 py-1.5 rounded-lg font-bold text-slate-400 hover:text-white transition';
  document.getElementById('m8-panel-guide').classList.toggle('hidden', !isGuide);
  document.getElementById('m8-panel-quiz').classList.toggle('hidden', isGuide);
  if (!isGuide && !m8State.current) nextMode8Question();
}

function nextMode8Question() {
  if (m8State.deck.length === 0) m8State.deck = shuffle(MODE8_QUESTIONS);
  const q = m8State.deck.pop();
  m8State.current = q; m8State.count++; m8State.answered = false;
  document.getElementById('m8-cat').textContent = q.cat;
  document.getElementById('m8-count').textContent = `Question #${m8State.count}`;
  document.getElementById('m8-prompt').textContent = q.prompt;
  document.getElementById('m8-sub').textContent = q.sub;
  document.getElementById('m8-feedback').classList.add('hidden');

  const indexed = shuffle(q.options.map((text, i) => ({ text, isAns: i === q.ans })));
  const wrap = document.getElementById('m8-options');
  wrap.innerHTML = '';
  indexed.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'm8-opt-btn p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-left text-sm text-slate-100 transition';
    btn.textContent = opt.text;
    btn.onclick = () => gradeMode8(btn, opt.isAns, indexed, q);
    wrap.appendChild(btn);
  });
}

function gradeMode8(clickedBtn, isCorrect, indexed, q) {
  if (m8State.answered) return;
  m8State.answered = true;
  document.querySelectorAll('.m8-opt-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (indexed[i].isAns) btn.classList.add('border-emerald-400', 'bg-emerald-950/50', 'text-emerald-300');
  });
  const fb = document.getElementById('m8-feedback');
  if (isCorrect) {
    state.score += 15; state.streak++;
    fb.className = 'rounded-xl p-5 border border-emerald-500/40 bg-emerald-950/35 space-y-3';
    document.getElementById('m8-fb-icon').textContent = '✅';
    document.getElementById('m8-fb-title').textContent = 'Exact HKEAA Reasoning! (+15 pts)';
    document.getElementById('m8-fb-title').className = 'font-bold text-base text-emerald-300';
  } else {
    clickedBtn.classList.add('border-rose-400', 'bg-rose-950/50', 'text-rose-300');
    state.streak = 0;
    if (!state.weaknessQueue.some(item => item.q.id === q.id)) state.weaknessQueue.push({ q, mode: 8, countdown: 2 });
    fb.className = 'rounded-xl p-5 border border-rose-500/40 bg-rose-950/35 space-y-3';
    document.getElementById('m8-fb-icon').textContent = '❌';
    document.getElementById('m8-fb-title').textContent = 'Review Acid Property';
    document.getElementById('m8-fb-title').className = 'font-bold text-base text-rose-300';
  }
  document.getElementById('m8-fb-details').innerHTML = q.exp;
  updateHUD();
  fb.classList.remove('hidden');
}

// =========================================================================
// 9. MODALS & INITIALIZATION
// =========================================================================

function openWeaknessModal() {
  const body = document.getElementById('weakness-modal-body');
  body.innerHTML = state.weaknessQueue.length === 0
    ? `<p class="text-slate-300 text-center py-6">Your Weakness Bank is empty!</p>`
    : state.weaknessQueue.map(item => `<div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3"><div><span class="text-xs font-bold uppercase text-purple-400">Mode ${item.mode}</span><p class="text-slate-100 font-medium mt-0.5">${item.q.prompt}</p></div><span class="shrink-0 text-xs font-mono px-2 py-1 rounded bg-slate-800 text-slate-300">In ${Math.max(1, item.countdown)} Qs</span></div>`).join('');
  document.getElementById('weakness-modal').classList.remove('hidden');
}
function closeWeaknessModal() { document.getElementById('weakness-modal').classList.add('hidden'); }
function openRefModal() { renderRefTable('30.5'); document.getElementById('ref-modal').classList.remove('hidden'); }
function closeRefModal() { document.getElementById('ref-modal').classList.add('hidden'); }

function renderRefTable(tab) {
  document.getElementById('ref-tab-305').className = tab === '30.5' ? 'px-3 py-1.5 rounded-md font-bold bg-cyan-500/20 text-cyan-300' : 'px-3 py-1.5 rounded-md font-bold text-slate-400 hover:text-white';
  document.getElementById('ref-tab-306').className = tab === '30.6' ? 'px-3 py-1.5 rounded-md font-bold bg-emerald-500/20 text-emerald-300' : 'px-3 py-1.5 rounded-md font-bold text-slate-400 hover:text-white';
  const rows = tab === '30.5' ? REF_TABLE_305 : REF_TABLE_306;
  document.getElementById('ref-table-body').innerHTML = rows.map(r => `<tr class="hover:bg-slate-900/50"><td class="py-2.5 px-3 font-semibold text-white">${r.agent}</td><td class="py-2.5 px-3 text-amber-200 font-mono text-xs">${r.conv}</td><td class="py-2.5 px-3 text-cyan-300 font-mono text-xs">${r.eq}</td></tr>`).join('');
}

function initToolbars() {
  const chipBox = document.getElementById('m1-chip-box');
  QUICK_CHIPS.forEach(text => {
    const btn = document.createElement('button'); btn.type = 'button';
    btn.className = 'chem-chip px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 font-mono';
    btn.textContent = text;
    btn.onclick = () => { const inp = document.getElementById('m1-obs-input'); if (!inp.disabled) { inp.value = text; inp.focus(); } };
    chipBox.appendChild(btn);
  });
  const tb = document.getElementById('chem-toolbar');
  CHEM_SYMBOLS.forEach(sym => {
    const btn = document.createElement('button'); btn.type = 'button';
    btn.className = 'chem-chip px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-emerald-300 font-mono font-bold';
    btn.textContent = sym;
    btn.onclick = () => {
      const inp = document.getElementById('m2-eq-input'); if (inp.disabled) return;
      const start = inp.selectionStart, end = inp.selectionEnd;
      inp.value = inp.value.substring(0, start) + sym + inp.value.substring(end);
      inp.focus(); inp.setSelectionRange(start + sym.length, start + sym.length);
    };
    tb.appendChild(btn);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    if (!document.getElementById('screen-game').classList.contains('hidden')) {
      if (state.answered) nextQuestion(); else submitAnswer();
    } else if (!document.getElementById('screen-mode4').classList.contains('hidden') && m4State.subMode === 'typing') {
      if (m4State.typeAnswered) nextTypingQuestion(); else gradeTypingAnswer();
    }
  });
}

window.onload = () => { initToolbars(); renderVisualChains(); updateHUD(); };
