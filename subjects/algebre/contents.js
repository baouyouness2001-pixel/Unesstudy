/* ==========================================================================
   contents.js — سجل ملفات المحتوى
   --------------------------------------------------------------------------
   كيف تضيف فقرة جديدة لاحقاً (خطوات 2 و 3 و 4)؟
     1) سننشئ ملفاً جديداً في مجلد js/content باسم مثل: chap1-ensembles.js
     2) تضيف سطراً واحداً هنا بنفس النمط الموجود بالأسفل.
   ملاحظة مهمة: المفتاح دائماً بالشكل "chapX/secY" والمسار نسبي لمجلد صفحات المسار subjects/algebre.
   ========================================================================== */

const SECTION_FILES = {

  /* ---------- الشابتر 1 : Logique — Ensembles — Applications ---------- */
  "chap1/raisonnement":   "../../js/content/chap1-raisonnement.js",
  "chap1/ensembles":      "../../js/content/chap1-ensembles.js",      // ← خطوة 2
  "chap1/demonstrations": "../../js/content/chap1-demonstrations.js", // ← خطوة 2
  "chap1/applications":   "../../js/content/chap1-applications.js",   // ← خطوة 2
  "chap1/relations":      "../../js/content/chap1-relations.js",      // ← خطوة 2
  "chap1/exercices": [
    "../../js/content/chap1-exercices-1.js",
    "../../js/content/chap1-exercices-2.js",
    "../../js/content/chap1-exercices-3.js",
    "../../js/content/chap1-exercices-4.js",
  ],                                    // ← خطوة 3 (ملف مقسم إلى 4 أجزاء)

  /* أدوات الشابتر 1 (الخطوة 4): بطاقات مراجعة + QCM + فشيت/ملخص */
  "chap1/flashcards": "../../js/content/chap1-flashcards.js",
  "chap1/qcm":        "../../js/content/chap1-qcm.js",
  "chap1/fiche":      "../../js/content/chap1-fiche.js",

  /* ---------- الشابتر 2 : Polynômes et fractions rationnelles ---------- */
  "chap2/qcm":        "../../js/content/chap2-qcm.js",        // QCM (22 سؤالاً)
  "chap2/flashcards": "../../js/content/chap2-flashcards.js", // بطاقات مراجعة (29 بطاقة)
  "chap2/fiche":      "../../js/content/chap2-fiche.js",      // فشيت مراجعة (من درس الشابتر 2)

  /* ---------- الشابتر 3 : Espaces vectoriels ---------- */

  /* ---------- الشابتر 4 : Matrices et systèmes linéaires ---------- */
};
