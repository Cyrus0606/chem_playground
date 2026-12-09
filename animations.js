/* ==========================================================================
   animations.js — standalone UI-polish plugin for the HKDSE Chemistry quiz
   Usage:  <script src="animations.js"></script>   (just before </body>)
   Does NOT modify index.html / app.js / topic_hub.js / acids_lab.js
   ========================================================================== */
(function () {
  'use strict';

  if (window.__chemAnimLoaded) return;
  window.__chemAnimLoaded = true;

  var REDUCED = false;
  try { REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  /* =======================================================================
     1. STYLES  (keyframes use cubic-bezier(0.16, 1, 0.3, 1))
     ======================================================================= */
  var CSS = `
:root{--anim-ease:cubic-bezier(0.16,1,0.3,1);}

/* ------------------------- keyframes ------------------------- */
@keyframes animFadeUp{from{opacity:0;transform:translate3d(0,14px,0)}to{opacity:1;transform:translate3d(0,0,0)}}
@keyframes animCardIn{from{opacity:0;transform:translate3d(0,10px,0) scale(.985)}to{opacity:1;transform:translate3d(0,0,0) scale(1)}}
@keyframes animGlowGreen{
  0%{box-shadow:0 0 0 0 rgba(16,185,129,0)}
  35%{box-shadow:0 0 0 6px rgba(16,185,129,.25),0 0 26px rgba(16,185,129,.42)}
  100%{box-shadow:0 0 0 0 rgba(16,185,129,0)}
}
@keyframes animShakeX{
  0%,100%{transform:translate3d(0,0,0)}
  12%{transform:translate3d(-7px,0,0)}
  26%{transform:translate3d(6px,0,0)}
  40%{transform:translate3d(-5px,0,0)}
  54%{transform:translate3d(4px,0,0)}
  68%{transform:translate3d(-3px,0,0)}
  82%{transform:translate3d(2px,0,0)}
}
@keyframes animFloatPts{
  0%{opacity:0;transform:translate(-50%,8px) scale(.75)}
  18%{opacity:1;transform:translate(-50%,-4px) scale(1.06)}
  65%{opacity:1;transform:translate(-50%,-22px) scale(1)}
  100%{opacity:0;transform:translate(-50%,-42px) scale(.9)}
}
@keyframes animFlamePulse{
  0%,100%{transform:scale(1);filter:none}
  30%{transform:scale(1.3);filter:drop-shadow(0 0 9px rgba(251,146,60,.95))}
  65%{transform:scale(.94)}
}
@keyframes animConfettiFall{
  0%{opacity:0;transform:translate3d(0,-16px,0) rotate(0deg) scale(.6)}
  12%{opacity:1}
  100%{opacity:0;transform:translate3d(var(--dx,0px),var(--dy,260px),0) rotate(var(--rot,540deg)) scale(1)}
}
@keyframes animBubbleRise{
  0%{transform:translateY(0);opacity:0}
  20%{opacity:.9}
  100%{transform:translateY(-18px);opacity:0}
}
@keyframes animProgressGrow{from{transform:scaleX(0)}to{transform:scaleX(1)}}

/* ------------------------- screen / card entrances ------------------------- */
.anim-screen-in{animation:animFadeUp .22s cubic-bezier(0.16,1,0.3,1) both}
.anim-card-in{animation:animCardIn .34s cubic-bezier(0.16,1,0.3,1) both}

/* ------------------------- feedback effects ------------------------- */
.anim-glow-correct{animation:animGlowGreen .9s cubic-bezier(0.16,1,0.3,1) 1}
.anim-shake-wrong{animation:animShakeX .48s cubic-bezier(0.16,1,0.3,1) 1}
.anim-flame-pulse{animation:animFlamePulse .9s cubic-bezier(0.16,1,0.3,1) 1;transform-origin:center}

/* ------------------------- floating +pts badge ------------------------- */
.anim-pts-badge{
  position:absolute;left:50%;top:-4px;z-index:80;pointer-events:none;
  font-size:12px;font-weight:800;letter-spacing:.02em;color:#34d399;
  text-shadow:0 0 10px rgba(52,211,153,.7);
  white-space:nowrap;
  animation:animFloatPts 1s cubic-bezier(0.16,1,0.3,1) forwards;
}

/* ------------------------- confetti ------------------------- */
.anim-confetti-layer{position:fixed;inset:0;z-index:9998;pointer-events:none;overflow:hidden}
.anim-confetti-piece{
  position:absolute;top:-22px;border-radius:2px;opacity:0;will-change:transform,opacity;
  animation:animConfettiFall 1.5s cubic-bezier(0.16,1,0.3,1) forwards;
}

/* ------------------------- loading overlay ------------------------- */
#chem-load-overlay{
  position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(120% 90% at 50% 30%,#0b1220 0%,#050810 72%);
  color:#e2e8f0;pointer-events:none;opacity:1;visibility:visible;
  transition:opacity .42s ease,visibility .42s ease;
}
#chem-load-overlay.chem-load-out{opacity:0;visibility:hidden}
.chem-load-inner{width:min(86vw,330px);display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center}
.chem-flask{width:96px;height:96px;filter:drop-shadow(0 0 20px rgba(56,189,248,.35))}
.chem-bub{transform-box:fill-box;transform-origin:center;animation:animBubbleRise 1.5s ease-in-out infinite}
.chem-bub.b1{animation-delay:0s}
.chem-bub.b2{animation-delay:.32s}
.chem-bub.b3{animation-delay:.62s}
.chem-bub.b4{animation-delay:.92s}
.chem-load-title{font-size:11px;letter-spacing:.34em;text-transform:uppercase;font-weight:800;color:#67e8f9}
.chem-load-tip{
  min-height:40px;font-size:12.5px;line-height:1.5;color:#94a3b8;
  opacity:0;transform:translateY(6px);
  transition:opacity .2s ease,transform .2s ease;
}
.chem-load-bar{width:100%;height:5px;border-radius:999px;background:rgba(148,163,184,.16);overflow:hidden}
.chem-load-bar-fill{
  height:100%;width:100%;border-radius:999px;transform:scaleX(0);transform-origin:left center;
  background:linear-gradient(90deg,#22d3ee,#818cf8,#e879f9);
  animation:animProgressGrow .9s cubic-bezier(0.16,1,0.3,1) forwards;
}

/* ------------------------- reduced motion ------------------------- */
@media (prefers-reduced-motion: reduce){
  .anim-screen-in,.anim-card-in,.anim-glow-correct,.anim-shake-wrong,
  .anim-flame-pulse,.anim-pts-badge,.anim-confetti-piece,
  .chem-bub,.chem-load-bar-fill{animation:none !important}
  .anim-screen-in,.anim-card-in{opacity:1 !important;transform:none !important}
  .chem-load-tip{transition:none !important}
}
`;

  function injectStyles() {
    if (document.getElementById('chem-anim-styles')) return;
    var s = document.createElement('style');
    s.id = 'chem-anim-styles';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  /* =======================================================================
     2. LOADING OVERLAY
     ======================================================================= */
  var TIPS = [
    'MnO\u2084\u207B(aq) is purple \u2014 Mn\u00B2\u207A(aq) is colourless.',
    '\u201CAn Ox\u201D \u2014 oxidation ALWAYS happens at the anode.',
    'Add conc. H\u2082SO\u2084 to water; never water to the acid.',
    'Fe\u00B2\u207A(aq) is pale green, Fe\u00B3\u207A(aq) is yellow.',
    'Zn(OH)\u2082 redissolves in BOTH excess NaOH and excess NH\u2083.',
    'Dilute HCl can acidify K\u2082Cr\u2082O\u2087 but NEVER KMnO\u2084.',
    'Cl\u2082 is greenish yellow \u2014 write the exact HKEAA colour.',
    'A diluted strong acid is still a STRONG acid.',
    'Use solid Na\u2082CO\u2083 to compare acid strength by gas rate.',
    'Back titration: warm the mixture to drive off NH\u2083(g).'
  ];

  function buildOverlay() {
    if (document.getElementById('chem-load-overlay')) return null;
    var el = document.createElement('div');
    el.id = 'chem-load-overlay';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML =
      '<div class="chem-load-inner">' +
        '<svg class="chem-flask" viewBox="0 0 100 100" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="chemLiqGrad" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#22d3ee"></stop>' +
              '<stop offset="100%" stop-color="#6366f1"></stop>' +
            '</linearGradient>' +
          '</defs>' +
          '<path d="M42 14 L58 14 L58 36 L80 78 A10 10 0 0 1 71 92 L29 92 A10 10 0 0 1 20 78 L42 36 Z" ' +
                'fill="none" stroke="rgba(148,163,184,.6)" stroke-width="2.6" stroke-linejoin="round"></path>' +
          '<path d="M26.5 66 L73.5 66 L80 78 A10 10 0 0 1 71 92 L29 92 A10 10 0 0 1 20 78 Z" ' +
                'fill="url(#chemLiqGrad)" opacity="0.78"></path>' +
          '<rect x="41" y="8" width="18" height="5.5" rx="2.75" fill="rgba(148,163,184,.6)"></rect>' +
          '<circle class="chem-bub b1" cx="42" cy="86" r="2.6" fill="#e0f2fe"></circle>' +
          '<circle class="chem-bub b2" cx="56" cy="88" r="2" fill="#e0f2fe"></circle>' +
          '<circle class="chem-bub b3" cx="49" cy="82" r="3.2" fill="#e0f2fe"></circle>' +
          '<circle class="chem-bub b4" cx="63" cy="84" r="2.2" fill="#e0f2fe"></circle>' +
        '</svg>' +
        '<div class="chem-load-title">HKDSE Chemistry</div>' +
        '<div class="chem-load-tip" id="chem-load-tip"></div>' +
        '<div class="chem-load-bar"><div class="chem-load-bar-fill"></div></div>' +
      '</div>';
    document.body.appendChild(el);
    return el;
  }

  function runOverlay() {
    if (!document.body) return;
    var el = buildOverlay();
    if (!el) return;

    var tipEl = el.querySelector('#chem-load-tip');
    var idx = 0;
    var showTip = function () {
      if (!tipEl) return;
      tipEl.style.opacity = '0';
      tipEl.style.transform = 'translateY(6px)';
      window.setTimeout(function () {
        tipEl.textContent = TIPS[idx % TIPS.length];
        idx++;
        tipEl.style.opacity = '1';
        tipEl.style.transform = 'translateY(0)';
      }, REDUCED ? 0 : 120);
    };
    showTip();
    var tipTimer = window.setInterval(showTip, REDUCED ? 520 : 320);

    var HOLD = REDUCED ? 320 : 900;
    window.setTimeout(function () {
      window.clearInterval(tipTimer);
      el.classList.add('chem-load-out');
      window.setTimeout(function () {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      }, REDUCED ? 40 : 460);
    }, HOLD);
  }

  /* =======================================================================
     3a. SCREEN SWITCH ANIMATION + CARD STAGGER
     ======================================================================= */
  var STAGGER_HOSTS = ['topic-hub-grid', 'topic-submodes-view'];

  function isVisible(el) {
    if (!el) return false;
    if (el.classList && el.classList.contains('hidden')) return false;
    return el.offsetParent !== null || el.getClientRects().length > 0;
  }

  function replayClass(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth; /* force reflow */
    el.classList.add(cls);
  }

  function staggerCards() {
    if (REDUCED) return;
    for (var h = 0; h < STAGGER_HOSTS.length; h++) {
      var host = document.getElementById(STAGGER_HOSTS[h]);
      if (!host || !isVisible(host)) continue;
      var kids = host.children;
      var limit = Math.min(kids.length, 24);
      for (var i = 0; i < limit; i++) {
        (function (k, delay) {
          if (!k || k.nodeType !== 1) return;
          k.style.animationDelay = delay + 'ms';
          replayClass(k, 'anim-card-in');
          window.setTimeout(function () {
            k.style.animationDelay = '';
            k.classList.remove('anim-card-in');
          }, 700 + delay);
        })(kids[i], i * 35);
      }
    }
  }

  // Dedupe: if showScreen is wrapped multiple times (animations.js + acids_lab.js),
  // the same id may reach animateScreen twice within a few ms. Suppress duplicates.
  var lastAnimId = '';
  var lastAnimTime = 0;

  function animateScreen(id) {
    var now = Date.now();
    if (id === lastAnimId && now - lastAnimTime < 500) return;
    lastAnimId = id; lastAnimTime = now;

    var el = document.getElementById(id);
    if (!el || !isVisible(el)) return;
    if (!REDUCED) replayClass(el, 'anim-screen-in');
    staggerCards();
  }

  function wrapShowScreen() {
    var orig = window.showScreen;
    if (typeof orig !== 'function' || orig.__animWrapped) return;
    var wrapped = function (id) {
      var res = orig.apply(this, arguments);
      try {
        window.requestAnimationFrame(function () { animateScreen(id); });
      } catch (e) { /* noop */ }
      return res;
    };
    wrapped.__animWrapped = true;
    window.showScreen = wrapped;
  }

  /* =======================================================================
     3b. HUD — SCORE ROLL-UP, +PTS BADGE, FLAME PULSE
     ======================================================================= */
  var lastScore = null;
  var lastStreak = null;
  var rollRAF = 0;

  function getState() {
    try {
      if (typeof state !== 'undefined' && state) return state;
    } catch (e) { /* TDZ / not defined */ }
    return null;
  }

  function readScore() {
    var st = getState();
    return (st && typeof st.score === 'number') ? st.score : null;
  }

  function readStreak() {
    var st = getState();
    return (st && typeof st.streak === 'number') ? st.streak : 0;
  }

  function rollScore(el, from, to) {
    var raw = (el.textContent || '').trim();
    if (!/^\d+$/.test(raw)) return;         /* keep non-numeric formats intact */
    if (REDUCED) { el.textContent = String(to); return; }
    if (rollRAF) window.cancelAnimationFrame(rollRAF);
    var dur = 460;
    var start = 0;
    var tick = function (now) {
      if (!start) start = now;
      var t = Math.min(1, (now - start) / dur);
      var e = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(from + (to - from) * e));
      if (t < 1) rollRAF = window.requestAnimationFrame(tick);
      else { el.textContent = String(to); rollRAF = 0; }
    };
    rollRAF = window.requestAnimationFrame(tick);
  }

  function floatPts(anchor, amount) {
    if (REDUCED || !anchor || amount <= 0) return;
    var host = anchor.parentElement || anchor;
    try {
      if (window.getComputedStyle(host).position === 'static') host.style.position = 'relative';
    } catch (e) { host.style.position = 'relative'; }
    var badge = document.createElement('span');
    badge.className = 'anim-pts-badge';
    badge.textContent = '+' + amount;
    host.appendChild(badge);
    window.setTimeout(function () {
      if (badge && badge.parentNode) badge.parentNode.removeChild(badge);
    }, 1150);
  }

  function pulseFlame() {
    var flame = document.getElementById('hud-flame');
    if (!flame || REDUCED) return;
    flame.classList.remove('anim-flame-pulse');
    void flame.offsetWidth;
    flame.classList.add('anim-flame-pulse');
    window.setTimeout(function () { flame.classList.remove('anim-flame-pulse'); }, 950);
  }

  function afterUpdateHUD(before) {
    var now = readScore();
    if (now !== null && before !== null && now > before) {
      var scoreEl = document.getElementById('hud-score');
      if (scoreEl) {
        rollScore(scoreEl, before, now);
        floatPts(scoreEl, now - before);
      }
    }
    if (now !== null) lastScore = now;

    var streak = readStreak();
    if (typeof streak === 'number') {
      if (streak >= 3 && (lastStreak === null || streak > lastStreak)) pulseFlame();
      lastStreak = streak;
    }
  }

  function wrapUpdateHUD() {
    var orig = window.updateHUD;
    if (typeof orig !== 'function' || orig.__animWrapped) return;
    var wrapped = function () {
      var before = lastScore;
      var res = orig.apply(this, arguments);
      try { afterUpdateHUD(before); } catch (e) { /* noop */ }
      return res;
    };
    wrapped.__animWrapped = true;
    window.updateHUD = wrapped;
    if (lastScore === null) lastScore = readScore();
    if (lastStreak === null) lastStreak = readStreak();
  }

  /* =======================================================================
     4. MUTATION OBSERVER — FEEDBACK BANNERS + CONFETTI
     ======================================================================= */
  var classSig = new WeakMap();   /* el -> last animated signature */
  var lastFx = new WeakMap();     /* el -> timestamp of last effect */
  var lastConfetti = 0;

  function cooled(el, ms) {
    var t = lastFx.get(el) || 0;
    var now = Date.now();
    if (now - t < ms) return false;
    lastFx.set(el, now);
    return true;
  }

  function burstConfetti() {
    if (REDUCED) return;
    var now = Date.now();
    if (now - lastConfetti < 1500) return;
    lastConfetti = now;

    var COLORS = ['#22d3ee', '#818cf8', '#f472b6', '#34d399', '#fbbf24', '#f87171'];
    var layer = document.createElement('div');
    layer.className = 'anim-confetti-layer';

    for (var i = 0; i < 26; i++) {
      var p = document.createElement('i');
      p.className = 'anim-confetti-piece';
      p.style.left = (Math.random() * 100) + 'vw';
      p.style.width = (5 + Math.random() * 5) + 'px';
      p.style.height = (8 + Math.random() * 8) + 'px';
      p.style.background = COLORS[i % COLORS.length];
      p.style.animationDelay = (Math.random() * 150) + 'ms';
      p.style.setProperty('--dx', ((Math.random() * 2 - 1) * 90).toFixed(1) + 'px');
      p.style.setProperty('--dy', (180 + Math.random() * 220).toFixed(1) + 'px');
      p.style.setProperty('--rot', (360 + Math.random() * 720).toFixed(0) + 'deg');
      layer.appendChild(p);
    }
    document.body.appendChild(layer);
    window.setTimeout(function () {
      if (layer && layer.parentNode) layer.parentNode.removeChild(layer);
    }, 2300);
  }

  function maybeRoundComplete(el) {
    if (!el || el.nodeType !== 1 || !isVisible(el)) return;
    var txt = (el.textContent || '').slice(0, 260);
    if (/round\s*(complete|over|finished)|session\s*complete|quiz\s*complete|well\s*done|all\s*\d+\s*questions/i.test(txt)) {
      burstConfetti();
    }
  }

  var BANNER_RE = /\bspace-y-[\d.]+\b/;
  var ROUNDED_RE = /\brounded-(?:xl|2xl|lg)\b/;
  var BORDER_RE = /\bborder\b/;
  var OK_RE = /(emerald|green)/;
  var BAD_RE = /(rose|red)/;

  function handleClassChange(el) {
    if (!el || el.nodeType !== 1) return;
    var cls = el.getAttribute('class') || '';
    if (el.classList.contains('hidden')) return;

    /* summary screen appears */
    if (el.id === 'screen-summary') {
      maybeRoundComplete(el);
      return;
    }

    if (!BANNER_RE.test(cls) || !ROUNDED_RE.test(cls) || !BORDER_RE.test(cls)) return;

    var isOk = OK_RE.test(cls) && !BAD_RE.test(cls);
    var isBad = BAD_RE.test(cls) && !OK_RE.test(cls);
    if (!isOk && !isBad) return;

    var sig = (isOk ? 'ok|' : 'bad|') + (el.textContent || '').trim().slice(0, 140);
    if (classSig.get(el) === sig) return;
    classSig.set(el, sig);

    if (isOk) {
      if (!cooled(el, 350)) return;
      el.classList.remove('anim-glow-correct');
      void el.offsetWidth;
      el.classList.add('anim-glow-correct');
      window.setTimeout(function () { el.classList.remove('anim-glow-correct'); }, 1000);
    } else {
      if (!cooled(el, 350)) return;
      el.classList.remove('anim-shake-wrong');
      void el.offsetWidth;
      el.classList.add('anim-shake-wrong');
      window.setTimeout(function () { el.classList.remove('anim-shake-wrong'); }, 620);
    }

    maybeRoundComplete(el);
  }

  function startObserver() {
    if (!document.body || typeof MutationObserver === 'undefined') return;
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'attributes' && m.attributeName === 'class') {
          handleClassChange(m.target);
        } else if (m.type === 'childList' && m.addedNodes && m.addedNodes.length) {
          for (var j = 0; j < m.addedNodes.length; j++) {
            var n = m.addedNodes[j];
            if (n && n.nodeType === 1 && n.id === 'screen-summary') burstConfetti();
          }
        }
      }
    });
    mo.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
      childList: true,
      subtree: true
    });
  }

  /* =======================================================================
     5. BOOT
     ======================================================================= */
  function init() {
    injectStyles();
    runOverlay();
    wrapShowScreen();
    wrapUpdateHUD();
    startObserver();

    /* Re-wrap in case another plugin replaces the globals slightly later.
       Safe with the dedupe in animateScreen (no double animation). */
    var tries = 0;
    var guard = window.setInterval(function () {
      tries++;
      try {
        if (typeof window.showScreen === 'function' && !window.showScreen.__animWrapped) wrapShowScreen();
        if (typeof window.updateHUD === 'function' && !window.updateHUD.__animWrapped) wrapUpdateHUD();
      } catch (e) { /* noop */ }
      if (tries > 15) window.clearInterval(guard);
    }, 700);
  }

  if (document.body) {
    init();
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
