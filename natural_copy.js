// =========================================================================
// natural_copy.js — Natural Typography, Grammar & Clean Category Labels
// Removes pill highlights & bolding on category tags while keeping swatches
// =========================================================================
(function () {
  'use strict';
  if (window.__chemNaturalCopyLoaded) return;
  window.__chemNaturalCopyLoaded = true;

  // =======================================================================
  // 1. TYPOGRAPHY & PILL-HIGHLIGHT CLEANUP
  // =======================================================================
  const TYPE_CSS = `
    /* Soften bold overuse across the app */
    .font-extrabold { font-weight: 500 !important; }
    .font-bold { font-weight: 400 !important; }
    .font-semibold { font-weight: 400 !important; }

    /* Reserve bold (700) strictly for main headings */
    h1, h2, h3, #q-prompt, #m11-ext-metal, #m12-salt-name {
      font-weight: 700 !important;
    }

    /* Keep buttons & nav items clean at medium weight */
    .pg-btn-primary, .pg-btn-secondary, header button, nav button {
      font-weight: 500 !important;
    }

    /* Keep answer options & prompts normal weight */
    .m3-opt-btn, .m4-drill-btn, .m5-opt-btn, .m6-opt-btn, .m7-blitz-btn,
    .m8-opt-btn, .m9-opt-btn, .m10-opt-btn, .m11-q-btn, .m12-cat-btn,
    .m12-q-btn, .rev-opt-btn, .pg-mini-opt, p.uppercase.tracking-wider {
      font-weight: 400 !important;
      text-transform: none !important;
      letter-spacing: normal !important;
    }

    /* Flatten category badges & text pills (excludes swatches, avatars & HUD badges) */
    .pg-clean-pill,
    #q-category, #m4-drill-tag, #m4-type-tag, #m5-duel-type,
    #m6-cat, #m7-rank-cat, #m7-blitz-cat, #m8-cat, #m9-cat,
    #m10-cat, #m11-q-cat, #m12-q-cat, #rev-drill-mode-tag {
      background: transparent !important;
      background-color: transparent !important;
      border: none !important;
      box-shadow: none !important;
      padding: 0 !important;
      font-weight: 400 !important;
      text-transform: none !important;
      letter-spacing: normal !important;
      color: #64748b !important;
    }

    html.pg-dark .pg-clean-pill,
    html.pg-dark #q-category, html.pg-dark #m4-drill-tag, html.pg-dark #m4-type-tag,
    html.pg-dark #m5-duel-type, html.pg-dark #m6-cat, html.pg-dark #m7-rank-cat,
    html.pg-dark #m7-blitz-cat, html.pg-dark #m8-cat, html.pg-dark #m9-cat,
    html.pg-dark #m10-cat, html.pg-dark #m11-q-cat, html.pg-dark #m12-q-cat,
    html.pg-dark #rev-drill-mode-tag {
      color: #94a3b8 !important;
    }

    /* Hide unnecessary corner tags */
    .pg-hide-corner {
      display: none !important;
    }
  `;

  if (!document.getElementById('pg-natural-type-css')) {
    const st = document.createElement('style');
    st.id = 'pg-natural-type-css';
    st.textContent = TYPE_CSS;
    document.head.appendChild(st);
  }

  // =======================================================================
  // 2. CLEAN UP UNNECESSARY CORNER PILLS & HIGHLIGHTS
  // =======================================================================
  function cleanCornerTags(root) {
    if (!root) return;

    const hero = document.querySelector('#screen-home > div:first-child');
    if (hero) {
      hero.querySelectorAll('div, span').forEach(el => {
        if (el.children.length === 0) {
          const t = (el.textContent || '').trim();
          if (/^\d+\s+Units\s*[•·]\s*\d+\s+Interactive\s+Exercises$/i.test(t) ||
              /^Interactive\s+Science\s+Lab/i.test(t)) {
            el.classList.add('pg-hide-corner');
          }
        }
      });
    }

    root.querySelectorAll('span').forEach(sp => {
      if (sp.closest('header') || sp.closest('#pg-stat-pill')) return;
      if (sp.id === 'hud-err-count' || sp.id === 'hud-bm-count') return;

      const txt = (sp.textContent || '').trim();
      if (!txt) return; // Keep empty colour swatches untouched

      if (/^Topic\s+\d+(\s*[•·].*)?$/i.test(txt)) {
        sp.classList.add('pg-hide-corner');
      } else if (
        sp.classList.contains('rounded-full') ||
        (sp.classList.contains('border') &&
          (sp.classList.contains('rounded') || sp.classList.contains('rounded-lg') || sp.classList.contains('rounded-md')))
      ) {
        sp.classList.add('pg-clean-pill');
      }
    });
  }

  // =======================================================================
  // 3. REWRITE TOPIC & SUBMODE DESCRIPTIONS
  // =======================================================================
  const NATURAL_TOPICS = {
    metals: {
      title: 'Metals and Reactivity',
      subtitle: 'Explore the reactivity series, metal extraction, oxide colours, and rust prevention.',
      submodes: [
        {
          title: 'Oxide, flame & indicator colours',
          desc: 'Apply colour observations to identify heated oxides, flame tests, and rust indicators.'
        },
        {
          title: 'Colour recall practice',
          desc: 'Write the exact colour changes for metal oxides, flames, and insoluble layers from memory.'
        },
        {
          title: 'Metal extraction methods',
          desc: 'Classify metals into electrolysis of molten ore, carbon reduction, or direct heating.'
        },
        {
          title: 'Metals & rusting practice quiz',
          desc: 'Test your understanding of displacement, steam reactions, and rusting conditions.'
        }
      ]
    },
    acids: {
      title: 'Acids, Bases and Salts',
      subtitle: 'Identify cations with alkalis, prepare soluble and insoluble salts, and analyse titrations.',
      submodes: [
        {
          title: 'Cation identification with alkalis',
          desc: 'Predict precipitate colours and solubility in dropwise and excess NaOH(aq) or NH₃(aq).'
        },
        {
          title: 'Salt preparation methods',
          desc: 'Select precipitation, excess insoluble base, or titration based on salt solubility rules.'
        },
        {
          title: 'Acids & titrations practice quiz',
          desc: 'Apply pH concepts, gas drying rules, indicator choices, and dilution calculations.'
        },
        {
          title: 'Comparing sulphuric, nitric & hydrochloric acids',
          desc: 'Understand how dilute and concentrated acids differ in reactions with metals and non-metals.'
        },
        {
          title: 'Concentrated vs. dilute acids quiz',
          desc: 'Identify evolved gases and chemical tests that distinguish common laboratory acids.'
        }
      ]
    },
    redox: {
      title: 'Redox Reactions and Electrolysis',
      subtitle: 'Track electron transfer, balance half-equations, and predict electrolytic cell products.',
      submodes: [
        {
          title: 'Observable colour changes in redox',
          desc: 'Identify solution colour shifts and determine which species is oxidized or reduced.'
        },
        {
          title: 'Balancing half-equations',
          desc: 'Construct balanced ionic half-equations for common oxidizing and reducing agents.'
        },
        {
          title: 'Oxidation numbers & redox quiz',
          desc: 'Calculate oxidation numbers and apply acid selection and reagent storage rules.'
        },
        {
          title: 'Ion, gas & solid colours',
          desc: 'Recognize the standard colours of aqueous ions, halogen solutions, gases, and solids.'
        },
        {
          title: 'Electrochemical series & reaction feasibility',
          desc: 'Compare oxidizing and reducing strengths to predict whether a reaction occurs.'
        },
        {
          title: 'Electrolysis & chemical cells',
          desc: 'Predict electrode products using ion position, concentration, and electrode material.'
        },
        {
          title: 'Reactivity & power reference chains',
          desc: 'Review the core ordering sequences for metals, oxidizing agents, and anions.'
        },
        {
          title: 'Chemical hazard labels & lab safety',
          desc: 'Match hazardous reagents with their warning symbols and safe handling procedures.'
        }
      ]
    },
    organic: {
      title: 'Organic Chemistry',
      subtitle: 'Connect functional groups across alkanes, alkenes, alcohols, carbonyls, esters, and amides.',
      submodes: [
        {
          title: 'Organic reactions overview',
          desc: 'Review reagents, reaction conditions, and products across all 19 core conversions.'
        },
        {
          title: 'Organic synthesis practice quiz',
          desc: 'Select appropriate reagents and conditions for oxidation, reduction, and hydrolysis.'
        }
      ]
    }
  };

  function applyNaturalCatalog() {
    if (typeof TOPIC_CATALOG === 'undefined') return;
    TOPIC_CATALOG.forEach(topic => {
      const update = NATURAL_TOPICS[topic.id];
      if (!update) return;
      topic.title = update.title;
      topic.subtitle = update.subtitle;
      topic.submodes.forEach((sm, idx) => {
        if (update.submodes[idx]) {
          sm.title = update.submodes[idx].title;
          sm.desc = update.submodes[idx].desc;
        }
      });
    });

    const grid = document.getElementById('topic-hub-grid');
    if (grid && typeof window.renderTopicGrid === 'function') {
      grid.innerHTML = window.renderTopicGrid();
    }
  }

  // =======================================================================
  // 4. REWRITE HERO & SECTION HEADINGS
  // =======================================================================
  function applyNaturalHeroAndHeadings() {
    const hero = document.querySelector('#screen-home > div:first-child');
    if (hero) {
      const h2 = hero.querySelector('h2');
      if (h2) {
        h2.innerHTML = 'Practice Chemistry<br>step by <span class="text-[#10b981]">step.</span>';
      }
      const lead = hero.querySelector('p');
      if (lead) {
        lead.textContent =
          'Work through reactions, balance half-equations, and test your recall of chemical colours and reagents. Any question you miss is saved automatically so you can review it later.';
      }
    }

    const topicsHdr = document.getElementById('pg-topics-heading');
    if (topicsHdr) {
      const h3 = topicsHdr.querySelector('h3');
      const p = topicsHdr.querySelector('p');
      if (h3) h3.textContent = 'Course Units';
      if (p) p.textContent = 'Select a unit to review concepts and practice exercises.';
    }
  }

  // =======================================================================
  // 5. CHEMICAL CAPITALIZATION & ENGLISH GRAMMAR NORMALIZER
  // =======================================================================
  const EXACT_REPLACEMENTS = [
    ['Spot On! Full Marks', 'Correct'],
    ['Spot On! (+15 pts)', 'Correct (+15 pts)'],
    ['Spot On! (+10 pts)', 'Correct (+10 pts)'],
    ['Exact Organic Pathway! (+15 pts)', 'Correct (+15 pts)'],
    ['Exact Precipitate Match! (+12 pts)', 'Correct (+12 pts)'],
    ['Lab Safety Cleared! (+12 pts)', 'Correct (+12 pts)'],
    ['Exact Reasoning! (+15 pts)', 'Correct (+15 pts)'],
    ['Exact Answer! (+15 pts)', 'Correct (+15 pts)'],
    ['Exact Match!', 'Correct'],
    ['Exact Spelling! (+15 pts)', 'Correct (+15 pts)'],
    ['Nailed It! (+12 pts)', 'Correct (+12 pts)'],
    ['Nailed It! (+10 pts)', 'Correct (+10 pts)'],
    ['Not Quite — Added to Weakness Queue', 'Incorrect — saved to Error Log'],
    ['Still Tricky — Keep Reviewing', 'Incorrect — try again later'],
    ['Spot on! Ready for the full lab.', 'Correct. Select a unit below to keep practising.'],
    ['Why CANNOT ', 'Why can\'t '],
    ['Electrolysis of Molten Ore', 'Electrolysis of molten ore'],
    ['Carbon Reduction', 'Carbon reduction'],
    ['Direct Heating', 'Direct heating'],
    ['Focus strictly on questions you got wrong. Clear them once mastered.', 'Review questions you answered incorrectly and remove them once you get them right.'],
    ['Questions you starred to review before exams.', 'Questions you saved to review later.'],
    ['Auto-saves score, errors, bookmarks & topic progress.', 'Save your score, error log, bookmarks, and unit progress in this browser.']
  ];

  const MID_SENTENCE_CHEMICALS = [
    'Unsubstituted amide', 'N-Substituted amide', 'Carboxylic acid',
    'Haloalkane', 'Dihaloalkane', 'Alkane', 'Alkene', 'Alcohol',
    'Aldehyde', 'Ketone', 'Ester', 'Carboxylate', 'Alkylamine',
    'Alkylammonium salt', 'Ammonium salt', 'Ammonia', 'Water',
    'Ammonium nitrate', 'Concentrated sulphuric acid', 'Concentrated nitric acid',
    'Potassium permanganate', 'Potassium dichromate', 'Carbon monoxide',
    'Hydrogen chloride', 'Hydrogen', 'Phosphorus', 'Methane', 'Methanol',
    'Chlorine', 'Bromine', 'Lead', 'Mercury', 'Platinum', 'Nickel', 'Palladium',
    'Aluminium oxide', 'Phosphorus trichloride', 'Oxidizing', 'Corrosive',
    'Flammable', 'Toxic', 'Explosive'
  ];

  const CHEM_REGEX = new RegExp(
    '([a-z0-9°),→⇌]\\s+)(' +
      MID_SENTENCE_CHEMICALS.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') +
    ')\\b',
    'g'
  );

  function normalizeText(val) {
    if (!val) return val;
    let out = val;
    for (const [bad, good] of EXACT_REPLACEMENTS) {
      if (out.includes(bad)) out = out.split(bad).join(good);
    }
    out = out.replace(CHEM_REGEX, (_, prefix, term) => {
      if (term === 'N-Substituted amide') return prefix + 'N-substituted amide';
      return prefix + term.toLowerCase();
    });
    return out;
  }

  function cleanNodePhrases(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const val = node.nodeValue;
      if (!val || !val.trim()) continue;
      const cleaned = normalizeText(val);
      if (cleaned !== val) node.nodeValue = cleaned;
    }
  }

  function runCleanup(root) {
    cleanCornerTags(root || document.body);
    cleanNodePhrases(root || document.body);
  }

  function boot() {
    applyNaturalCatalog();
    applyNaturalHeroAndHeadings();
    runCleanup(document.body);

    setTimeout(() => {
      applyNaturalCatalog();
      applyNaturalHeroAndHeadings();
      runCleanup(document.body);
    }, 120);

    if (typeof MutationObserver !== 'undefined') {
      let timer = 0;
      new MutationObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(() => runCleanup(document.body), 60);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
