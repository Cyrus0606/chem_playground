// =========================================================================
// nav_bridge.js — Cross-Site Navigation Bridge (Hub <-> Physics <-> Chemistry)
// Drop this single file into BOTH PhysicsParadise/ and ChemistryPlayground/
// and add <script src="nav_bridge.js"></script> before </body> in index.html
// =========================================================================
(function () {
  'use strict';
  if (window.__scienceNavBridgeLoaded) return;
  window.__scienceNavBridgeLoaded = true;

  const PATHS_KEY = 'ss_portal_paths_v1';

  // Detect whether this page is PhysicsParadise or ChemistryPlayground
  function detectCurrentSite() {
    const title = (document.title || '').toLowerCase();
    const path = (window.location.pathname || '').toLowerCase();
    if (title.includes('physics') || path.includes('physics') || typeof window.PHYSICS_TOPICS !== 'undefined') {
      return 'physics';
    }
    return 'chemistry';
  }

  function resolveLinks(currentSite) {
    // Default relative paths assuming folder structure:
    // ScienceSanctuary/
    //   ├── index.html
    //   ├── PhysicsParadise/index.html
    //   └── ChemistryPlayground/index.html
    let hubUrl = 'https://cyrus0606.github.io/ScienceSanctuary/';
    let phyUrl = 'https://cyrus0606.github.io/phy_paradise/';
    let chemUrl = 'https://cyrus0606.github.io/chem_playground/';

    try {
      const saved = JSON.parse(localStorage.getItem(PATHS_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        if (saved.hub) hubUrl = saved.hub.trim();
        if (saved.phy) {
          // If saved in portal as './PhysicsParadise/index.html', convert to '../PhysicsParadise/index.html' when inside a subfolder
          phyUrl = saved.phy.startsWith('./') ? '.' + saved.phy : saved.phy;
        }
        if (saved.chem) {
          chemUrl = saved.chem.startsWith('./') ? '.' + saved.chem : saved.chem;
        }
      }
    } catch (e) {}

    return {
      hub: hubUrl,
      targetUrl: currentSite === 'physics' ? chemUrl : phyUrl,
      targetLabel: currentSite === 'physics' ? 'Chemistry' : 'Physics',
      targetAccent: currentSite === 'physics'
        ? 'hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400'
        : 'hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400'
    };
  }

  function injectNavLinks() {
    const nav = document.querySelector('header nav');
    if (!nav || document.getElementById('ss-bridge-hub-link')) return;

    const currentSite = detectCurrentSite();
    const links = resolveLinks(currentSite);

    // 1. Hub link (inserted at the start of <nav>)
    const hubLink = document.createElement('a');
    hubLink.id = 'ss-bridge-hub-link';
    hubLink.href = links.hub;
    hubLink.title = 'Back to ScienceSanctuary Hub';
    hubLink.className = 'px-2.5 sm:px-3 py-1.5 rounded-xl hover:bg-slate-200/60 dark:hover:bg-slate-800 transition whitespace-nowrap inline-flex items-center gap-1';
    hubLink.innerHTML = '<span>←</span><span>Hub</span>';

    // 2. Cross-subject link (Physics -> Chemistry, or Chemistry -> Physics)
    const switchLink = document.createElement('a');
    switchLink.id = 'ss-bridge-switch-link';
    switchLink.href = links.targetUrl;
    switchLink.title = `Switch to ${links.targetLabel}`;
    switchLink.className = `px-2.5 sm:px-3 py-1.5 rounded-xl transition whitespace-nowrap inline-flex items-center gap-1 ${links.targetAccent}`;
    switchLink.innerHTML = `<span>${links.targetLabel}</span><span>↗</span>`;

    nav.insertBefore(hubLink, nav.firstChild);
    nav.appendChild(switchLink);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectNavLinks);
  } else {
    injectNavLinks();
  }
})();
