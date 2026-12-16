// =========================================================================
// nav_bridge.js — Universal 3-Subject Navigation Bridge
// Connects ScienceSanctuary Hub <-> PhysicsParadise <-> ChemistryPlayground <-> BiologyBloom
// Drop into PhysicsParadise/, ChemistryPlayground/, and BiologyBloom/
// =========================================================================
(function () {
  'use strict';
  if (window.__scienceNavBridgeLoaded) return;
  window.__scienceNavBridgeLoaded = true;

  const PATHS_KEY = 'ss_portal_paths_v2';

  function detectCurrentSite() {
    const title = (document.title || '').toLowerCase();
    const path = (window.location.pathname || '').toLowerCase();
    if (title.includes('biology') || path.includes('bio') || typeof window.BIOLOGY_TOPICS !== 'undefined') {
      return 'biology';
    }
    if (title.includes('physics') || path.includes('phy') || typeof window.PHYSICS_TOPICS !== 'undefined') {
      return 'physics';
    }
    return 'chemistry';
  }

  function resolveLinks() {
    let urls = {
      hub: 'https://cyrus0606.github.io/ScienceSanctuary/',
      phy: 'https://cyrus0606.github.io/phy_paradise/',
      chem: 'https://cyrus0606.github.io/chem_playground/',
      bio: 'https://cyrus0606.github.io/bio_bloom/'
    };

    try {
      const saved = JSON.parse(localStorage.getItem(PATHS_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        ['hub', 'phy', 'chem', 'bio'].forEach(k => {
          if (saved[k] && String(saved[k]).trim()) {
            const v = String(saved[k]).trim();
            urls[k] = v.startsWith('./') ? '.' + v : v;
          }
        });
      }
    } catch (e) {}
    return urls;
  }

  function injectNavLinks() {
    const nav = document.querySelector('header nav');
    if (!nav || document.getElementById('ss-bridge-hub-link')) return;

    const current = detectCurrentSite();
    const urls = resolveLinks();

    // 1. Hub link at the start of <nav>
    const hubLink = document.createElement('a');
    hubLink.id = 'ss-bridge-hub-link';
    hubLink.href = urls.hub;
    hubLink.title = 'Back to ScienceSanctuary Hub';
    hubLink.className = 'px-2.5 sm:px-3 py-1.5 rounded-xl hover:bg-slate-200/60 dark:hover:bg-slate-800 transition whitespace-nowrap inline-flex items-center gap-1';
    hubLink.innerHTML = '<span>←</span><span>Hub</span>';
    nav.insertBefore(hubLink, nav.firstChild);

    // 2. Other two subjects appended at the end of <nav>
    const subjects = [
      { id: 'physics', label: 'Physics', url: urls.phy, accent: 'hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400' },
      { id: 'chemistry', label: 'Chemistry', url: urls.chem, accent: 'hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400' },
      { id: 'biology', label: 'Biology', url: urls.bio, accent: 'hover:bg-teal-500/10 hover:text-teal-600 dark:hover:text-teal-400' }
    ];

    subjects.forEach(s => {
      if (s.id === current) return;
      const a = document.createElement('a');
      a.id = 'ss-bridge-' + s.id + '-link';
      a.href = s.url;
      a.title = 'Switch to ' + s.label;
      a.className = `px-2.5 sm:px-3 py-1.5 rounded-xl transition whitespace-nowrap inline-flex items-center gap-1 ${s.accent}`;
      a.innerHTML = `<span>${s.label}</span><span>↗</span>`;
      nav.appendChild(a);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectNavLinks);
  } else {
    injectNavLinks();
  }
})();
