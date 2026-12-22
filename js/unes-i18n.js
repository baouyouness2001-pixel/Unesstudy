/* ==========================================================================
   unes-i18n.js — Moteur bilingue de la nouvelle page d'accueil Unesstudy
   Arabe (défaut, RTL) ↔ Français (LTR). Aucune dépendance externe.
   - [data-i18n="key"]              → texte
   - [data-i18n-aria="key"]         → attribut aria-label
   - [data-i18n-placeholder="key"]  → attribut placeholder
   - La langue choisie est mémorisée (localStorage "unes-lang").
   - Un événement "unes:lang" est émis pour que le rendu dynamique se mette
     à jour (catalogue, QCM, flashcards…).
   ========================================================================== */

"use strict";

(function () {

  var STORAGE_KEY = "unes-lang";
  var DICT = {

    /* ---------- Méta ---------- */
    "meta.title": {
      ar: "Unesstudy — منصة تعلم للطلبة الجامعيين",
      fr: "Unesstudy — la plateforme d'apprentissage des étudiants"
    },

    /* ---------- Navigation ---------- */
    "nav.formats":   { ar: "الصيغ",    fr: "Formats" },
    "nav.catalogue": { ar: "المواد",    fr: "Catalogue" },
    "nav.tryit":     { ar: "جرّب",      fr: "Essayer" },
    "nav.about":     { ar: "عن الموقع", fr: "À propos" },
    "nav.contact":   { ar: "تواصل",     fr: "Contact" },
    "nav.cta":       { ar: "ابدأ الآن", fr: "Commencer" },
    "nav.lang.aria": { ar: "تغيير اللغة إلى الفرنسية", fr: "Changer la langue en arabe" },

    /* ---------- Héros — Acte 1 (Algèbre) ---------- */
    "hero1.kicker":  { ar: "مساحة المراجعة الأولى", fr: "Votre espace de révision" },
    "hero1.t1":      { ar: "الرياضيات تصبح", fr: "Les maths deviennent" },
    "hero1.t2":      { ar: "واضحة وممتعة", fr: "limpides" },
    "hero1.text": {
      ar: "دروس منظمة، تمارين TD مصححة، اختبارات QCM وبطاقات مراجعة — كل ما تحتاجه لاجتياز السنة الجامعية الأولى، بالعربية والفرنسية.",
      fr: "Cours structurés, TD corrigés, QCM et cartes de révision — tout pour réussir votre première année, en arabe et en français."
    },
    "hero1.cta1":    { ar: "استكشف المواد", fr: "Explorer le catalogue" },
    "hero1.cta2":    { ar: "الخوارزمية وبرمجة C", fr: "Algorithmique & C" },

    /* ---------- Héros — Acte 2 (Algorithmique) ---------- */
    "hero2.kicker":  { ar: "مساحة الخوارزمية", fr: "Espace algorithmique" },
    "hero2.t1":      { ar: "من الخوارزمية", fr: "De l'algorithme" },
    "hero2.t2":      { ar: "إلى كود C يعمل", fr: "au code C qui tourne" },
    "hero2.text": {
      ar: "فصلان متكاملان — «الخوارزمية» و«لغة C» — مع دروس متسلسلة، تمارين، اختبارات وملخصات PDF جاهزة للتحميل.",
      fr: "Deux volets — « Algorithmique » et « Langage C » — avec des leçons pas à pas, des exercices, des QCM et des résumés PDF prêts à télécharger."
    },
    "hero2.cta1":    { ar: "افتح مسار الخوارزميات", fr: "Ouvrir l'espace algo" },
    "hero2.cta2":    { ar: "شاهد الفصول", fr: "Voir les chapitres" },

    /* ---------- Héros — Acte 3 (Sciences à venir) ---------- */
    "hero3.kicker":  { ar: "قريباً على المنصة", fr: "Bientôt sur la plateforme" },
    "hero3.t1":      { ar: "العلوم الأساسية", fr: "Les sciences fondamentales" },
    "hero3.t2":      { ar: "في الطريق", fr: "arrivent" },
    "hero3.text": {
      ar: "التحليل، ميكانيك النقطة والبصريات، الديناميكا الحرارية — مواد جديدة تُضاف تدريجياً بنفس جودة المحتوى الحالي.",
      fr: "Analyse, Mécanique du point et optique, Thermodynamique — de nouvelles matières ajoutées progressivement, avec la même exigence de qualité."
    },
    "hero3.cta1":    { ar: "المواد القادمة", fr: "Les matières à venir" },

    "hero.cue":      { ar: "مرّر للاستكشاف", fr: "Faites défiler" },
    "hero.dots":     { ar: "الانتقال إلى القسم", fr: "Aller à la séquence" },

    /* ---------- Formats ---------- */
    "fmt.kicker":    { ar: "صيغ التعلم", fr: "Formats d'apprentissage" },
    "fmt.title":     { ar: "طريقة واحدة لا تكفي — اختر ما يناسبك", fr: "Une seule méthode ne suffit pas — choisissez la vôtre" },
    "fmt.sub": {
      ar: "كل مفهوم يمر عبر أربع خطوات: الفهم بالدرس، التطبيق بالتمارين، التثبيت بالبطاقات، والتحقق بالاختبار.",
      fr: "Chaque notion passe par quatre étapes : comprendre avec le cours, appliquer avec les TD, mémoriser avec les cartes, vérifier avec le QCM."
    },
    "fmt.lessons.t": { ar: "الدروس", fr: "Leçons" },
    "fmt.lessons.d": { ar: "دروس متسلسلة بالشريحة، بالفرنسية مع شرح عربي مبسط.", fr: "Des leçons en diapositives, en français avec explication arabe." },
    "fmt.td.t":      { ar: "تمارين TD", fr: "TD" },
    "fmt.td.d":      { ar: "سلاسل تمارين مصححة خطوة بخطوة — حاول أولاً ثم اكشف الحل.", fr: "Des séries d'exercices corrigés pas à pas — cherchez, puis révélez la solution." },
    "fmt.qcm.t":     { ar: "اختبارات QCM", fr: "QCM" },
    "fmt.qcm.d":     { ar: "تصحيح فوري مع شرح عربي لكل جواب، وحفظ أفضل نتيجة.", fr: "Correction immédiate avec explication pour chaque réponse, meilleur score mémorisé." },
    "fmt.cards.t":   { ar: "بطاقات المراجعة", fr: "Cartes de révision" },
    "fmt.cards.d":   { ar: "بطاقات تنقلب بالنقر لتثبيت التعاريف والأفكار الأساسية.", fr: "Des cartes qui se retournent pour ancrer définitions et idées clés." },
    "fmt.pdf.t":     { ar: "ملخصات PDF", fr: "Résumés PDF" },
    "fmt.pdf.d":     { ar: "ملخصات رسمية قابلة للتحميل والطباعة لكل فصل منجز.", fr: "Des résumés officiels téléchargeables et imprimables pour chaque chapitre terminé." },

    /* ---------- Catalogue ---------- */
    "cat.kicker":    { ar: "فهرس المواد", fr: "Catalogue des cours" },
    "cat.title":     { ar: "المواد المتاحة والمقبلة", fr: "Matières disponibles et à venir" },
    "cat.sub": {
      ar: "ابحث بالفرنسية أو بالعربية، وفلتر حسب التوفر — كل روابط الدروس والأدوات هنا حقيقية وجاهزة.",
      fr: "Cherchez en français ou en arabe, filtrez par disponibilité — tous les liens de leçons et d'outils sont réels."
    },
    "cat.search.ph": { ar: "ابحث عن مادة أو فصل أو درس…", fr: "Rechercher une matière, un chapitre, une leçon…" },
    "cat.search.aria": { ar: "البحث في الكتالوج", fr: "Recherche dans le catalogue" },
    "cat.filter.all":   { ar: "الكل", fr: "Tout" },
    "cat.filter.open":  { ar: "المتاحة", fr: "Disponibles" },
    "cat.filter.soon":  { ar: "قريباً", fr: "À venir" },
    "cat.results":      { ar: "{n} نتيجة", fr: "{n} résultat(s)" },
    "cat.empty.t":      { ar: "لا نتائج", fr: "Aucun résultat" },
    "cat.empty.d": {
      ar: "جرّب كلمة أخرى — مثلاً «المنطق» أو «polynômes» أو «boucles».",
      fr: "Essayez un autre mot — par exemple « logique », « polynômes » ou « boucles »."
    },
    "cat.status.open": { ar: "متاح", fr: "Disponible" },
    "cat.status.soon": { ar: "قريباً", fr: "À venir" },
    "cat.algebre.desc": { ar: "المادة الأساسية للسنة الأولى: المنطق، المجموعات، التطبيقات والعلاقات، ثم المتعددات الحدودية والكسور النسبية.", fr: "La matière socle de la première année : logique, ensembles, applications et relations, puis polynômes et fractions rationnelles." },
    "cat.algo.desc":    { ar: "مسار بفصلين — «الخوارزمية» و«لغة C» — دروس، تمارين TD، QCM، بطاقات وملخصات PDF.", fr: "Un parcours en deux volets — « Algorithmique » et « Langage C » — leçons, TD, QCM, cartes et résumés PDF." },
    "cat.chapitres":    { ar: "الفصول", fr: "Chapitres" },
    "cat.sections":     { ar: "الدروس", fr: "Leçons" },
    "cat.open.course":  { ar: "افتح المسار", fr: "Ouvrir le cours" },
    "cat.chap.soon":    { ar: "يُفتح لاحقاً", fr: "À ouvrir plus tard" },
    "cat.soon.analyse.desc":   { ar: "التحليل — النهايات، الاشتقاق، الدوال. بانتظار المحتوى الرسمي.", fr: "Analyse — limites, dérivation, fonctions. En attente du contenu officiel." },
    "cat.soon.meca.desc":      { ar: "ميكانيك النقطة والبصريات — قوانين نيوتن والحركة والضوء.", fr: "Mécanique du point et optique — lois de Newton, mouvement et lumière." },
    "cat.soon.thermo.desc":    { ar: "الديناميكا الحرارية — الطاقة، الحرارة والتحولات.", fr: "Thermodynamique — énergie, chaleur et transformations." },
    "cat.soon.note": {
      ar: "تُفتح هذه المادة عند نشر محتواها الرسمي — تابعنا أو تواصل معي لتعرف الموعد.",
      fr: "Cette matière ouvrira à la publication de son contenu officiel — suivez la plateforme ou contactez-moi pour le calendrier."
    },

    /* ---------- أدوات الفصول ---------- */
    "tool.td":        { ar: "تمارين TD", fr: "TD" },
    "tool.qcm":       { ar: "اختبار QCM", fr: "QCM" },
    "tool.cards":     { ar: "بطاقات", fr: "Cartes" },
    "tool.fiche":     { ar: "الملخص", fr: "Fiche" },
    "tool.pdf":       { ar: "ملخص PDF", fr: "Résumé PDF" },
    "tool.pdf.aria":  { ar: "تحميل ملخص الفصل PDF", fr: "Télécharger le résumé PDF du chapitre" },
    "tool.soon":      { ar: "قريباً", fr: "Bientôt" },
    "tool.td.aria":   { ar: "تمارين مصححة للفصل", fr: "Exercices corrigés du chapitre" },
    "tool.qcm.aria":  { ar: "اختبار الفصل", fr: "QCM du chapitre" },
    "tool.cards.aria":{ ar: "بطاقات مراجعة الفصل", fr: "Cartes de révision du chapitre" },
    "tool.fiche.aria":{ ar: "فشيت مراجعة الفصل", fr: "Fiche de révision du chapitre" },
    "sec.aria":       { ar: "افتح الدرس", fr: "Ouvrir la leçon" },
    "chap.aria":      { ar: "فتح أو إغلاق محتوى الفصل", fr: "Déplier ou replier le chapitre" },

    /* ---------- Essayer ---------- */
    "try.kicker":    { ar: "جرّب الآن", fr: "Essayer maintenant" },
    "try.title":     { ar: "قبل أن تقرأ أكثر — اختبر المنصة", fr: "Avant d'aller plus loin — testez la plateforme" },
    "try.sub": {
      ar: "سؤالان حقيقيان من فصل المنطق وبطاقة مراجعة حقيقية — نفس المحتوى الذي ستجده داخل الدروس.",
      fr: "Une vraie question du chapitre Logique et une vraie carte de révision — exactement le contenu que vous trouverez dans les leçons."
    },
    "try.qcm.t":     { ar: "اختبار QCM سريع", fr: "Un QCM express" },
    "try.qcm.d": {
      ar: "سؤالان من قلب الفصل الأول (المنطق) مع تصحيح فوري وشرح بالعربية — تماماً كصفحات الاختبار الحقيقية.",
      fr: "Deux questions du chapitre 1 (Logique) avec correction immédiate et explication en arabe — comme dans les vraies pages QCM."
    },
    "try.qcm.btn":   { ar: "ابدأ الاختبار السريع", fr: "Lancer le QCM express" },
    "try.qcm.prev":  { ar: "عينة من الأسئلة الحقيقية:", fr: "Extrait des vraies questions :" },
    "try.fc.t":      { ar: "بطاقة مراجعة تفاعلية", fr: "Une carte de révision interactive" },
    "try.fc.d": {
      ar: "اقلب البطاقة بالنقر أو بلوحة المسافة — ثم تابع إلى المجموعة الكاملة لكل فصل.",
      fr: "Retournez la carte en cliquant (ou avec la barre d'espace) — puis enchaînez vers la série complète de chaque chapitre."
    },
    "try.fc.hint":   { ar: "انقر على البطاقة لقلبها", fr: "Cliquez sur la carte pour la retourner" },
    "try.fc.answer": { ar: "الجواب", fr: "Réponse" },
    "try.fc.prev":   { ar: "البطاقة السابقة", fr: "Carte précédente" },
    "try.fc.next":   { ar: "البطاقة التالية", fr: "Carte suivante" },
    "try.fc.flip":   { ar: "قلب البطاقة", fr: "Retourner la carte" },
    "try.fc.all":    { ar: "كل بطاقات الفصل", fr: "Toutes les cartes du chapitre" },

    /* ---------- QCM dialog ---------- */
    "qcm.dlg.title": { ar: "اختبار سريع — المنطق", fr: "QCM express — Logique" },
    "qcm.dlg.sub":   { ar: "مقتطف حقيقي من QCM الفصل الأول", fr: "Extrait authentique du QCM du chapitre 1" },
    "qcm.dlg.close": { ar: "إغلاق الاختبار", fr: "Fermer le QCM" },
    "qcm.progress":  { ar: "السؤال {a} من {b}", fr: "Question {a} / {b}" },
    "qcm.verdict.ok":  { ar: "جواب صحيح!", fr: "Bonne réponse !" },
    "qcm.verdict.bad": { ar: "جواب خاطئ.", fr: "Mauvaise réponse." },
    "qcm.why":       { ar: "الشرح:", fr: "Explication :" },
    "qcm.next":      { ar: "السؤال التالي", fr: "Question suivante" },
    "qcm.finish":    { ar: "شاهد النتيجة", fr: "Voir le résultat" },
    "qcm.result.t":  { ar: "نتيجتك في هذا المقتطف", fr: "Votre score sur cet extrait" },
    "qcm.result.d":  { ar: "هذه لقطة سريعة فقط — الاختبار الكامل يخلط الأسئلة ويحفظ أفضل نتيجة.", fr: "Ce n'est qu'un aperçu — le QCM complet mélange les questions et garde votre record." },
    "qcm.result.full": { ar: "افتح اختبار الفصل الكامل", fr: "Ouvrir le QCM complet du chapitre" },
    "qcm.result.again": { ar: "أعد المقتطف", fr: "Refaire l'extrait" },

    /* ---------- Identité ---------- */
    "id.kicker":     { ar: "عن المنصة", fr: "La plateforme" },
    "id.quote":      { ar: "تعلَّم، افهم، وتقدَّم — بلا ضجيج ولا تعقيد.", fr: "Apprendre, comprendre et progresser — sans bruit, sans complexité." },
    "id.who": {
      ar: "Unesstudy منصة تعليمية مستقلة أنشأها طالب لطلبة السنة الجامعية الأولى: الدروس والملخصات والتمارين والاختبارات في مكان واحد، بواجهة هادئة تساعد على التركيز.",
      fr: "Unesstudy est une plateforme pédagogique indépendante, créée par un étudiant pour les étudiants de première année : cours, résumés, exercices et tests réunis en un seul lieu, avec une interface calme qui aide à se concentrer."
    },
    "id.p1": { ar: "محتوى بالفرنسية مع شرح عربي مبسط — كما تُدار الدروس فعلياً.", fr: "Un contenu en français avec explication en arabe — comme les cours sont réellement dispensés." },
    "id.p2": { ar: "كل أداة تعمل فعلاً: الدروس، التصحيح، البطاقات، والنتائج المحفوظة.", fr: "Des outils qui fonctionnent réellement : leçons, corrections, cartes et scores mémorisés." },
    "id.p3": { ar: "بدون حساب ولا تسجيل — افتح الموقع وابدأ المراجعة مباشرة.", fr: "Sans compte ni inscription — ouvrez le site et révisez directement." },

    /* ---------- Footer ---------- */
    "ft.tagline": {
      ar: "منصة تعليمية مستقلة لطلبة الجامعة — دروس، تمارين، اختبارات وبطاقات مراجعة، بالعربية والفرنسية.",
      fr: "Une plateforme pédagogique indépendante pour les étudiants — cours, exercices, QCM et cartes de révision, en arabe et en français."
    },
    "ft.explore":  { ar: "استكشف", fr: "Explorer" },
    "ft.info":     { ar: "معلومات", fr: "Informations" },
    "ft.licences": { ar: "رخص الموارد", fr: "Licences des ressources" },
    "ft.wa":       { ar: "انضم إلى المجموعة على واتساب", fr: "Rejoindre le groupe WhatsApp" },
    "ft.base":     { ar: "Unesstudy — أنشأه الطالب Youness Baou / يونس بعو", fr: "Unesstudy — créé par l'étudiant Youness Baou / يونس بعو" },
    "ft.rights":   { ar: "المنصة والشعار اسم وعلامة مسجَّلان لمشروع Unesstudy.", fr: "Unesstudy et son logo sont le nom et la marque du projet Unesstudy." },

    /* ---------- Toasts ---------- */
    "toast.lang.ar": { ar: "تم التبديل إلى العربية", fr: "Langue passée en arabe" },
    "toast.lang.fr": { ar: "تم التبديل إلى الفرنسية", fr: "Langue passée en français" }
  };

  var current = "ar";

  function detect() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ar" || saved === "fr") return saved;
    } catch (e) { /* stockage indisponible : défaut */ }
    return "ar"; /* اللغة الافتراضية كما في الموقع الحالي */
  }

  function t(key) {
    var entry = DICT[key];
    if (!entry) return key;
    return entry[current] || entry.ar || key;
  }

  /* تعبير بسيط: {n} / {a} / {b} */
  function tf(key, vars) {
    var s = t(key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split("{" + k + "}").join(String(vars[k]));
      });
    }
    return s;
  }

  function applyStatic() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.title = t("meta.title");
  }

  function applyLang(lang, opts) {
    if (lang !== "ar" && lang !== "fr") lang = "ar";
    current = lang;
    var html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* تجاهل */ }

    /* أزرار المبدّل */
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang-btn") === lang ? "true" : "false");
    });
    var toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-label", t("nav.lang.aria"));
      var label = toggleBtn.querySelector("[data-lang-label]");
      if (label) label.textContent = (lang === "ar") ? "FR" : "ع";
    }

    applyStatic();

    if (!opts || !opts.silent) {
      /* تحديث كل المحتوى الديناميكي (الكتالوج، البطاقات، الاختبار…) */
      document.dispatchEvent(new CustomEvent("unes:lang", { detail: { lang: lang } }));
    }
  }

  function init() {
    document.documentElement.classList.add("unes-i18n-ready");
    applyLang(detect(), { silent: true });

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang-btn");
        if (lang === current) return;
        applyLang(lang);
        showToast(tf(lang === "ar" ? "toast.lang.ar" : "toast.lang.fr"));
      });
    });
    var toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        var next = (current === "ar") ? "fr" : "ar";
        applyLang(next);
        showToast(tf(next === "ar" ? "toast.lang.ar" : "toast.lang.fr"));
      });
    }
  }

  /* رسالة عابرة صغيرة (نفس روح الصفحات الأصلية) */
  var toastTimer = null;
  function showToast(msg) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    requestAnimationFrame(function () { toast.classList.add("show"); });
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
      setTimeout(function () { toast.hidden = true; }, 250);
    }, 2200);
  }

  /* واجهة عامة للصفحة */
  window.UnesI18N = {
    t: t,
    tf: tf,
    get lang() { return current; },
    applyLang: applyLang,
    showToast: showToast
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

})();
