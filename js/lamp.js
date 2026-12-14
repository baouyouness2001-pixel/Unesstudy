/* ==========================================================================
   lamp.js — مشهد المصباح الافتتاحي + الطبقة الزجاجية (index فقط)
   غرفة معتمة + مصباح معلّق + زر لامع: الضغط يشعل النور، فتصبح بطاقة الدخول
   زجاجاً مضيئاً وتحصل خانة الاسم على التركيز. الزر قابل للوحة المفاتيح
   (aria-pressed + focus ring) ويبدّل النور في أي وقت.
   طبقة بصرية فقط: لا تلمس أي منطق موجود، وفشلها لا يؤثر على الموقع أبداً.
   ========================================================================== */

(function () {
  'use strict';

  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var LAMP_KEY = 'yb-lamp-on';
  /* بيئات الاختبار الآلي (Playwright/Selenium): لا مشهد افتتاحي — نور مباشر */
  var AUTOMATED = navigator.webdriver === true;

  function lsGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function lsSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (e) {}
  }

  /* ---------- بناء عناصر المشهد ---------- */

  var SYMBOLS = ['\u2211', '\u222B', '\u2200', '\u2203', '\u03C0', '\u221A', '\u221E', '\u0394'];

  function buildAurora() {
    var d = document.createElement('div');
    d.className = 'glass-aurora';
    d.setAttribute('aria-hidden', 'true');
    document.body.appendChild(d);
  }

  function buildSymbols() {
    var wrap = document.createElement('div');
    wrap.className = 'glass-symbols';
    wrap.setAttribute('aria-hidden', 'true');
    var spots = [
      { left: '8%',  top: '14%', size: '4.6rem', depth: 0.9, spin: '14s', dir: 'normal' },
      { left: '86%', top: '20%', size: '3.4rem', depth: 0.5, spin: '19s', dir: 'reverse' },
      { left: '16%', top: '66%', size: '3.8rem', depth: 0.7, spin: '17s', dir: 'reverse' },
      { left: '78%', top: '58%', size: '5.2rem', depth: 1.0, spin: '13s', dir: 'normal' },
      { left: '30%', top: '34%', size: '2.8rem', depth: 0.35, spin: '22s', dir: 'normal' },
      { left: '62%', top: '80%', size: '3.2rem', depth: 0.6, spin: '18s', dir: 'reverse' },
      { left: '90%', top: '44%', size: '2.6rem', depth: 0.4, spin: '21s', dir: 'normal' },
      { left: '6%',  top: '42%', size: '3.0rem', depth: 0.55, spin: '20s', dir: 'reverse' }
    ];
    for (var i = 0; i < SYMBOLS.length; i++) {
      var s = spots[i];
      var outer = document.createElement('span');
      outer.className = 'gsym';
      outer.style.left = s.left;
      outer.style.top = s.top;
      outer.style.fontSize = s.size;
      outer.style.setProperty('--d', s.depth);
      outer.style.setProperty('--spin', s.spin);
      outer.style.setProperty('--dir', s.dir);
      var inner = document.createElement('span');
      inner.className = 'gsym-in';
      inner.textContent = SYMBOLS[i];
      outer.appendChild(inner);
      wrap.appendChild(outer);
    }
    document.body.appendChild(wrap);
    return wrap;
  }

  /* بارالاكس الرموز مع مؤشر الماوس */
  function initSymbolParallax(wrap) {
    if (REDUCED || !FINE_POINTER) return;
    window.addEventListener('pointermove', function (e) {
      var px = (e.clientX / window.innerWidth) * 2 - 1;
      var py = (e.clientY / window.innerHeight) * 2 - 1;
      wrap.style.setProperty('--px', px.toFixed(3));
      wrap.style.setProperty('--py', py.toFixed(3));
    }, { passive: true });
  }

  /* ---------- إمالة البطاقات ثلاثية الأبعاد + البريق الضوئي ---------- */

  function initCardTilt() {
    if (REDUCED || !FINE_POINTER) return;
    /* بطاقة الدخول مستثناة: لها حركة طفو مستمرة في scene3d.css */
    var cards = document.querySelectorAll('.hero.card, .soon.card, .chapters-grid .chap-card:not(.is-locked)');
    Array.prototype.forEach.call(cards, function (card) {
      var armed = false;
      function arm() {
        if (armed) return;
        armed = true;
        card.classList.add('tilt-host');
        card.classList.add('tilt-on');
        var glare = document.createElement('span');
        glare.className = 'tilt-glare';
        glare.setAttribute('aria-hidden', 'true');
        card.appendChild(glare);
        card.removeEventListener('animationend', arm);
      }
      /* لا نفعّل الإمالة إلا بعد انتهاء حركة الدخول حتى لا تتعارض معها */
      if (REDUCED) return;
      card.addEventListener('animationend', arm);
      setTimeout(arm, 2600); /* شبكة أمان لو لم يكتمل الـ animationend */
      card.addEventListener('pointermove', function (e) {
        if (!armed) return;
        var r = card.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5;
        var ny = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--tx', (-ny * 5).toFixed(2) + 'deg');
        card.style.setProperty('--ty', (nx * 6).toFixed(2) + 'deg');
        card.style.setProperty('--gx', ((nx + 0.5) * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', ((ny + 0.5) * 100).toFixed(1) + '%');
      }, { passive: true });
      card.addEventListener('pointerleave', function () {
        if (!armed) return;
        card.style.setProperty('--tx', '0deg');
        card.style.setProperty('--ty', '0deg');
      }, { passive: true });
    });
  }

  /* ---------- مشهد المصباح ---------- */

  var SVG_NS = 'http://www.w3.org/2000/svg';

  function buildBulbSvg() {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 46 54');
    svg.setAttribute('class', 'lamp-filament');
    svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', 'M23 14 v6 M23 20 l-7 5 7 5 -7 5 7 5 4 -4 M23 20 l7 5 -7 5 7 5 -4 4');
    svg.appendChild(p);
    return svg;
  }

  function buildToggleIcon() {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    function el(name, attrs) {
      var n = document.createElementNS(SVG_NS, name);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      return n;
    }
    svg.appendChild(el('circle', { cx: '12', cy: '10', r: '6', fill: 'none', 'stroke-width': '1.6', class: 'fil-stroke' }));
    svg.appendChild(el('path', { d: 'M10 19 h4 M10.5 21.5 h3', fill: 'none', 'stroke-width': '1.6', class: 'fil-stroke' }));
    svg.appendChild(el('path', { d: 'M12 6.5 l-1.6 2.4 h3.2 L12 11.3', fill: 'none', 'stroke-width': '1.3', class: 'fil-stroke' }));
    return svg;
  }

  function buildLampScene() {
    var scene = document.createElement('div');
    scene.id = 'lamp-scene';
    scene.setAttribute('role', 'dialog');
    scene.setAttribute('aria-label', 'مشهد إشعال المصباح');

    var dim = document.createElement('div');
    dim.className = 'lamp-dim lamp-exit';
    scene.appendChild(dim);

    var cone = document.createElement('div');
    cone.className = 'lamp-cone lamp-exit';
    scene.appendChild(cone);

    var glow = document.createElement('div');
    glow.className = 'lamp-glow lamp-exit';
    scene.appendChild(glow);

    var fig = document.createElement('div');
    fig.id = 'lamp-fig';
    fig.className = 'lamp-exit';
    fig.setAttribute('aria-hidden', 'true');

    var cord = document.createElement('div');
    cord.className = 'lamp-cord';
    var shade = document.createElement('div');
    shade.className = 'lamp-shade';
    var bulb = document.createElement('div');
    bulb.className = 'lamp-bulb';
    bulb.appendChild(buildBulbSvg());

    fig.appendChild(cord);
    fig.appendChild(shade);
    fig.appendChild(bulb);
    scene.appendChild(fig);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lamp-btn';
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', '\u0627\u0636\u063A\u0637 \u0644\u0625\u0634\u0639\u0627\u0644 \u0627\u0644\u0645\u0635\u0628\u0627\u062D'); // اضغط لإشعال المصباح
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.4" fill="#ffd98e"/><g fill="none" stroke="#ffd98e" stroke-width="1.7" stroke-linecap="round"><path d="M12 3.2v2.6M12 18.2v2.6M3.2 12h2.6M18.2 12h2.6M5.8 5.8l1.8 1.8M16.4 16.4l1.8 1.8M18.2 5.8l-1.8 1.8M7.6 16.4l-1.8 1.8"/></g></svg>';
    scene.appendChild(btn);

    var hint = document.createElement('div');
    hint.className = 'lamp-hint lamp-exit';
    hint.textContent = '\u0627\u0636\u063A\u0637 \u0627\u0644\u0632\u0631 \u0644\u0625\u0634\u0639\u0627\u0644 \u0627\u0644\u0646\u0648\u0631'; // اضغط الزر لإشعال النور
    scene.appendChild(hint);

    return scene;
  }

  function spawnDust(cone) {
    if (REDUCED) return;
    for (var i = 0; i < 16; i++) {
      var m = document.createElement('span');
      m.className = 'lamp-dust';
      var size = (2 + Math.random() * 2.4).toFixed(1) + 'px';
      m.style.width = size;
      m.style.height = size;
      m.style.left = (18 + Math.random() * 64).toFixed(1) + '%';
      m.style.top = (6 + Math.random() * 82).toFixed(1) + '%';
      m.style.setProperty('--dur', (3.5 + Math.random() * 4.5).toFixed(2) + 's');
      m.style.setProperty('--del', (Math.random() * 3).toFixed(2) + 's');
      m.style.setProperty('--dx', ((Math.random() - 0.5) * 34).toFixed(1) + 'px');
      m.style.setProperty('--dy', (-16 - Math.random() * 30).toFixed(1) + 'px');
      cone.appendChild(m);
    }
  }

  /* ---------- منطق المشهد ---------- */

  var sceneOn = false; /* النور مشعل حالياً داخل المشهد */

  function pressLamp(scene, btn, cone) {
    if (!sceneOn) {
      sceneOn = true;
      btn.setAttribute('aria-pressed', 'true');
      btn.setAttribute('aria-label', '\u0627\u0636\u063A\u0637 \u0644\u0625\u0637\u0641\u0627\u0621 \u0627\u0644\u0645\u0635\u0628\u0627\u062D'); // اضغط لإطفاء المصباح
      scene.classList.add('is-pressed');
      scene.classList.add('is-on');
      spawnDust(cone);
      lsSet(LAMP_KEY, '1');
      /* بعد مشهد الإشعال: ننير الصفحة ونخرج المصباح للأعلى */
      var lightDelay = REDUCED ? 350 : 1250;
      window.setTimeout(function () {
        document.body.classList.add('lamp-lit');
        scene.classList.add('is-fading');
        var focusInput = document.getElementById('name-input');
        var gate = document.getElementById('gate');
        if (focusInput && gate && !gate.hidden) {
          window.setTimeout(function () { focusInput.focus(); }, REDUCED ? 380 : 900);
        }
        window.setTimeout(function () {
          if (scene.parentNode) scene.parentNode.removeChild(scene);
        }, REDUCED ? 420 : 1000);
      }, lightDelay);
    } else {
      /* تبديل: إطفاء قبل اكتمال الخروج */
      sceneOn = false;
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', '\u0627\u0636\u063A\u0637 \u0644\u0625\u0634\u0639\u0627\u0644 \u0627\u0644\u0645\u0635\u0628\u0627\u062D');
      scene.classList.remove('is-on');
      scene.classList.remove('is-pressed');
      lsSet(LAMP_KEY, '');
    }
  }

  function startLampScene() {
    var scene = buildLampScene();
    var cone = scene.querySelector('.lamp-cone');
    var btn = scene.querySelector('.lamp-btn');
    document.body.appendChild(scene);
    btn.addEventListener('click', function () { pressLamp(scene, btn, cone); });
    /* فرار آمن بلوحة المفاتيح: Escape يُشعل النور ويغلق المشهد */
    scene.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !sceneOn) pressLamp(scene, btn, cone);
    });
  }

  /* زر المصباح الصغير الدائم */
  function buildToggle() {
    var t = document.createElement('button');
    t.type = 'button';
    t.className = 'lamp-toggle';
    t.setAttribute('aria-pressed', 'true');
    t.setAttribute('aria-label', '\u0645\u0635\u0628\u0627\u062D \u0627\u0644\u0645\u0648\u0642\u0639 \u2014 \u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0646\u0648\u0631'); // مصباح الموقع — تبديل النور
    t.setAttribute('title', '\u0645\u0635\u0628\u0627\u062D \u0627\u0644\u0645\u0648\u0642\u0639');
    t.appendChild(buildToggleIcon());
    var dimSoft = document.createElement('div');
    dimSoft.className = 'lamp-dim--soft';
    dimSoft.setAttribute('aria-hidden', 'true');
    document.body.appendChild(dimSoft);
    t.addEventListener('click', function () {
      var off = document.body.classList.toggle('lamp-off');
      t.setAttribute('aria-pressed', off ? 'false' : 'true');
    });
    document.body.appendChild(t);
  }

  /* ---------- الإقلاع ---------- */

  function boot() {
    document.body.classList.add('lamp-page');
    buildAurora();
    var symWrap = buildSymbols();
    initSymbolParallax(symWrap);
    initCardTilt();
    buildToggle();

    /* مشهد الافتتاح للزائر الجديد فقط (بدون اسم محفوظ وبدون سابق إشعال) */
    var needsScene = !AUTOMATED && !lsGet('yb-name') && !lsGet(LAMP_KEY);
    if (!needsScene) {
      document.body.classList.add('lamp-lit');
      return;
    }

    /* ننتظر قرار home.js: إما شاشة الدخول أو الصفحة الرئيسية (زائر عائد) */
    var tries = 0;
    var timer = window.setInterval(function () {
      tries++;
      var gate = document.getElementById('gate');
      var home = document.getElementById('home');
      var gateVisible = gate && !gate.hidden;
      var homeVisible = home && !home.hidden;
      if (gateVisible) {
        window.clearInterval(timer);
        startLampScene();
      } else if (homeVisible || tries > 60) {
        /* زائر أصبح عائداً أو مهلة انتهت: لا مشهد، نور مباشر */
        window.clearInterval(timer);
        document.body.classList.add('lamp-lit');
        lsSet(LAMP_KEY, '1');
      }
    }, 150);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      try { boot(); } catch (e) { document.body.classList.add('lamp-lit'); }
    });
  } else {
    try { boot(); } catch (e) { document.body.classList.add('lamp-lit'); }
  }
})();
