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
    "id.quote":      { ar: "تعلّم، افهم، وتقدّم — بلا ضجيج ولا تعقيد.", fr: "Apprendre, comprendre et progresser — sans bruit, sans complexité." },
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
    "ft.rights":   { ar: "المنصة والشعار اسم وعلامة مسجّلان لمشروع Unesstudy.", fr: "Unesstudy et son logo sont le nom et la marque du projet Unesstudy." },

    /* ---------- Toasts ---------- */
    "toast.lang.ar": { ar: "تم التبديل إلى العربية", fr: "Langue passée en arabe" },
    "toast.lang.fr": { ar: "تم التبديل إلى الفرنسية", fr: "Langue passée en français" },

    /* ---------- Coquille commune des pages internes ---------- */
    "nav.home":      { ar: "الرئيسية", fr: "Accueil" },
    "nav.algo":      { ar: "الخوارزمية وبرمجة C", fr: "Algorithmique & C" },
    "nav.menu.aria": { ar: "فتح القائمة والإعدادات", fr: "Ouvrir le menu et les réglages" },
    "nav.theme.aria":{ ar: "تبديل الوضع الداكن / الفاتح", fr: "Basculer le mode sombre / clair" },
    "nav.skip":      { ar: "الانتقال إلى المحتوى", fr: "Aller au contenu" },

    /* ---------- Espace algorithmique ---------- */
    "algo.meta.title": { ar: "Unesstudy — الخوارزمية وبرمجة C", fr: "Unesstudy — Algorithmique & Programmation C" },

    /* ---------- À propos ---------- */
    "about.meta.title": { ar: "عن الموقع — Unesstudy", fr: "À propos — Unesstudy" },
    "about.hero.badge": { ar: "عن Unesstudy", fr: "À propos d'Unesstudy" },
    "about.hero.t1":    { ar: "مرحباً بك في", fr: "Bienvenue sur" },
    "about.hero.sub": {
      ar: "منصة تعليمية رقمية هدفها تسهيل المراجعة وتنظيم التعلم، من خلال جمع الدروس والملخصات والتمارين المصححة والاختبارات في فضاء واحد، بتصميم بسيط يساعدك على التركيز والتقدم خطوة بخطوة.",
      fr: "Une plateforme éducative numérique dont le but est de faciliter la révision et d'organiser l'apprentissage, en réunissant cours, résumés, exercices corrigés et tests en un seul espace, avec un design simple qui aide à se concentrer et à progresser pas à pas."
    },
    "about.cta.contact": { ar: "تواصل معنا", fr: "Nous contacter" },
    "about.cta.home":    { ar: "اكتشف الموقع", fr: "Découvrir le site" },
    "about.find.title":  { ar: "ماذا ستجد في Unesstudy؟", fr: "Que trouverez-vous sur Unesstudy ?" },
    "about.find.intro":  { ar: "نوفر فضاءً منظماً للمراجعة، يضم موارد تعليمية تختلف حسب المادة، ومن بينها:", fr: "Nous offrons un espace de révision organisé, avec des ressources qui varient selon la matière, notamment :" },
    "about.find.1.t": { ar: "الدروس والملخصات:", fr: "Cours et résumés :" },
    "about.find.1.d": { ar: "محتوى مرتب يساعدك على فهم المفاهيم ومراجعتها.", fr: "un contenu structuré qui aide à comprendre et à réviser les notions." },
    "about.find.2.t": { ar: "التمارين المصححة:", fr: "Exercices corrigés :" },
    "about.find.2.d": { ar: "حاول حل التمرين بنفسك، ثم اعرض التصحيح للتحقق من فهمك.", fr: "cherchez d'abord, puis révélez la correction pour vérifier votre compréhension." },
    "about.find.3.t": { ar: "بطاقات المراجعة (Flashcards):", fr: "Cartes de révision :" },
    "about.find.3.d": { ar: "لتثبيت التعاريف والأفكار الأساسية.", fr: "pour ancrer les définitions et les idées essentielles." },
    "about.find.4.t": { ar: "اختبارات QCM:", fr: "QCM :" },
    "about.find.4.d": { ar: "اختبر معلوماتك وتعرّف على النقاط التي تحتاج إلى مراجعة.", fr: "testez vos connaissances et repérez ce qui demande une révision." },
    "about.find.5.t": { ar: "أدوات مساعدة:", fr: "Outils d'accompagnement :" },
    "about.find.5.d": { ar: "وسائل رقمية لتسهيل الدراسة والاستعداد للامتحانات.", fr: "des moyens numériques pour étudier et préparer les examens." },
    "about.ai.title": { ar: "Unesstudy AI — مساعدك الذكي", fr: "Unesstudy AI — votre assistant intelligent" },
    "about.ai.p1": {
      ar: "يتوفر الموقع على مساعد ذكي يمكنه مساعدتك في فهم المفاهيم، وشرح خطوات الحل، والإجابة عن الأسئلة الدراسية. يمكنك محاورته باللغة التي تناسبك، مع إمكانية الاستفادة من سجل المحادثات عند تسجيل الدخول.",
      fr: "Un assistant intelligent peut vous aider à comprendre les notions, à expliquer les étapes d'un raisonnement et à répondre aux questions d'étude. Discutez dans la langue qui vous convient, avec l'historique des conversations après connexion."
    },
    "about.ai.p2": {
      ar: "تذكّر أن إجابات الذكاء الاصطناعي قد تخطئ أحياناً؛ لذلك راجع النتائج وقارنها دائماً بالدروس والمراجع المعتمدة، خصوصاً في التمارين والحسابات.",
      fr: "Rappel : les réponses de l'IA peuvent parfois se tromper ; vérifiez toujours les résultats et comparez-les aux cours et aux références officielles, surtout pour les exercices et les calculs."
    },
    "about.how.title": { ar: "كيف تستفيد من المنصة؟", fr: "Comment profiter de la plateforme ?" },
    "about.how.1": { ar: "اختر المادة أو المسار الذي تريد مراجعته.", fr: "Choisissez la matière ou le parcours à réviser." },
    "about.how.2": { ar: "ابدأ بقراءة الدرس أو الملخص وفهم الأفكار الأساسية.", fr: "Commencez par lire le cours ou le résumé et comprendre les idées clés." },
    "about.how.3": { ar: "جرّب حل التمارين بنفسك قبل فتح التصحيح.", fr: "Essayez de résoudre les exercices vous-même avant d'ouvrir la correction." },
    "about.how.4": { ar: "استعمل بطاقات المراجعة واختبارات QCM لتقييم فهمك.", fr: "Utilisez les cartes de révision et les QCM pour évaluer votre compréhension." },
    "about.how.5": { ar: "استعِن بـ Unesstudy AI عند الحاجة إلى توضيح إضافي، ولا تعتمد عليه بديلاً عن المراجع.", fr: "Faites appel à Unesstudy AI pour une explication supplémentaire, sans le considérer comme un substitut aux références." },
    "about.vision.title": { ar: "رؤيتنا", fr: "Notre vision" },
    "about.vision.p": {
      ar: "نطمح إلى تطوير Unesstudy باستمرار ليكون فضاءً تعليمياً مفيداً وسهل الاستخدام، يجمع الموارد والأدوات التي يحتاجها الطالب، ويجعل المراجعة أكثر تنظيماً وتفاعلاً. نعمل على تحسين المحتوى والتجربة اعتماداً على الملاحظات والاقتراحات.",
      fr: "Nous développons Unesstudy en continu pour en faire un espace éducatif utile et simple d'utilisation, qui réunit les ressources et les outils dont l'étudiant a besoin et rend la révision plus organisée et interactive. Nous améliorons le contenu et l'expérience grâce à vos retours et suggestions."
    },
    "about.priv.title": { ar: "الخصوصية والشفافية", fr: "Confidentialité et transparence" },
    "about.priv.p": {
      ar: "بعض الخدمات والميزات، مثل تسجيل الدخول وحفظ المحادثات واستعمال المساعد الذكي، تعتمد على خدمات خارجية لمعالجة البيانات اللازمة لتشغيلها. لا تشارك معلومات حساسة داخل المحادثات، واطّلع على سياسة الخصوصية وشروط الاستخدام لمعرفة التفاصيل.",
      fr: "Certains services — connexion, historique des conversations, assistant IA — reposent sur des services externes pour traiter les données nécessaires à leur fonctionnement. Ne partagez pas d'informations sensibles dans les conversations ; consultez la politique de confidentialité et les conditions d'utilisation pour les détails."
    },
    "about.fb.t": { ar: "لديك اقتراح أو وجدت خطأ؟", fr: "Une suggestion ou une erreur ?" },
    "about.fb.p": {
      ar: "نرحب بملاحظاتك للمساهمة في تطوير المنصة. تواصل معنا عبر",
      fr: "Vos remarques contribuent à faire progresser la plateforme. Écrivez-nous via"
    },

    /* ---------- Contact ---------- */
    "contact.meta.title": { ar: "تواصل معي — Unesstudy", fr: "Contact — Unesstudy" },
    "contact.badge":      { ar: "Algèbre 1", fr: "Algèbre 1" },
    "contact.hero.title": { ar: "تواصل معي", fr: "Contact" },
    "contact.hero.sub": {
      ar: "سؤال في تمرين؟ ملاحظة على ملخص؟ خطأ في الموقع؟ راسلني مباشرة — أسرع طريقة هي واتساب.",
      fr: "Une question sur un exercice ? Une remarque sur un résumé ? Une erreur sur le site ? Écris-moi directement — le plus rapide reste WhatsApp."
    },
    "contact.wa.title":  { ar: "واتساب", fr: "WhatsApp" },
    "contact.wa.fast":   { ar: "(الأسرع)", fr: "(le plus rapide)" },
    "contact.wa.btn":    { ar: "راسلني على واتساب — رسالة جاهزة", fr: "Écris-moi sur WhatsApp — message prêt" },
    "contact.wa.note": {
      ar: "ستفتح رسالة مهذبة تتضمن اسمك وسبب التواصل؛ يمكنك تعديلها وإضافة التفاصيل قبل الإرسال.",
      fr: "Un message poli s'ouvrira avec ton nom et le motif du contact ; tu peux le modifier et ajouter des détails avant l'envoi."
    },
    "contact.tel.title":  { ar: "هاتف", fr: "Téléphone" },
    "contact.tel.btn":    { ar: "اتصل الآن", fr: "Appeler" },
    "contact.mail.title": { ar: "Gmail", fr: "Gmail" },
    "contact.mail.send":  { ar: "أرسل بريداً", fr: "Envoyer un e-mail" },
    "contact.mail.copy":  { ar: "نسخ البريد", fr: "Copier l'adresse" },
    "contact.tech.b":     { ar: "للمشاكل التقنية في الموقع:", fr: "Problème technique sur le site :" },
    "contact.tech.p": {
      ar: "صوّر الشاشة وأرسلها لي على واتساب مع شرح المشكلة بسطر واحد، وسأصلحها بسرعة.",
      fr: "Fais une capture d'écran et envoie-la sur WhatsApp avec une ligne d'explication — la correction suivra vite."
    },

    /* ---------- Outils de révision ---------- */
    "tools.restart":     { ar: "إعادة", fr: "Recommencer" },
    "tools.shuffle":     { ar: "خلط البطاقات", fr: "Mélanger" },
    "tools.back.home":   { ar: "العودة للرئيسية", fr: "Retour à l'accueil" },
    "tools.print":       { ar: "حفظ PDF (طباعة)", fr: "Enregistrer en PDF (imprimer)" },
    "tools.print.hint": {
      ar: "في نافذة الطباعة اختر «حفظ كملف PDF» — الورقة تخرج نظيفة بدون أزرار ولا واجهة.",
      fr: "Dans la fenêtre d'impression, choisissez « Enregistrer au format PDF » — la feuille sort propre, sans boutons ni interface."
    },
    "tools.prev":        { ar: "السابق", fr: "Précédent" },
    "tools.next":        { ar: "التالي", fr: "Suivant" },
    "tools.summary":     { ar: "ملخص", fr: "Fiche" },
    "tools.td":          { ar: "تمارين", fr: "Exercices" },
    "tools.done":        { ar: "مكتمل ✓", fr: "Terminé ✓" },
    "tools.sec.label":   { ar: "أدوات هذه الفقرة:", fr: "Outils de cette leçon :" },
    "tools.prev.fc":     { ar: "السابقة", fr: "Précédente" },
    "tools.next.fc":     { ar: "التالية", fr: "Suivante" },
    "tools.flip":        { ar: "قلب البطاقة", fr: "Retourner la carte" },
    "tools.known":       { ar: "أعرفها ✓", fr: "Je connais ✓" },
    "tools.review":      { ar: "للمراجعة", fr: "À revoir" },
    "tools.hint.slides": {
      ar: "اختصارات: الأسهم ← → للتنقل — M للقائمة — D للوضع الداكن — وعلى الهاتف اسحب بإصبعك",
      fr: "Raccourcis : flèches ← → pour naviguer — M pour le menu — D pour le mode sombre — et sur mobile, balaye avec le doigt"
    },
    "tools.hint.qcm": {
      ar: "اختر جواباً واحداً. يظهر التصحيح فوراً مع شرح بالعربية وإحالة إلى موضع الدرس المعني.",
      fr: "Choisissez une seule réponse. La correction s'affiche immédiatement, avec une explication en arabe et un renvoi vers la partie du cours concernée."
    },
    "tools.hint.fc": {
      ar: "نصيحة: حاول الجواب قبل قلب البطاقة، وعلّم البطاقات الصعبة بـ «للمراجعة» لتعيد مراجعتها لاحقاً.",
      fr: "Conseil : essayez de répondre avant de retourner la carte. Marquez les cartes difficiles avec « À revoir » pour les réviser plus tard."
    },

    /* ---------- QCM : chaînes dynamiques (moteur inchangé) ---------- */
    "qcm.next.q":       { ar: "السؤال التالي", fr: "Question suivante" },
    "qcm.see.result":   { ar: "شاهد النتيجة", fr: "Voir le résultat" },
    "qcm.done.counter": { ar: "انتهى", fr: "Terminé" },
    "qcm.explain.ok":   { ar: "جواب صحيح!", fr: "Bonne réponse !" },
    "qcm.explain.bad":  { ar: "جواب خاطئ.", fr: "Mauvaise réponse." },
    "qcm.explain.label":{ ar: "الشرح:", fr: "Explication en arabe :" },
    "qcm.best.prev":    { ar: "أفضل نتيجة سابقة: {n}%", fr: "Meilleur score précédent : {n}%" },
    "qcm.best.new":     { ar: "رقم قياسي جديد ✓", fr: "Nouveau record ✓" },
    "qcm.result.title": { ar: "النتيجة: {a} / {b}", fr: "Résultat : {a} / {b}" },
    "qcm.msg.100": { ar: "نتيجة كاملة! إتقان ممتاز للشابتر.", fr: "Score parfait ! Excellente maîtrise du chapitre." },
    "qcm.msg.70":  { ar: "نتيجة جيدة جداً — راجع الأسئلة الخاطئة فقط.", fr: "Très bon résultat — révisez uniquement les questions incorrectes." },
    "qcm.msg.40":  { ar: "بداية جيدة — أعد قراءة الأجزاء المشار إليها في الشروح العربية.", fr: "Bon début — relisez les parties indiquées dans les explications en arabe." },
    "qcm.msg.0":   { ar: "واصل المحاولة: أعد قراءة الدرس ثم أعِد الاختبار.", fr: "Continuez vos efforts : relisez le cours, puis refaites le QCM." },

    /* ---------- Flashcards : chaînes dynamiques (moteur inchangé) ---------- */
    "fc.answer":        { ar: "الجواب", fr: "Réponse" },
    "fc.hint":          { ar: "انقر على البطاقة لعرض الجواب", fr: "Cliquez sur la carte pour afficher la réponse" },
    "fc.aria.card":     { ar: "بطاقة {n}: اضغط لقلبها", fr: "Carte {n} : appuyez pour la retourner" },
    "fc.pill.known":    { ar: "أعرفها: {n}", fr: "Connues : {n}" },
    "fc.pill.review":   { ar: "للمراجعة: {n}", fr: "À revoir : {n}" },
    "fc.pill.total":    { ar: "المجموع: {n}", fr: "Total : {n}" },
    "fc.toast.known":   { ar: "أحسنت! بطاقة أعرفها.", fr: "Bravo ! Carte marquée comme connue." },
    "fc.toast.review":  { ar: "أُضيفت إلى قائمة «للمراجعة».", fr: "Carte ajoutée à la liste « À revoir »." },
    "fc.toast.session": { ar: "انتهت الجلسة — {k} أعرفها، {u} للمراجعة. اضغط «إعادة» لجلسة جديدة.", fr: "Série terminée — {k} connues, {u} à revoir. Cliquez sur « Recommencer » pour une nouvelle session." },
    "fc.toast.shuffle": { ar: "خُلطت البطاقات — مراجعة موفقة!", fr: "Cartes mélangées — bonne révision !" },
    "fc.toast.restart": { ar: "جلسة جديدة من البطاقة الأولى", fr: "Nouvelle session depuis la première carte" },

    /* ---------- Pages légales (titres + hero ; corps en arabe) ---------- */
    "legal.meta.privacy": { ar: "سياسة الخصوصية — Unesstudy", fr: "Politique de confidentialité — Unesstudy" },
    "legal.meta.terms":   { ar: "شروط الاستخدام — Unesstudy", fr: "Conditions d'utilisation — Unesstudy" },
    "legal.privacy.badge": { ar: "سياسة الخصوصية — آخر تحديث: ديسمبر 2026", fr: "Politique de confidentialité — dernière mise à jour : décembre 2026" },
    "legal.privacy.t1":   { ar: "سياسة", fr: "Politique de" },
    "legal.privacy.t2":   { ar: "الخصوصية", fr: "confidentialité" },
    "legal.privacy.sub": {
      ar: "توضح هذه الصفحة، بلغة مبسطة تناسب الطلبة، ما يجمعه موقع Unesstudy حالياً وكيف يُستعمل وأين يُحفظ، وما البيانات التي لا يطلبها الموقع مباشرة.",
      fr: "Cette page explique, en termes simples adaptés aux étudiants, ce que le site Unesstudy collecte aujourd'hui, comment c'est utilisé et où c'est conservé, ainsi que les données que le site ne demande pas directement."
    },
    "legal.terms.badge":  { ar: "شروط الاستخدام — آخر تحديث: ديسمبر 2026", fr: "Conditions d'utilisation — dernière mise à jour : décembre 2026" },
    "legal.terms.t1":    { ar: "شروط", fr: "Conditions" },
    "legal.terms.t2":    { ar: "الاستخدام", fr: "d'utilisation" },
    "legal.terms.sub": {
      ar: "تحدد هذه الصفحة القواعد التي تحكم استخدام موقع Unesstudy وخدماته الحالية، وحقوق وواجبات المستخدم وإدارة الموقع، بشكل مبسط ومفهوم للطلبة.",
      fr: "Cette page définit les règles qui régissent l'utilisation du site Unesstudy et de ses services actuels, ainsi que les droits et devoirs de l'utilisateur et de l'administration, de manière simple et compréhensible pour les étudiants."
    },
    "legal.back.home":    { ar: "العودة إلى الرئيسية", fr: "Retour à l'accueil" },
    "legal.link.terms":   { ar: "شروط الاستخدام", fr: "Conditions d'utilisation" },
    "legal.link.privacy": { ar: "سياسة الخصوصية", fr: "Politique de confidentialité" },
    "legal.notice": {
      ar: "هذه الصفحة مكتوبة بالعربية.",
      fr: "Cette page est rédigée en arabe, langue de référence du site ; les titres sont traduits ci-dessous pour la lecture."
    },
    "legal.pv.s1": { ar: "مقدمة", fr: "Introduction" },
    "legal.pv.s2": { ar: "Unesstudy AI والمحادثات المحفوظة", fr: "Unesstudy AI et conversations enregistrées" },
    "legal.pv.s3": { ar: "المعلومات التي يتم جمعها", fr: "Informations collectées" },
    "legal.pv.s4": { ar: "كيفية استخدام المعلومات", fr: "Utilisation des informations" },
    "legal.pv.s5": { ar: "تخزين البيانات وحمايتها", fr: "Stockage et protection des données" },
    "legal.pv.s6": { ar: "الخدمات الخارجية", fr: "Services externes" },
    "legal.pv.s7": { ar: "حقوق المستخدم", fr: "Droits de l'utilisateur" },
    "legal.pv.s8": { ar: "الإطار القانوني", fr: "Cadre juridique" },
    "legal.pv.s9": { ar: "التحديثات والخدمات الجديدة", fr: "Mises à jour et nouveaux services" },
    "legal.tm.s1": { ar: "قبول الشروط", fr: "Acceptation des conditions" },
    "legal.tm.s2": { ar: "الغرض من الموقع", fr: "Objet du site" },
    "legal.tm.s3": { ar: "تسجيل الدخول والمساعد الذكي Unesstudy AI", fr: "Connexion et assistant Unesstudy AI" },
    "legal.tm.s4": { ar: "مسؤولية المستخدم عن الملفات والمحتوى الذي يرفعه أو يستخدمه", fr: "Responsabilité de l'utilisateur sur les fichiers et contenus" },
    "legal.tm.s5": { ar: "حقوق الملكية الفكرية", fr: "Droits de propriété intellectuelle" },
    "legal.tm.s6": { ar: "الاستخدام الممنوع", fr: "Usages interdits" },
    "legal.tm.s7": { ar: "توفر الخدمات والتحديثات", fr: "Disponibilité des services et mises à jour" },
    "legal.tm.s8": { ar: "التعديلات على الشروط", fr: "Modifications des conditions" }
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
    /* Titre par page : les pages internes déclarent <html data-title-key="…">
       (les outils qui fixent leur titre dynamiquement le réécrivent après
       coup — le commutateur ne l'écrase qu'au changement de langue). */
    document.title = t(document.documentElement.getAttribute("data-title-key") || "meta.title");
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
