// =========================================================================
// natural_copy.js — Khan Academy-style instructional copy for ChemistryPlayground
// Replaces AI-sounding taglines & gamified jargon with clear, natural phrasing
// =========================================================================
(function () {
  'use strict';
  if (window.__chemNaturalCopyLoaded) return;
  window.__chemNaturalCopyLoaded = true;

  // =======================================================================
  // 1. REWRITE TOPIC & SUBMODE DESCRIPTIONS (Khan Academy "Understand / Apply" style)
  // =======================================================================
  const NATURAL_TOPICS = {
    metals: {
      title: 'Metals and Reactivity',
      subtitle: 'Explore the reactivity series, metal extraction, oxide colours, and rust prevention.',
      submodes: [
        {
          title: 'Oxide, Flame & Indicator Colours',
          desc: 'Apply colour observations to identify heated oxides, flame tests, and rust indicators.'
        },
        {
          title: 'Colour Recall Practice',
          desc: 'Write the exact colour changes for metal oxides, flames, and insoluble layers from memory.'
        },
        {
          title: 'Metal Extraction Methods',
          desc: 'Classify metals into electrolysis of molten ore, carbon reduction, or direct heating.'
        },
        {
          title: 'Metals & Rusting Practice Quiz',
          desc: 'Test your understanding of displacement, steam reactions, and rusting conditions.'
        }
      ]
    },
    acids: {
      title: 'Acids, Bases and Salts',
      subtitle: 'Identify cations with alkalis, prepare soluble and insoluble salts, and analyse titrations.',
      submodes: [
        {
          title: 'Cation Identification with Alkalis',
          desc: 'Predict precipitate colours and solubility in dropwise and excess NaOH(aq) or NH₃(aq).'
        },
        {
          title: 'Salt Preparation Methods',
          desc: 'Select precipitation, excess insoluble base, or titration based on salt solubility rules.'
        },
        {
          title: 'Acids & Titrations Practice Quiz',
          desc: 'Apply pH concepts, gas drying rules, indicator choices, and dilution calculations.'
        },
        {
          title: 'Comparing Sulphuric, Nitric & Hydrochloric Acids',
          desc: 'Understand how dilute and concentrated acids differ in reactions with metals and non-metals.'
        },
        {
          title: 'Concentrated vs. Dilute Acids Quiz',
          desc: 'Identify evolved gases and chemical tests that distinguish common laboratory acids.'
        }
      ]
    },
    redox: {
      title: 'Redox Reactions and Electrolysis',
      subtitle: 'Track electron transfer, balance half-equations, and predict electrolytic cell products.',
      submodes: [
        {
          title: 'Observable Colour Changes in Redox',
          desc: 'Identify solution colour shifts and determine which species is oxidized or reduced.'
        },
        {
          title: 'Balancing Half-Equations',
          desc: 'Construct balanced ionic half-equations for common oxidizing and reducing agents.'
        },
        {
          title: 'Oxidation Numbers & Redox Quiz',
          desc: 'Calculate oxidation numbers and apply acid selection and reagent storage rules.'
        },
        {
          title: 'Ion, Gas & Solid Colours',
          desc: 'Recognize the standard colours of aqueous ions, halogen solutions, gases, and solids.'
        },
        {
          title: 'Electrochemical Series & Reaction Feasibility',
          desc: 'Compare oxidizing and reducing strengths to predict whether a reaction occurs.'
        },
        {
          title: 'Electrolysis & Chemical Cells',
          desc: 'Predict electrode products using ion position, concentration, and electrode material.'
        },
        {
          title: 'Reactivity & Power Reference Chains',
          desc: 'Review the core ordering sequences for metals, oxidizing agents, and anions.'
        },
        {
          title: 'Chemical Hazard Labels & Lab Safety',
          desc: 'Match hazardous reagents with their warning symbols and safe handling procedures.'
        }
      ]
    },
    organic: {
      title: 'Organic Chemistry',
      subtitle: 'Connect functional groups across alkanes, alkenes, alcohols, carbonyls, esters, and amides.',
      submodes: [
        {
          title: 'Organic Reactions Overview',
          desc: 'Review reagents, reaction conditions, and products across all 19 core conversions.'
        },
        {
          title: 'Organic Synthesis Practice Quiz',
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
  // 2. REWRITE HERO & SECTION HEADINGS IN PLAIN INSTRUCTIONAL ENGLISH
  // =======================================================================
  function applyNaturalHeroAndHeadings() {
    const hero = document.querySelector('#screen-home > div:first-child');
    if (hero) {
      const badge = hero.querySelector('.inline-flex');
      if (badge) {
        badge.innerHTML = '<span>4 Units</span><span>•</span><span>19 Interactive Exercises</span>';
      }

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
  // 3. CLEAN UP AI-SOUNDING PHRASES IN DYNAMIC FEEDBACK & REVIEW SCREENS
  // =======================================================================
  const PHRASE_MAP = [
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
    ['Not Quite — Added to Weakness Queue', 'Incorrect — Saved to Error Log'],
    ['Still Tricky — Keep Reviewing', 'Incorrect — Try Again Later'],
    ['Focus strictly on questions you got wrong. Clear them once mastered.', 'Review questions you answered incorrectly and remove them once you get them right.'],
    ['Questions you starred to review before exams.', 'Questions you saved to review later.'],
    ['Auto-saves score, errors, bookmarks & topic progress.', 'Save your score, error log, bookmarks, and unit progress in this browser.'],
    ['Spot on! Ready for the full lab.', 'Correct. Select a unit below to keep practising.']
  ];

  function cleanNodePhrases(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      let val = node.nodeValue;
      if (!val) continue;
      let changed = false;
      for (const [bad, good] of PHRASE_MAP) {
        if (val.includes(bad)) {
          val = val.split(bad).join(good);
          changed = true;
        }
      }
      if (changed) node.nodeValue = val;
    }
  }

  function boot() {
    applyNaturalCatalog();
    applyNaturalHeroAndHeadings();
    cleanNodePhrases(document.body);

    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(muts => {
        for (const m of muts) {
          if (m.type === 'childList') {
            m.addedNodes.forEach(n => {
              if (n.nodeType === 1 || n.nodeType === 3) {
                cleanNodePhrases(n.nodeType === 3 ? n.parentNode : n);
              }
            });
          } else if (m.type === 'characterData' && m.target) {
            cleanNodePhrases(m.target.parentNode);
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