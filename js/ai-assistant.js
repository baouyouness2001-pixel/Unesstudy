/* ==========================================================================
   ai-assistant.js — إعادة تصميم Unesstudy AI بالكامل (الواجهة فقط)
   ------------------------------------------------------------------
   نفس سلوك النسخة السابقة تماماً: نفس الرابط (POST /chat)، نفس بيانات
   الإرسال {message}، نفس مصادقة Google (window.UnesstudyAuth)، ونفس
   عرض {answer}. لا يوجد أي مفتاح API هنا ولا أي طلب خارجي جديد.
   ما هو جديد: شكل الأيقونة، عالم المحادثة، عرض الجواب تدريجياً،
   Markdown + KaTeX (مكتبة موجودة أصلاً في vendor/katex)، واتجاه كل فقرة.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- أدوات صغيرة مستقلة (لا تعتمد على ترتيب تحميل main.js) ---------- */
  function aiGet(key, def) {
    try { var v = localStorage.getItem(key); return (v === null) ? def : JSON.parse(v); }
    catch (e) { return def; }
  }
  function aiSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function lowPowerDevice() {
    try {
      if (navigator.connection && navigator.connection.saveData) return true;
      if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return true;
    } catch (e) {}
    return false;
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- شعار البومة (SVG أصلي بألوان الموقع) ----------
     كل الحركات (رفرفة الجفن، تمايل الطاقية) تكون عبر CSS،
     فبدون CSS أو مع تقليل الحركات تبقى نسخة ساكنة نظيفة. */
  var AI_OWL =
    '<svg class="ai-owl" viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">' +
      '<polygon points="32,3 53,11.5 32,20 11,11.5" fill="#F5B301"/>' +
      '<ellipse cx="32" cy="19.5" rx="11" ry="3.4" fill="#d99f00"/>' +
      '<circle cx="32" cy="10.5" r="2" fill="#16265B"/>' +
      '<path class="ai-owl-tassel" d="M50 11.5 q5 7 0 13.5" stroke="#E02027" stroke-width="2" stroke-linecap="round" fill="none"/>' +
      '<circle cx="50" cy="26.5" r="2.6" fill="#E02027"/>' +
      '<path d="M15 30 L19.5 15.5 L25.5 25.5 Z" fill="#1a2f68"/>' +
      '<path d="M49 30 L44.5 15.5 L38.5 25.5 Z" fill="#1a2f68"/>' +
      '<circle cx="32" cy="38" r="20" fill="#1e3a7a" stroke="#ffffff" stroke-width="1.4"/>' +
      '<ellipse cx="13.6" cy="45" rx="3.4" ry="8" fill="#16265B" transform="rotate(14 13.6 45)"/>' +
      '<ellipse cx="50.4" cy="45" rx="3.4" ry="8" fill="#16265B" transform="rotate(-14 50.4 45)"/>' +
      '<ellipse cx="32" cy="51" rx="10" ry="7.5" fill="#f4f7ff"/>' +
      '<g class="ai-owl-eyes">' +
        '<circle cx="24.5" cy="35.5" r="8" fill="#ffffff"/>' +
        '<circle cx="39.5" cy="35.5" r="8" fill="#ffffff"/>' +
        '<circle class="ai-owl-pupil" cx="25.5" cy="36.5" r="3.4" fill="#16265B"/>' +
        '<circle class="ai-owl-pupil" cx="40.5" cy="36.5" r="3.4" fill="#16265B"/>' +
      '</g>' +
      '<path d="M28.6 42.6 L35.4 42.6 L32 47.6 Z" fill="#E8A500"/>' +
    '</svg>';

  /* أيقونات صغيرة */
  var AI_ICON_SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></svg>';
  var AI_ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  var AI_ICON_DOTS = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>';
  var AI_ICON_COPY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
  var AI_ICON_REDO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>';
  var AI_ICON_DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14m-6-6 6 6 6-6"/></svg>';

  var MAX_CHARS = 4000;

  /* ======================================================================
     1) محوّل Markdown مصغّر وآمن (بدون أي مكتبة خارجية)
        - تهريب HTML أولاً ثم تطبيق التنسيق ⇒ لا حقن من جواب النموذج
        - يدعم: العناوين، القوائم، الجداول، الاقتباس، **غامق**، *مائل*،
          `شيفرة داخل السطر`، وكتل ```شيفرة``` مع لغة وزر نسخ
        - الصيغ الرياضية تبقى كما هي لتحوّلها KaTeX لاحقاً على DOM
     ====================================================================== */
  /*
   * عزل المقاطع اللاتينية داخل النص العربي حتى لا يعيد محرك bidi ترتيب
   * الكلمات الفرنسية أو علامات الترقيم. تُترك المعادلات وكتل الشيفرة كما هي.
   */
  function isolateBidiRuns(html) {
    var mathParts = [];
    html = String(html).replace(/\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$[^$\n]+\$/g, function (match) {
      var token = String.fromCharCode(0xE000 + mathParts.length);
      mathParts.push(match);
      return token;
    });

    var inCode = 0;
    var result = html.split(/(<[^>]+>)/g).map(function (part) {
      if (/^<code\b/i.test(part)) { inCode++; return part; }
      if (/^<\/code\b/i.test(part)) { inCode = Math.max(0, inCode - 1); return part; }
      if (inCode || part.charAt(0) === "<") return part;
      return part.replace(/(?=[\p{Script=Latin}\p{N}])[\p{Script=Latin}\p{M}\p{N}\p{S}\t .,!?;:()[\]{}'"’/&%$#@=+–—…«»‹›-]+/gu,
        '<span class="ai-ltr" dir="ltr">$&</span>');
    }).join("");

    return result.replace(/[\uE000-\uF8FF]/g, function (token) {
      return mathParts[token.charCodeAt(0) - 0xE000] || token;
    });
  }

  function inlineMd(text) {
    var s = escapeHtml(text);
    s = s.replace(/`([^`\n]+)`/g, '<code class="ai-icode">$1</code>');
    s = s.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?،؛]|$)/g, "$1<em>$2</em>");
    return isolateBidiRuns(s);
  }

  function renderMarkdown(raw) {
    var text = String(raw || "").replace(/\r\n?/g, "\n");
    var blocks = [];
    var lines = text.split("\n");
    var i = 0;

    /* كتل الشيفرة ```lang أولاً */
    while (i < lines.length) {
      var fence = lines[i].match(/^\s*```(\w*)\s*$/);
      if (fence) {
        var lang = fence[1] || "code";
        var buf = [];
        i++;
        while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) { buf.push(lines[i]); i++; }
        i++; /* تخطّي إغلاق ``` */
        blocks.push({
          type: "code", lang: lang, text: buf.join("\n"),
          html: '<div class="ai-code" dir="ltr">' +
                  '<div class="ai-code-head"><span class="ai-code-lang">' + escapeHtml(lang) + "</span>" +
                  '<button type="button" class="ai-code-copy" aria-label="نسخ الشيفرة">' + AI_ICON_COPY + "نسخ</button></div>" +
                  "<pre><code>" + escapeHtml(buf.join("\n")) + "</code></pre></div>"
        });
        continue;
      }
      /* جدول */
      if (/^\s*\|.+\|\s*$/.test(lines[i]) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
        var head = splitRow(lines[i]);
        i += 2;
        var rows = [];
        while (i < lines.length && /^\s*\|.+\|\s*$/.test(lines[i])) { rows.push(splitRow(lines[i])); i++; }
        var tHtml = '<div class="ai-table" dir="auto"><table><thead><tr>';
        head.forEach(function (h) { tHtml += '<th dir="auto">' + inlineMd(h) + "</th>"; });
        tHtml += "</tr></thead><tbody>";
        rows.forEach(function (r) {
          tHtml += "<tr>";
          head.forEach(function (h, c) { tHtml += '<td dir="auto">' + inlineMd(r[c] || "") + "</td>"; });
          tHtml += "</tr>";
        });
        tHtml += "</tbody></table></div>";
        blocks.push({ type: "rich", html: tHtml });
        continue;
      }
      /* عنوان */
      var h = lines[i].match(/^\s*(#{1,4})\s+(.*)$/);
      if (h) {
        var lvl = Math.min(h[1].length + 2, 6);
        blocks.push({ type: "rich", html: "<h" + lvl + ' dir="auto">' + inlineMd(h[2]) + "</h" + lvl + ">" });
        i++;
        continue;
      }
      /* قائمة */
      if (/^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        var ordered = /^\s*\d+\./.test(lines[i]);
        var items = [];
        while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ""));
          i++;
        }
        var lHtml = "<" + (ordered ? "ol" : "ul") + ' dir="auto">';
        items.forEach(function (it) { lHtml += '<li dir="auto">' + inlineMd(it) + "</li>"; });
        lHtml += "</" + (ordered ? "ol" : "ul") + ">";
        blocks.push({ type: "rich", html: lHtml });
        continue;
      }
      /* اقتباس */
      if (/^\s*>\s?/.test(lines[i])) {
        var q = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) { q.push(lines[i].replace(/^\s*>\s?/, "")); i++; }
        blocks.push({ type: "rich", html: '<blockquote dir="auto">' + inlineMd(q.join(" ")) + "</blockquote>" });
        continue;
      }
      /* سطر فارغ */
      if (!lines[i].trim()) { i++; continue; }
      /* فقرة عادية */
      var p = [];
      while (i < lines.length && lines[i].trim() &&
             !/^\s*```/.test(lines[i]) && !/^\s*(#{1,4})\s+/.test(lines[i]) &&
             !/^\s*([-*]|\d+\.)\s+/.test(lines[i]) && !/^\s*>\s?/.test(lines[i]) &&
             !/^\s*\|.+\|\s*$/.test(lines[i])) {
        p.push(lines[i].trim());
        i++;
      }
      var pText = p.join("\n");
      var hasSyntax = /\*\*|`|\\\(|\\\[|\$\$|^\s*[-*#>|]|\|/.test(pText);
      blocks.push({
        type: hasSyntax ? "rich" : "text",
        text: pText,
        html: '<p dir="auto">' + inlineMd(pText).replace(/\n/g, "<br>") + "</p>"
      });
    }
    return blocks;
  }

  function splitRow(line) {
    return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return c.trim(); });
  }

  /* هل الكتلة قابلة للكشف كلمة بكلمة؟ (نص عادي بلا أي صيغة أو رمز تنسيق) */
  function isPlainRevealable(block) {
    return block.type === "text" && !/[*`~#>|\$\\]|<|&/.test(block.text);
  }

  /* ======================================================================
     2) أجواء «العالم» — نجوم ورموز رياضية تنزلق بهدوء (canvas خفيف)
        - يتوقف تماماً عندما تكون الtab مخفية أو مع تقليل الحركات
        - يُعطَّل تلقائياً على الأجهزة الضعيفة أو مع توفير البيانات
     ====================================================================== */
  var AI_SYMBOLS = ["∑", "∫", "π", "√", "∞", "{ }", "←", "λ", "θ", "∀", "Δ", "f(x)"];

  function startAtmosphere(canvas) {
    var reduced = prefersReducedMotion();
    if (reduced || lowPowerDevice() || !canvas || !canvas.getContext) return null;
    var ctx = canvas.getContext("2d");
    var raf = 0, running = false, W = 0, H = 0, dpr = 1;
    var stars = [], syms = [];
    var t = 0;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width; H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function seed() {
      stars = [];
      for (var s = 0; s < 46; s++) {
        stars.push({
          x: Math.random(), y: Math.random(),
          r: 0.6 + Math.random() * 1.3,
          layer: Math.random() < 0.5 ? 0.12 : 0.3, /* سرعتان ⇒ parallax خفيف */
          tw: Math.random() * Math.PI * 2
        });
      }
      syms = [];
      for (var k = 0; k < 12; k++) {
        syms.push({
          x: Math.random(), y: Math.random(),
          ch: AI_SYMBOLS[k % AI_SYMBOLS.length],
          size: 12 + Math.random() * 16,
          speed: 0.008 + Math.random() * 0.016,
          drift: (Math.random() - 0.5) * 0.01,
          alpha: 0.05 + Math.random() * 0.07
        });
      }
    }
    function frame() {
      if (!running) return;
      t += 0.016;
      ctx.clearRect(0, 0, W, H);
      var bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "rgba(13,22,52,0.97)");
      bg.addColorStop(0.55, "rgba(22,38,91,0.97)");
      bg.addColorStop(1, "rgba(30,58,122,0.97)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      /* نجوم */
      stars.forEach(function (st) {
        st.y -= st.layer * 0.0009; if (st.y < -0.02) st.y = 1.02;
        var tw = 0.55 + 0.45 * Math.sin(t * 1.7 + st.tw);
        ctx.beginPath();
        ctx.arc(st.x * W, st.y * H, st.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(226,233,255," + (0.5 * tw).toFixed(3) + ")";
        ctx.fill();
      });
      /* رموز تسبح ببطء */
      syms.forEach(function (sy) {
        sy.y -= sy.speed * 0.016;
        sy.x += sy.drift * 0.016;
        if (sy.y < -0.08) { sy.y = 1.08; sy.x = Math.random(); }
        if (sy.x < -0.08) sy.x = 1.08; if (sy.x > 1.08) sy.x = -0.08;
        ctx.font = sy.size + 'px "Cairo", serif';
        ctx.fillStyle = "rgba(140,170,255," + sy.alpha.toFixed(3) + ")";
        ctx.fillText(sy.ch, sy.x * W, sy.y * H);
      });
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (running || document.hidden || prefersReducedMotion()) return;
      running = true;
      resize();
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
    }
    seed();
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });
    if (window.ResizeObserver) {
      new ResizeObserver(function () { resize(); }).observe(canvas);
    }
    start();
    return { stop: stop };
  }

  /* ======================================================================
     3) الوحدة الرئيسية
     ====================================================================== */
  function mount(fabRoot) {
    if (!fabRoot || document.getElementById("uness-ai-open")) return null;

    /* ----- بناء أيقونة الإطلاق ----- */
    var stack = document.createElement("div");
    stack.className = "fab-stack";
    stack.id = "fab-stack";

    var hintSeen = aiGet("yb-ai-hint-seen", false);
    var hintHtml = hintSeen ? "" : '<span class="ai-hint" aria-hidden="true">اسألني</span>';

    stack.innerHTML =
      '<button class="uness-ai-fab" id="uness-ai-open" type="button" aria-label="افتح Unesstudy AI" aria-controls="uness-ai-panel" aria-expanded="false">' +
        '<span class="uness-ai-avatar" aria-hidden="true">' + AI_OWL + "</span>" +
        '<span class="uness-ai-label">Unesstudy AI</span>' +
        '<span class="uness-ai-dot" aria-hidden="true"></span>' +
        hintHtml +
      "</button>";
    fabRoot.appendChild(stack);

    var fabBtn = stack.querySelector("#uness-ai-open");
    var dot = stack.querySelector(".uness-ai-dot");
    if (dot) dot.remove(); /* نقطة التنبيه تظهر فقط عند توفر سبب فعلي — لا يوجد حالياً */

    /* «اسألني» لأول زيارة فقط ثم تختفي للأبد */
    if (!hintSeen) {
      var hint = stack.querySelector(".ai-hint");
      setTimeout(function () {
        if (hint) { hint.classList.add("ai-hint-out"); setTimeout(function () { if (hint.parentNode) hint.remove(); }, 600); }
        aiSet("yb-ai-hint-seen", true);
      }, 4200);
    }

    /* ----- بناء عالم المحادثة ----- */
    var overlay = document.createElement("div");
    overlay.className = "ai-overlay";
    overlay.id = "uness-ai-overlay";
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="ai-backdrop" id="uness-ai-backdrop"></div>' +
      '<section class="ai-panel" id="uness-ai-panel" role="dialog" aria-modal="true" aria-labelledby="uness-ai-title">' +
        '<div class="ai-atmos" aria-hidden="true"><canvas id="uness-ai-canvas"></canvas></div>' +
        '<header class="ai-head">' +
          '<div class="ai-avatar" id="uness-ai-avatar" aria-hidden="true">' + AI_OWL + "</div>" +
          '<div class="ai-head-copy">' +
            '<strong id="uness-ai-title">مساعد Unesstudy</strong>' +
            '<span class="ai-statusline"><i class="ai-status-dot"></i><span id="uness-ai-statusline">متصل وجاهز لأسئلتك</span></span>' +
          "</div>" +
          '<div class="ai-head-actions">' +
            '<button class="ai-head-btn ai-history-toggle" id="uness-ai-history-btn" type="button" aria-label="المحادثات السابقة" aria-expanded="false">☷</button>' +
            '<button class="ai-head-btn" id="uness-ai-menu-btn" type="button" aria-label="خيارات المحادثة" aria-haspopup="true" aria-expanded="false">' + AI_ICON_DOTS + "</button>" +
            '<button class="ai-head-btn" id="uness-ai-close" type="button" aria-label="إغلاق المحادثة">' + AI_ICON_CLOSE + "</button>" +
          "</div>" +
          '<div class="ai-menu" id="uness-ai-menu" hidden>' +
            '<button type="button" class="ai-menu-item" id="uness-ai-newchat">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' +
              "محادثة جديدة</button>" +
            '<div class="ai-menu-size" role="group" aria-label="حجم النص">' +
              "<span>حجم النص</span>" +
              '<button type="button" class="ai-size-btn" id="uness-ai-size-minus" aria-label="تصغير النص">A−</button>' +
              '<button type="button" class="ai-size-btn" id="uness-ai-size-plus" aria-label="تكبير النص">A+</button>' +
            "</div>" +
          "</div>" +
        "</header>" +
        '<div class="ai-modelbar" id="uness-ai-modelbar">' +
          '<label for="uness-ai-model">النموذج</label>' +
          '<select id="uness-ai-model" aria-label="اختيار نموذج الذكاء الاصطناعي">' +
            '<option value="auto">Auto — تلقائي</option>' +
            '<option value="flash-lite">Gemini 3.5 Flash Lite</option>' +
            '<option value="hydrogen">Gemini 4 Hydrogen</option>' +
            '<option value="helium">Gemini Helium</option>' +
          '</select>' +
          '<span class="ai-model-desc" id="uness-ai-model-desc">اختيار تلقائي حسب صعوبة السؤال</span>' +
          '<span class="ai-model-quota" id="uness-ai-model-quota" hidden></span>' +
        '</div>' +
        '<aside class="ai-history" id="uness-ai-history" hidden aria-label="المحادثات السابقة">' +
          '<div class="ai-history-head"><strong>محادثاتي</strong><button type="button" id="uness-ai-history-close" aria-label="إغلاق">×</button></div>' +
          '<div class="ai-history-list" id="uness-ai-history-list"></div>' +
        '</aside>' +
        '<div class="ai-messages" id="uness-ai-messages" aria-live="polite"></div>' +
        '<div class="ai-auth" id="uness-ai-auth" hidden>' +
          "<p>باش تستعمل المساعد، سجّل الدخول بحساب Google أولاً.</p>" +
          '<button id="uness-ai-google" type="button">المتابعة باستخدام Google</button>' +
        "</div>" +
        '<form class="ai-compose" id="uness-ai-form">' +
          '<textarea id="uness-ai-input" rows="1" maxlength="' + MAX_CHARS + '" placeholder="اكتب سؤالك هنا..." aria-label="رسالتك إلى Unesstudy AI" required></textarea>' +
          '<button id="uness-ai-send" type="submit" aria-label="إرسال الرسالة" disabled>' + AI_ICON_SEND + "</button>" +
        "</form>" +
        '<p class="ai-statusbar" id="uness-ai-status" role="status"></p>' +
        '<button class="ai-newdown" id="uness-ai-newdown" type="button" hidden>' + AI_ICON_DOWN + " جديد</button>" +
      "</section>";
    fabRoot.appendChild(overlay);

    var $ = function (sel) { return overlay.querySelector(sel); };
    var panel = $("#uness-ai-panel"),
        messages = $("#uness-ai-messages"),
        input = $("#uness-ai-input"),
        sendBtn = $("#uness-ai-send"),
        status = $("#uness-ai-status"),
        statusline = $("#uness-ai-statusline"),
        authBox = $("#uness-ai-auth"),
        googleBtn = $("#uness-ai-google"),
        newDown = $("#uness-ai-newdown"),
        menu = $("#uness-ai-menu"),
        menuBtn = $("#uness-ai-menu-btn"),
        avatar = $("#uness-ai-avatar"),
        historyPanel = $("#uness-ai-history"),
        historyList = $("#uness-ai-history-list"),
        historyBtn = $("#uness-ai-history-btn"),
        modelSelect = $("#uness-ai-model"),
        modelDesc = $("#uness-ai-model-desc"),
        modelQuota = $("#uness-ai-model-quota");

    var atmos = null;
    var pendingMessage = "";
    var isAuthenticated = false;
    var authStateUnsubscribe = null;
    var currentConversationId = null;
    var conversationList = [];
    var historyLoading = false;
    var busy = false;
    var stick = true;              /* الالتصاق بالأسفل أثناء الكشف */
    var lastUserMessage = "";      /* لإعادة التوليد */
    var revealTimers = [];
    var modelPreference = aiGet("uness-ai-model-preference", "auto");
    var modelQuotas = null;
    var MODEL_INFO = {
      "auto": { label: "Auto", description: "اختيار تلقائي حسب صعوبة السؤال" },
      "flash-lite": { label: "Gemini 3.5 Flash Lite", description: "سريع للأسئلة اليومية والبسيطة" },
      "hydrogen": { label: "Gemini 4 Hydrogen", description: "للمسائل الصعبة والتحليل المتعمق" },
      "helium": { label: "Gemini Helium", description: "للمسائل المعقدة جداً والأسئلة المهمة" }
    };
    if (!MODEL_INFO[modelPreference]) modelPreference = "auto";
    function updateModelUI() {
      modelSelect.value = modelPreference;
      modelDesc.textContent = MODEL_INFO[modelPreference].description;
      modelQuota.hidden = true;
      if (!modelQuotas) return;
      var key = modelPreference === "hydrogen" ? "hydrogen" : (modelPreference === "helium" ? "helium" : null);
      if (!key) return;
      var q = modelQuotas[key];
      if (!q || !Number.isFinite(Number(q.remaining)) || !Number.isFinite(Number(q.limit))) return;
      modelQuota.textContent = "متبقي " + Number(q.remaining) + "/" + Number(q.limit);
      modelQuota.hidden = false;
    }
    function updateModelMetadata(data, handle) {
      data = data || {};
      var actual = data.modelUsed || data.model || data.modelName || data.actualModel;
      if (actual) {
        var id = String(actual).toLowerCase();
        var label = /helium/.test(id) ? "Gemini Helium" : (/hydrogen/.test(id) ? "Gemini 4 Hydrogen" : (/flash.?lite|3\\.5/.test(id) ? "Gemini 3.5 Flash Lite" : String(actual)));
        var meta = document.createElement("span");
        meta.className = "ai-model-used";
        meta.textContent = "أجاب بواسطة " + label;
        handle.row.querySelector(".ai-msg-main").insertBefore(meta, handle.actions);
      }
      var quotas = data.quotas || data.modelQuotas || data.dailyQuotas;
      if (quotas && typeof quotas === "object") {
        modelQuotas = quotas;
        updateModelUI();
      }
    }


    /* ---------- حالة الحجم ---------- */
    var sizes = ["sm", "md", "lg"];
    var sizeIdx = Math.max(0, sizes.indexOf(aiGet("yb-ai-font", "md")));
    function applySize() { panel.setAttribute("data-size", sizes[sizeIdx]); aiSet("yb-ai-font", sizes[sizeIdx]); }
    applySize();

    /* ---------- التمرير الذكي ---------- */
    function scrollToBottom(force) {
      if (force) stick = true;
      if (stick) { messages.scrollTop = messages.scrollHeight; }
    }
    function updateStick() {
      var gap = messages.scrollHeight - messages.scrollTop - messages.clientHeight;
      if (gap > 64) {
        if (stick) { newDown.hidden = false; }
        stick = false;
      } else {
        stick = true;
        newDown.hidden = true;
      }
    }
    messages.addEventListener("scroll", updateStick, { passive: true });
    newDown.addEventListener("click", function () {
      stick = true; newDown.hidden = true;
      messages.scrollTo({ top: messages.scrollHeight, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    });

    /* ---------- حالة الخط العمودي/الشريط ---------- */
    function setStatusLine(txt) { statusline.textContent = txt; }
    function setBusyAvatar(on) { avatar.classList.toggle("is-thinking", !!on); }

    /* ---------- صلاحية المساعد مرتبطة مباشرة بحالة Firebase الفعلية ---------- */
    function applyAuthState(user) {
      isAuthenticated = !!user;
      authBox.hidden = isAuthenticated;
      $("#uness-ai-form").hidden = !isAuthenticated;
      historyBtn.hidden = !isAuthenticated;
      historyPanel.hidden = true;
      historyBtn.setAttribute("aria-expanded", "false");
      $("#uness-ai-newchat").disabled = !isAuthenticated;
      if (!isAuthenticated) {
        pendingMessage = "";
        currentConversationId = null;
        conversationList = [];
        stopReveal();
        messages.textContent = "";
        input.value = "";
        input.disabled = true;
        sendBtn.disabled = true;
        menu.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
        status.textContent = "خاصك تسجّل الدخول بحساب Google قبل استعمال Unesstudy AI.";
        setStatusLine("تسجيل الدخول مطلوب");
      } else {
        input.disabled = false;
        syncComposer();
        status.textContent = "تم تأكيد تسجيل الدخول. تقدر تستعمل المساعد دابا.";
        setStatusLine("متصل وجاهز لأسئلتك");
        if (!messages.childElementCount) renderWelcome();
      }
    }

    /* Firebase يعيد حالة الحساب المحفوظة تلقائياً؛ الاسم المحلي وحده لا يمنح الصلاحية. */
    applyAuthState(null);

    if (window.UnesstudyAuth && typeof window.UnesstudyAuth.onAuthStateChanged === "function") {
      authStateUnsubscribe = window.UnesstudyAuth.onAuthStateChanged(applyAuthState);
    }

    /* تسجيل الدخول من شاشة البداية يجب أن يفتح المساعد أيضاً. */
    window.addEventListener("unesstudy:google-sign-in-success", function (event) {
      var user = event && event.detail && event.detail.user;
      if (!user) return;
      applyAuthState(user);
    });

    /* ---------- D1 conversations ---------- */
    function getApiBase() {
      var base = window.UnesstudyAuth.getApiBaseUrl();
      if (!base) throw new Error("رابط خدمة Unesstudy AI غير مضبوط.");
      return base.replace(/\/+$/, "");
    }
    async function apiRequest(path, options) {
      var token = await window.UnesstudyAuth.getIdToken(false);
      var response = await fetch(getApiBase() + path, Object.assign({
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token }
      }, options || {}));
      var data = {};
      try { data = await response.json(); } catch (e) {}
      if (!response.ok) throw new Error(data.error || ("HTTP " + response.status));
      return data;
    }
    function titleFromMessage(message) {
      var title = String(message || "").replace(/\s+/g, " ").trim();
      return title.length > 55 ? title.slice(0, 54).trimEnd() + "…" : (title || "محادثة جديدة");
    }
    function renderConversationList() {
      historyList.textContent = "";
      if (!conversationList.length) {
        var empty = document.createElement("p");
        empty.className = "ai-history-empty"; empty.textContent = "مازال ما عندك حتى محادثة محفوظة.";
        historyList.appendChild(empty); return;
      }
      conversationList.forEach(function (item) {
        var row = document.createElement("div");
        row.className = "ai-history-row";

        var button = document.createElement("button");
        button.type = "button";
        button.className = "ai-history-item" + (Number(item.id) === Number(currentConversationId) ? " is-active" : "");
        button.textContent = item.title || "محادثة جديدة";
        button.addEventListener("click", function () { openConversation(item.id); });

        var deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "ai-history-delete";
        deleteButton.textContent = "×";
        deleteButton.setAttribute("aria-label", "حذف المحادثة: " + (item.title || "محادثة جديدة"));
        deleteButton.title = "حذف المحادثة";
        deleteButton.addEventListener("click", function () {
          deleteConversation(item.id, deleteButton);
        });

        row.appendChild(button);
        row.appendChild(deleteButton);
        historyList.appendChild(row);
      });
    }
    async function loadConversations() {
      if (historyLoading) return;
      historyLoading = true; historyList.textContent = "جارٍ تحميل المحادثات…";
      try {
        var data = await apiRequest("/conversations", { method: "GET" });
        conversationList = Array.isArray(data.conversations) ? data.conversations : [];
        renderConversationList();
      } catch (error) { historyList.textContent = "تعذر تحميل المحادثات. حاول مرة أخرى."; }
      finally { historyLoading = false; }
    }
    async function createConversation(firstMessage) {
      var data = await apiRequest("/conversations", {
        method: "POST", body: JSON.stringify({ title: titleFromMessage(firstMessage) })
      });
      if (!data.conversation || !data.conversation.id) throw new Error("تعذر إنشاء محادثة جديدة.");
      currentConversationId = Number(data.conversation.id);
      conversationList.unshift(data.conversation); renderConversationList();
      return currentConversationId;
    }
    async function deleteConversation(id, button) {
      if (busy || !isAuthenticated) return;
      if (!window.confirm("واش متأكد بغيتي تحذف هاد المحادثة؟ غادي تتحذف الرسائل ديالها نهائياً.")) return;

      button.disabled = true;
      try {
        await apiRequest("/conversations/" + encodeURIComponent(id), { method: "DELETE" });
        conversationList = conversationList.filter(function (item) {
          return Number(item.id) !== Number(id);
        });

        if (Number(currentConversationId) === Number(id)) {
          currentConversationId = null;
          stopReveal();
          messages.textContent = "";
          renderWelcome();
        }

        renderConversationList();
        status.textContent = "تم حذف المحادثة بنجاح.";
      } catch (error) {
        button.disabled = false;
        status.textContent = "تعذر حذف المحادثة. حاول مرة أخرى.";
      }
    }
    async function openConversation(id) {
      if (busy) return;
      try {
        var data = await apiRequest("/conversations/" + encodeURIComponent(id) + "/messages", { method: "GET" });
        currentConversationId = Number(data.conversation.id);
        stopReveal(); messages.textContent = "";
        (data.messages || []).forEach(function (item) {
          if (item.role === "user") addUserBubble(item.content);
          else if (item.role === "assistant") {
            var handle = addAssistantBubble();
            handle.bubble.innerHTML = renderMarkdown(item.content).map(function (block) {
              return block.html || '<p dir="auto">' + inlineMd(block.text || "") + '</p>';
            }).join("");
            rawMap.set(handle.row, item.content); afterMathAndActions(handle);
          }
        });
        if (!data.messages || !data.messages.length) renderWelcome();
        historyPanel.hidden = true; historyBtn.setAttribute("aria-expanded", "false");
        renderConversationList(); status.textContent = ""; scrollToBottom(true);
      } catch (error) { status.textContent = "تعذر فتح المحادثة. حاول مرة أخرى."; }
    }

    /* ---------- الترحيب + الاقتراحات ---------- */
    function contextualChip() {
      try {
        var m = location.search.match(/[?&]chap=(\w+)/);
        if (m && typeof CHAPTERS !== "undefined") {
          for (var i = 0; i < CHAPTERS.length; i++) {
            if (CHAPTERS[i].id === m[1] && CHAPTERS[i].titleAr) {
              return "اشرح لي درس " + CHAPTERS[i].titleAr;
            }
          }
        }
      } catch (e) {}
      return "";
    }
    function renderWelcome() {
      var chip1 = "اشرح لي هذا الدرس";
      var chip2 = "أعطني تمريناً";
      var chip3 = "راجع حلي";
      var chipX = contextualChip();
      messages.innerHTML =
        '<div class="ai-welcome">' +
          '<span class="ai-welcome-owl" aria-hidden="true">' + AI_OWL + "</span>" +
          "<strong>مرحباً بك في مساعد Unesstudy</strong>" +
          '<p dir="auto">أنا مساعدك الدراسي. اسألني على الدروس، التمارين، أو أي فكرة بغيتي تفهمها — وبالرياضيات كذلك.</p>' +
        "</div>" +
        '<div class="ai-chips" role="list">' +
          chipHtml(chip1) + chipHtml(chip2) + chipHtml(chip3) +
          (chipX ? chipHtml(chipX) : "") +
        "</div>";
      Array.prototype.forEach.call(messages.querySelectorAll(".ai-chip"), function (b) {
        b.addEventListener("click", function () { input.value = b.textContent; syncComposer(); input.focus(); });
      });
      stick = true; newDown.hidden = true;
    }
    function chipHtml(txt) {
      return '<button type="button" class="ai-chip" role="listitem" dir="auto">' + escapeHtml(txt) + "</button>";
    }

    /* ---------- الرسائل ---------- */
    function addUserBubble(text) {
      var row = document.createElement("div");
      row.className = "ai-row ai-row-user";
      var bubble = document.createElement("div");
      bubble.className = "ai-bubble ai-bubble-user";
      bubble.setAttribute("dir", "auto");
      bubble.textContent = text;
      row.appendChild(bubble);
      messages.appendChild(row);
      scrollToBottom(true);
      return row;
    }

    function addTypingBubble() {
      var row = document.createElement("div");
      row.className = "ai-row ai-row-assistant";
      row.innerHTML =
        '<div class="ai-side-avatar" aria-hidden="true">' + AI_OWL + "</div>" +
        '<div class="ai-bubble ai-bubble-assistant ai-typing" dir="auto">' +
          '<span class="ai-dots" aria-label="جارٍ التفكير"><i></i><i></i><i></i></span>' +
        "</div>";
      messages.appendChild(row);
      scrollToBottom(true);
      return row;
    }

    function addAssistantBubble() {
      var row = document.createElement("div");
      row.className = "ai-row ai-row-assistant";
      row.innerHTML =
        '<div class="ai-side-avatar" aria-hidden="true">' + AI_OWL + "</div>" +
        '<div class="ai-msg-main">' +
          '<div class="ai-bubble ai-bubble-assistant" dir="auto"></div>' +
          '<div class="ai-msg-actions" hidden>' +
            '<button type="button" class="ai-act" data-act="copy">' + AI_ICON_COPY + "نسخ</button>" +
            '<button type="button" class="ai-act" data-act="regen">' + AI_ICON_REDO + "أعد التوليد</button>" +
          "</div>" +
        "</div>";
      messages.appendChild(row);
      return {
        row: row,
        bubble: row.querySelector(".ai-bubble"),
        actions: row.querySelector(".ai-msg-actions")
      };
    }

    function addErrorBubble(message, retryText) {
      var row = document.createElement("div");
      row.className = "ai-row ai-row-assistant";
      row.innerHTML =
        '<div class="ai-side-avatar" aria-hidden="true">' + AI_OWL + "</div>" +
        '<div class="ai-bubble ai-bubble-error" dir="auto">' +
          "<p>" + escapeHtml(message) + "</p>" +
          (retryText ? '<button type="button" class="ai-retry">' + escapeHtml(retryText) + "</button>" : "") +
        "</div>";
      if (retryText) {
        row.querySelector(".ai-retry").addEventListener("click", function () {
          row.remove();
          submitMessage(retryText, { skipUserBubble: true });
        });
      }
      messages.appendChild(row);
      scrollToBottom(true);
    }

    function addLimitCard() {
      var row = document.createElement("div");
      row.className = "ai-row ai-row-assistant";
      row.innerHTML =
        '<div class="ai-side-avatar" aria-hidden="true">' + AI_OWL + "</div>" +
        '<div class="ai-bubble ai-bubble-limit" dir="auto">' +
          "<strong>وصلتَ إلى الحد اليومي للأسئلة</strong>" +
          "<p>ممتاز، عملت بزاف اليوم! الحد اليومي للمساعد وصل إلى نهايته. راجع ما فهمته الآن، وعد غداً وسنكمل معاً.</p>" +
        "</div>";
      messages.appendChild(row);
      scrollToBottom(true);
    }

    /* ---------- كشف الجواب تدريجياً ---------- */
    function stopReveal() {
      revealTimers.forEach(clearTimeout);
      revealTimers = [];
    }

    function revealAnswer(handle, raw) {
      var blocks = renderMarkdown(raw);
      var bubble = handle.bubble;
      bubble.innerHTML = "";

      if (prefersReducedMotion()) {
        finishInstantly();
        return;
      }

      var caret = document.createElement("span");
      caret.className = "ai-caret";
      caret.setAttribute("aria-hidden", "true");

      var queue = blocks.slice();
      var skipped = false;

      function skipBtn() {
        skipped = true;
        stopReveal();
        finishInstantly();
      }
      handle.skip = skipBtn;
      bubble.classList.add("is-revealing");
      var tap = function () { skipBtn(); };
      bubble.addEventListener("click", tap);

      function finishInstantly() {
        stopReveal();
        bubble.classList.remove("is-revealing");
        bubble.removeEventListener("click", tap);
        var html = "";
        blocks.forEach(function (b) { html += b.html; });
        bubble.innerHTML = html;
        afterMathAndActions(handle);
        scrollToBottom();
      }

      function nextBlock() {
        if (skipped) return;
        if (!queue.length) {
          caret.remove();
          finishInstantly();
          return;
        }
        var b = queue.shift();
        var host = document.createElement("div");
        host.className = "ai-block";
        bubble.appendChild(host);

        if (!isPlainRevealable(b)) {
          /* كتلة غنية (صيغ/شيفرة/قائمة/جدول): تظهر كاملة دفعة واحدة */
          host.classList.add("ai-block-in");
          host.innerHTML = b.html;
          try {
            if (window.renderMathInElement) {
              window.renderMathInElement(host, {
                delimiters: [
                  { left: "$$", right: "$$", display: true },
                  { left: "\\[", right: "\\]", display: true },
                  { left: "\\(", right: "\\)", display: false },
                  { left: "$", right: "$", display: false }
                ],
                throwOnError: false
              });
            }
          } catch (e) {}
          scrollToBottom();
          revealTimers.push(setTimeout(nextBlock, 160));
          return;
        }

        /* نص عادي: كشف كلمة بكلمة بإيقاع يتسارع مع الأجوبة الطويلة */
        var words = b.text.split(/\s+/);
        var perTick = Math.max(1, Math.round(words.length / 55));
        var idx = 0;
        var span = document.createElement("p");
        span.setAttribute("dir", "auto");
        host.appendChild(span);
        span.appendChild(caret);

        function tick() {
          if (skipped) return;
          idx = Math.min(words.length, idx + perTick);
          var done = idx >= words.length;
          span.textContent = words.slice(0, idx).join(" ");
          if (!done) {
            span.appendChild(caret);
            scrollToBottom();
            revealTimers.push(setTimeout(tick, 34));
          } else {
            caret.remove();
            host.innerHTML = b.html;
            scrollToBottom();
            revealTimers.push(setTimeout(nextBlock, 90));
          }
        }
        tick();
      }
      nextBlock();
    }

    function afterMathAndActions(handle) {
      /* الصيغ في الكتل النصية المكتملة (المكشوفة كلمة بكلمة لا تحتوي صيغ) */
      try {
        if (window.renderMathInElement) {
          window.renderMathInElement(handle.bubble, {
            delimiters: [
              { left: "$$", right: "$$", display: true },
              { left: "\\[", right: "\\]", display: true },
              { left: "\\(", right: "\\)", display: false },
              { left: "$", right: "$", display: false }
            ],
            throwOnError: false,
            ignoredClasses: ["ai-icode", "ai-code"]
          });
        }
      } catch (e) {}
      handle.actions.hidden = false;
      var copyBtn = handle.actions.querySelector('[data-act="copy"]');
      var regenBtn = handle.actions.querySelector('[data-act="regen"]');
      copyBtn.addEventListener("click", function () {
        if (typeof copyText === "function") copyText(lastRawFor(handle), "تم نسخ الجواب");
      });
      regenBtn.addEventListener("click", function () {
        if (busy || !lastUserMessage) return;
        handle.row.remove();
        submitMessage(lastUserMessage, { skipUserBubble: true });
      });
    }

    /* نص الجواب الخام محفوظ على الصف للنسخ */
    var rawMap = new WeakMap();
    function lastRawFor(handle) { return rawMap.get(handle.row) || ""; }

    /* ---------- الإرسال ---------- */
    function syncComposer() {
      var v = input.value.trim();
      sendBtn.disabled = !v || busy;
      var counter = document.querySelector(".ai-charcount");
      if (input.value.length > MAX_CHARS - 120) {
        if (!counter) {
          counter = document.createElement("span");
          counter.className = "ai-charcount";
          document.querySelector(".ai-compose").appendChild(counter);
        }
        counter.textContent = (MAX_CHARS - input.value.length) + " حرف متبقٍ";
      } else if (counter) {
        counter.remove();
      }
    }

    function isLimitError(msg, httpStatus) {
      return httpStatus === 429 || /limit|quota|rate|الحد|حصة|الحد اليومي/i.test(String(msg));
    }

    async function submitMessage(value, opts) {
      opts = opts || {};
      var message = String(value || "").trim();
      if (!message || busy || !isAuthenticated) {
        if (!isAuthenticated) {
          authBox.hidden = false;
          status.textContent = "تسجيل الدخول مطلوب قبل استعمال المساعد.";
        }
        return;
      }

      var token = typeof opts.knownToken === "string" ? opts.knownToken : "";
      if (!token) {
        try {
          token = await window.UnesstudyAuth.getIdToken(false);
        } catch (error) {
          pendingMessage = message;
          authBox.hidden = false;
          status.textContent = "تسجيل الدخول مطلوب قبل بدء المحادثة.";
          return;
        }
      }
      authBox.hidden = true;

      if (!navigator.onLine) {
        addErrorBubble("أنت غير متصل بالإنترنت الآن. تحقق من الاتصال ثم حاول مجدداً.", message);
        return;
      }

      if (!opts.skipUserBubble) addUserBubble(message);
      lastUserMessage = message;
      input.value = "";
      input.style.height = "auto";
      syncComposer();

      busy = true;
      sendBtn.disabled = true;
      input.disabled = true;
      setBusyAvatar(true);
      setStatusLine("يكتب الآن...");
      status.textContent = "مساعد Unesstudy كايحضّر الجواب...";
      stick = true; newDown.hidden = true;
      var typing = addTypingBubble();

      try {
        if (!currentConversationId) await createConversation(message);
        var response = await fetch(getApiBase() + "/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
          body: JSON.stringify({ message: message, conversationId: currentConversationId, modelPreference: modelPreference })
        });
        var data = {};
        try { data = await response.json(); } catch (e) {}
        if (!response.ok) {
          var errMessage = data.error || data.message || ("HTTP " + response.status);
          var err = new Error(errMessage);
          err.httpStatus = response.status;
          throw err;
        }

        var answer = String(data.answer || "");
        if (data.conversationId) currentConversationId = Number(data.conversationId);
        typing.remove();
        status.textContent = "";
        setStatusLine("متصل وجاهز لأسئلتك");
        setBusyAvatar(false);

        var handle = addAssistantBubble();
        rawMap.set(handle.row, answer);
        updateModelMetadata(data, handle);
        revealAnswer(handle, answer);

      } catch (error) {
        typing.remove();
        setBusyAvatar(false);
        setStatusLine("تعذر إكمال الجواب");
        if (isLimitError(error.message, error.httpStatus)) {
          status.textContent = "";
          addLimitCard();
        } else {
          status.textContent = "تحقق من الإنترنت وحاول مجدداً.";
          addErrorBubble("وقع مشكل أثناء الاتصال: " + (error.message || "حاول مرة أخرى."), lastUserMessage);
        }
      } finally {
        busy = false;
        input.disabled = false;
        syncComposer();
        scrollToBottom();
        input.focus({ preventScroll: true });
      }
    }

    /* ---------- الفتح/الإغلاق مع انتقال من الأيقونة ---------- */
    var lastFocused = null;
    function openChat() {
      if (document.body.classList.contains("entry-pending")) return;
      if (!overlay.hidden) return;
      if (!isAuthenticated) {
        authBox.hidden = false;
        $("#uness-ai-form").hidden = true;
        historyBtn.hidden = true;
      }
      lastFocused = document.activeElement;
      overlay.hidden = false;
      requestAnimationFrame(function () { overlay.classList.add("show"); });
      fabBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("ai-chat-open");
      if (!atmos) atmos = startAtmosphere($("#uness-ai-canvas"));
      if (isAuthenticated && !messages.childElementCount) renderWelcome();
      if (isAuthenticated) input.focus({ preventScroll: true });
      else googleBtn.focus({ preventScroll: true });
      trapFocusStart();
    }
    function closeChat() {
      if (overlay.hidden) return;
      stopReveal();
      overlay.classList.remove("show");
      fabBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("ai-chat-open");
      menu.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      var delay = prefersReducedMotion() ? 0 : 210;
      setTimeout(function () { overlay.hidden = true; }, delay);
      trapFocusStop();
      if (lastFocused && lastFocused.focus) lastFocused.focus({ preventScroll: true });
      else fabBtn.focus({ preventScroll: true });
    }
    function toggleChat() { overlay.hidden ? openChat() : closeChat(); }

    fabBtn.addEventListener("click", toggleChat);
    $("#uness-ai-close").addEventListener("click", closeChat);
    $("#uness-ai-backdrop").addEventListener("click", closeChat);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !overlay.hidden) { e.stopPropagation(); closeChat(); }
    });

    /* ---------- فخ التركيز داخل المحادثة ---------- */
    var trapHandler = null;
    function trapFocusStart() {
      trapHandler = function (e) {
        if (e.key !== "Tab" || overlay.hidden) return;
        var focusables = Array.prototype.filter.call(
          panel.querySelectorAll('button, textarea, [href], [tabindex]:not([tabindex="-1"])'),
          function (el) { return !el.disabled && el.offsetParent !== null; }
        );
        if (!focusables.length) return;
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      };
      overlay.addEventListener("keydown", trapHandler);
    }
    function trapFocusStop() {
      if (trapHandler) { overlay.removeEventListener("keydown", trapHandler); trapHandler = null; }
    }

    /* ---------- اختيار نموذج الذكاء الاصطناعي ---------- */
    modelSelect.value = modelPreference;
    modelSelect.addEventListener("change", function () {
      var next = modelSelect.value;
      if (!MODEL_INFO[next]) next = "auto";
      modelPreference = next;
      aiSet("uness-ai-model-preference", modelPreference);
      updateModelUI();
    });
    updateModelUI();

    /* ---------- القائمة (محادثة جديدة + حجم النص) ---------- */
    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      menu.hidden = !menu.hidden;
      menuBtn.setAttribute("aria-expanded", menu.hidden ? "false" : "true");
    });
    document.addEventListener("click", function (e) {
      if (!menu.hidden && !menu.contains(e.target) && !(menuBtn.contains(e.target))) {
        menu.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
    $("#uness-ai-newchat").addEventListener("click", async function () {
      if (!isAuthenticated) return;
      if (busy) { status.textContent = "انتظر انتهاء الجواب الحالي ثم ابدأ محادثة جديدة."; return; }
      stopReveal(); messages.textContent = ""; renderWelcome();
      status.textContent = ""; lastUserMessage = ""; currentConversationId = null;
      menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false");
      status.textContent = "محادثة جديدة — اكتب رسالتك للبدء.";
      input.focus({ preventScroll: true });
    });
    historyBtn.addEventListener("click", function () {
      if (!isAuthenticated) return;
      var opening = historyPanel.hidden; historyPanel.hidden = !opening;
      historyBtn.setAttribute("aria-expanded", opening ? "true" : "false");
      if (opening) loadConversations();
    });
    $("#uness-ai-history-close").addEventListener("click", function () {
      historyPanel.hidden = true; historyBtn.setAttribute("aria-expanded", "false");
    });
    $("#uness-ai-size-minus").addEventListener("click", function () {
      sizeIdx = Math.max(0, sizeIdx - 1); applySize();
    });
    $("#uness-ai-size-plus").addEventListener("click", function () {
      sizeIdx = Math.min(sizes.length - 1, sizeIdx + 1); applySize();
    });

    /* ---------- المُركِّب ---------- */
    document.getElementById("uness-ai-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!sendBtn.disabled) submitMessage(input.value);
    });
    var isDesktop = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey && isDesktop) {
        e.preventDefault();
        if (!sendBtn.disabled) submitMessage(input.value);
      }
    });
    input.addEventListener("input", function () {
      input.style.height = "auto";
      input.style.height = Math.min(input.scrollHeight, 140) + "px";
      syncComposer();
    });

    /* ---------- نسخ الشيفرة (تفويض) ---------- */
    overlay.addEventListener("click", function (e) {
      var btn = e.target.closest(".ai-code-copy");
      if (!btn) return;
      var code = btn.closest(".ai-code").querySelector("pre code");
      if (code && typeof copyText === "function") copyText(code.textContent, "تم نسخ الشيفرة");
    });

    /* ---------- لوحة المفاتيح على الهاتف (visualViewport) ---------- */
    if (window.visualViewport) {
      var vv = window.visualViewport;
      vv.addEventListener("resize", function () {
        if (overlay.hidden) return;
        if (vv.height < window.innerHeight * 0.75) {
          panel.style.height = vv.height + "px";
        } else {
          panel.style.height = "";
        }
        scrollToBottom();
      });
    }

    /* ---------- الاتصال بالشبكة ---------- */
    window.addEventListener("offline", function () {
      if (!overlay.hidden) status.textContent = "انقطع الاتصال بالإنترنت — الأجوبة لن تصل حتى يعود الاتصال.";
      setStatusLine("غير متصل");
    });
    window.addEventListener("online", function () {
      if (!overlay.hidden) status.textContent = "";
      setStatusLine("متصل وجاهز لأسئلتك");
    });

    /* ---------- تسجيل الدخول بجوجل (نفس التدفق السابق) ---------- */
    googleBtn.addEventListener("click", async function () {
      googleBtn.disabled = true;
      googleBtn.textContent = "جارٍ الاتصال بـ Google...";
      try {
        var signedInUser = await window.UnesstudyAuth.signInWithGoogle();
        var token = await window.UnesstudyAuth.getIdToken(true);
        var confirmedUser = signedInUser || await window.UnesstudyAuth.getCurrentUser();
        if (!confirmedUser || !token) throw new Error("تعذر تأكيد تسجيل الدخول بحساب Google.");
        setAiSessionApproval(true);
        applyAuthState(confirmedUser);
        authBox.hidden = true;
        var pending = pendingMessage;
        pendingMessage = "";
        if (pending) await submitMessage(pending, { knownToken: token });
        else status.textContent = "تم تسجيل الدخول. اكتب سؤالك الآن.";
      } catch (error) {
        status.textContent = error.message || "تعذر تسجيل الدخول باستخدام Google.";
      } finally {
        googleBtn.disabled = false;
        googleBtn.textContent = "المتابعة باستخدام Google";
      }
    });

    syncComposer();
    return { open: openChat, close: closeChat, panel: panel, stack: stack };
  }

  window.UnesstudyAI = Object.freeze({ mount: mount });
})();
