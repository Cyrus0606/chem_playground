/* ==========================================================================
   enhancements.js — topic sorting + UI polish
   Drop-in: <script src="enhancements.js"></script>   (load LAST)
   ========================================================================== */
(function () {
  'use strict';
  if (window.__enhLoaded) return;
  window.__enhLoaded = true;

  var REDUCED = false;
  try { REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  /* =======================================================================
     1. STYLES
     ======================================================================= */
  var CSS = `
/* ---------- typography ---------- */
:where(h1){ letter-spacing:-0.025em; }
:where(h2,h3){ letter-spacing:-0.015em; }
:where(p){ line-height:1.65; }

/* ---------- card hover lift + glow ---------- */
:where(.glass-card){
  transition:
    transform .4s cubic-bezier(0.16,1,0.3,1),
    box-shadow .4s cubic-bezier(0.16,1,0.3,1),
    border-color .35s cubic-bezier(0.16,1,0.3,1);
}
:where(.glass-card):hover{
  transform:translateY(-3px);
  box-shadow:
    0 22px 50px -22px rgba(99,102,241,.38),
    0 10px 24px -12px rgba(0,0,0,.45);
}

/* ---------- button polish ---------- */
:where(button){
  transition:
    transform .14s ease,
    box-shadow .2s ease,
    background-color .2s ease,
    border-color .2s ease,
    color .2s ease;
}
:where(button):hover:not(:disabled){
  transform:translateY(-1px);
  box-shadow:0 6px 18px -8px rgba(99,102,241,.35);
}
:where(button):active:not(:disabled){
  transform:translateY(0) scale(.98);
  box-shadow:none;
}
:where(button):focus-visible{
  outline:2px solid #818cf8;
  outline-offset:2px;
}
:where(button):disabled{ cursor:not-allowed; opacity:.55; }

/* ---------- selection & scrollbar ---------- */
::selection{ background:rgba(129,140,248,.35); color:#fff; }
::-webkit-scrollbar{ width:10px; height:10px; }
::-webkit-scrollbar-track{ background:rgba(15,23,42,.5); }
::-webkit-scrollbar-thumb{
  background:linear-gradient(180deg,#334155,#1e293b);
  border-radius:10px;
  border:2px solid rgba(15,23,42,.6);
}
::-webkit-scrollbar-thumb:hover{
  background:linear-gradient(180deg,#475569,#334155);
}

/* ---------- scroll-in reveal ---------- */
.ui-reveal{ opacity:0; transform:translateY(14px); }
.ui-reveal.ui-reveal-in{
  animation:uiRevealIn .55s cubic-bezier(0.16,1,0.3,1) both;
}
@keyframes uiRevealIn{
  from{ opacity:0; transform:translateY(14px); }
  to  { opacity:1; transform:translateY(0); }
}

/* ---------- icon float on card hover ---------- */
.ui-float-on-hover{ display:inline-block; }
:where(.glass-card):hover .ui-float-on-hover{
  animation:uiFloat 1.4s ease-in-out infinite;
}
@keyframes uiFloat{
  0%,100%{ transform:translateY(0) rotate(0); }
  50%    { transform:translateY(-4px) rotate(-3deg); }
}

@media (prefers-reduced-motion: reduce){
  :where(.glass-card):hover{ transform:none; }
  :where(button):hover:not(:disabled){ transform:none; }
  .ui-reveal{ opacity:1; transform:none; animation:none !important; }
  .ui-float-on-hover{ animation:none !important; }
}
`;
  if (!document.getElementById('enh-polish-styles')) {
    var st = document.createElement('style');
    st.id = 'enh-polish-styles';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  /* =======================================================================
     2. TOPIC SORTING
     ======================================================================= */
  var NUM_RE = /(?:topic|mode|chapter|unit|section|part|lesson|mode)\s*[-_:# ]?\s*(\d+(?:\.\d+)?)/i;
  var ATTRS  = ['data-topic','data-topic-num','data-mode','data-order','data-sort','data-index'];

  function parseKey(v) {
    var m = String(v).match(/(\d+)(?:\.(\d+))?/);
    if (!m) return null;
    return [parseInt(m[1], 10), m[2] !== undefined ? parseInt(m[2], 10) : -1];
  }

  function extractKey(el) {
    if (!el || el.nodeType !== 1) return [Infinity, 0];
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute(ATTRS[i]);
      if (v !== null && v !== '') {
        var k = parseKey(v);
        if (k) return k;
      }
    }
    if (el.id) {
      var m1 = el.id.match(NUM_RE) || el.id.match(/(\d+)(?:\.(\d+))?/);
      if (m1) return [parseInt(m1[1], 10), m1[2] !== undefined ? parseInt(m1[2], 10) : -1];
    }
    var txt = (el.textContent || '').slice(0, 200);
    var m2 = txt.match(NUM_RE) || txt.match(/(\d+)(?:\.(\d+))?/);
    if (m2) return [parseInt(m2[1], 10), m2[2] !== undefined ? parseInt(m2[2], 10) : -1];
    return [Infinity, 0];
  }

  function cmp(a, b) {
    if (a[0] !== b[0]) return a[0] - b[0];
    return a[1] - b[1];
  }

  function sortHost(host) {
    if (!host) return;
    var kids = [];
    for (var i = 0; i < host.children.length; i++) {
      var k = host.children[i];
      if (k.nodeType === 1 && (k.classList.length > 0 || k.id)) kids.push(k);
    }
    if (kids.length < 2) return;

    var infos  = kids.map(function (el) { return { el: el, k: extractKey(el) }; });
    var sorted = infos.slice().sort(function (a, b) { return cmp(a.k, b.k); });

    var needs = false;
    for (var j = 0; j < infos.length; j++) {
      if (infos[j].el !== sorted[j].el) { needs = true; break; }
    }
    if (!needs) return;

    if (REDUCED) {
      var frag0 = document.createDocumentFragment();
      sorted.forEach(function (x) { frag0.appendChild(x.el); });
      host.appendChild(frag0);
      return;
    }

    /* subtle fade so the reorder is not jarring */
    host.style.transition = 'opacity .22s ease';
    host.style.opacity = '0.55';
    setTimeout(function () {
      var frag = document.createDocumentFragment();
      sorted.forEach(function (x) { frag.appendChild(x.el); });
      host.appendChild(frag);
      host.style.opacity = '1';
      setTimeout(function () { host.style.transition = ''; }, 320);
    }, 180);
  }

  function scanHosts() {
    /* known containers first */
    ['topic-hub-grid','topic-submodes-view','topic-hub','submodes-grid','topic-grid']
      .forEach(function (id) {
        var h = document.getElementById(id);
        if (h) sortHost(h);
      });
    /* heuristic: any grid container with 2+ card-looking children */
    document.querySelectorAll('[id$="grid"], [class*="topic-grid"], [class*="cards-grid"]')
      .forEach(function (h) {
        if (h.children.length >= 2) sortHost(h);
      });
  }

  /* =======================================================================
     3. SCROLL-IN REVEAL + CARD ENHANCEMENT
     ======================================================================= */
  var revealObserver = null;
  if (!REDUCED && 'IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('ui-reveal-in');
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  }

  var EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

  function enhanceCard(el) {
    if (!el || el.nodeType !== 1 || el.__enhCard) return;
    el.__enhCard = true;

    /* icon float on hover — emoji spans or small SVGs only */
    el.querySelectorAll(':scope > span, :scope > div > span, :scope svg').forEach(function (s) {
      if (s.classList.contains('ui-float-on-hover')) return;
      var txt = (s.textContent || '').trim();
      if (s.tagName.toLowerCase() === 'svg') {
        if (s.getBoundingClientRect().width < 60) s.classList.add('ui-float-on-hover');
      } else if (txt.length > 0 && txt.length <= 8 && EMOJI_RE.test(txt)) {
        s.classList.add('ui-float-on-hover');
      }
    });

    /* scroll reveal */
    if (revealObserver && !el.classList.contains('ui-reveal') &&
        el.classList.contains('glass-card')) {
      el.classList.add('ui-reveal');
      revealObserver.observe(el);
    }
  }

  function enhanceAll() {
    document.querySelectorAll('.glass-card').forEach(enhanceCard);
  }

  /* =======================================================================
     4. BOOT
     ======================================================================= */
  function boot() {
    scanHosts();
    enhanceAll();

    if (document.body && typeof MutationObserver !== 'undefined') {
      var debounce = 0;
      new MutationObserver(function () {
        clearTimeout(debounce);
        debounce = setTimeout(function () {
          scanHosts();
          enhanceAll();
        }, 140);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();