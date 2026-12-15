/* ==========================================================================
   data.js — بيانات الشوابتر والفقرات والأدوات (القلب المعلوماتي للموقع)
   العناوين مقروءة من ملفات PDF نفسها (Plan في أول صفحة من كل شابتر).
   عندما نضيف محتوى فقرة جديدة في الخطوات القادمة، لا نغيّر هذا الملف إلا
   نادراً — إضافة المحتوى تتم في مجلد js/content فقط.

   -----------------------------------------------------------------------
   حقول كل شابتر:
     id, num, titleFr, titleAr : كما كانت.
     teacher : أسماء المدرّسين كما وردت في ملفات هذا الشابتر تحديداً —
               تظهر كسطر صغير في بطاقة الشابتر فقط ولا تُحشر في أي نص مشترك.
               اتركها "" إن لم تكن معروفة.
     sections : فقرات الدرس (تظهر في القائمة والبطاقات).
     tools    : الأدوات المتوفرة فعلاً لهذا الشابتر:
                  td         → سلسلة تمارين مصححة (قسم exercices في contents.js)
                  flashcards → بطاقات مراجعة (ملف في js/content + صفحة flashcards.html)
                  qcm        → اختبار QCM        (ملف في js/content + صفحة qcm.html)
                  fiche      → فشيت مراجعة/ملخص (ملف في js/content + صفحة fiche.html)
                true    → يظهر زر الأداة ويعمل
                false   → يظهر «قريباً» بدون رابط
                "hidden" → الزر لا يظهر إطلاقاً (لا نشط ولا «قريباً»)
     ---------------------------------------------------------------------
     ملخص الشابتر (زر «الملخص» في البطاقة) — أول واحد صحيح يفوز:
       pdf    → تحميل ملف PDF مباشر (مثل الشابتر 2) عندما pdfReady: true
       resume → فتح صفحة ملخص داخل الموقع (مثل الشابتر 1: fiche.html)
       لا شيء → يظهر «ملخص — قريباً»

     كيف تضيف ملف PDF حقيقي لشابتر (مثل الشابتر 2)?
       1) ارفع الملف إلى مجلد assets/pdf بالاسم الصحيح
          (مثال: Resume_Chap1_Youness_Baou.pdf — انظر assets/pdf/README.txt)
       2) انتهى (على GitHub Pages): الزر يتحول تلقائياً إلى «تحميل ملخص
          الشابتر PDF» بعد إعادة تحميل الصفحة — فحص pdfOnServer أسفل الملف.
       3) اختياري للاستخدام المحلي file:// فقط: غيّر pdfReady إلى true.
   ========================================================================== */

const CHAPTERS = [

  {
    id: "chap1",
    num: 1,
    titleFr: "Logique — Ensembles — Applications",
    titleAr: "المنطق، المجموعات والتطبيقات",
    teacher: "",   /* أسماء المدرّسين: تُعتمد لاحقاً فقط إن أردتها في بطاقة الشابتر */
    pdf: u("assets/pdf/Resume_Chap1_Youness_Baou.pdf"),
    pdfReady: true,                /* PDF Chapitre 1 verified and published in assets/pdf on main and ad-and-chap2 */
    resume: "fiche.html?chap=chap1", /* ملخص داخل الموقع (فشيت مراجعة قابلة للطباعة PDF) */
    tools: { td: true, flashcards: true, qcm: true, fiche: true },
    sections: [
      { id: "raisonnement",  fr: "Raisonnement",                      ar: "الاستدلال المنطقي" },
      { id: "ensembles",     fr: "Opérations sur les ensembles",      ar: "العمليات على المجموعات" },
      { id: "demonstrations",fr: "Grands types de démonstrations",    ar: "الأنواع الكبرى للبراهين" },
      { id: "applications",  fr: "Applications",                      ar: "التطبيقات" },
      { id: "relations",     fr: "Relations binaires",                ar: "العلاقات الثنائية" },
      { id: "exercices",     fr: "Exercices corrigés (40)",           ar: "تمارين مصححة" },
    ],
  },

  {
    id: "chap2",
    num: 2,
    titleFr: "Polynômes et fractions rationnelles",
    titleAr: "المتعددات الحدودية والكسور النسبية",
    teacher: "",   /* أسماء المدرّسين: تُعتمد لاحقاً فقط إن أردتها في بطاقة الشابتر */
    pdf: u("assets/pdf/Resume_Chap2_Youness_Baou.pdf"),
    pdfReady: true,
    resume: "",
    /* الشابتر 2: لا تمارين TD؛ الفشيت وQCM والبطاقات متاحة */
    tools: { td: "hidden", flashcards: true, qcm: true, fiche: true },
    sections: [
      { id: "polynomes",    fr: "Polynômes à une indéterminée",       ar: "المتعددات الحدودية" },
      { id: "factorisation",fr: "Factorisation irréductible sur R/C", ar: "التحليل إلى عوامل لا تقبل التحليل" },
      { id: "fractions",    fr: "Fractions rationnelles",             ar: "الكسور النسبية" },
      { id: "annexe",       fr: "Annexe — Racines n-ièmes",           ar: "ملحق: الجذور ن-ية والعدد j" },
    ],
  },

  {
    id: "chap3",
    num: 3,
    titleFr: "Espaces vectoriels",
    titleAr: "الفضاءات الاتجاهية",
    teacher: "",
    pdf: "",                    /* لا يوجد PDF منشور لهذا الشابتر المقفول */
    pdfReady: false,
    resume: "",
    tools: { td: false, flashcards: false, qcm: false, fiche: false },
    sections: [
      { id: "structure",     fr: "Structure d'espace vectoriel",      ar: "بنية الفضاء الاتجاهي" },
      { id: "sous-espaces",  fr: "Sous-espaces vectoriels",           ar: "الفضاءات الاتجاهية الجزئية" },
      { id: "familles",      fr: "Familles libres et génératrices",   ar: "العائلات الحرة والمولّدة" },
      { id: "bases",         fr: "Bases et dimension",                ar: "الأسس والبعد" },
      { id: "sommes",        fr: "Sommes directes et supplémentaires",ar: "المجاميع المباشرة والمتكاملة" },
    ],
  },

  {
    id: "chap4",
    num: 4,
    titleFr: "Matrices et systèmes linéaires",
    titleAr: "المصفوفات والأنظمة الخطية",
    teacher: "",
    pdf: "",                    /* لا يوجد PDF منشور لهذا الشابتر المقفول */
    pdfReady: false,
    resume: "",
    tools: { td: false, flashcards: false, qcm: false, fiche: false },
    sections: [
      { id: "systemes", fr: "Systèmes linéaires",                    ar: "الأنظمة الخطية" },
      { id: "matrices", fr: "Matrices",                              ar: "المصفوفات" },
    ],
  },
];

/* أدوات مساعدة سريعة للوصول إلى بيانات الشوابتر */
function getChapter(chapId){
  return CHAPTERS.find(c => c.id === chapId) || null;
}
function getSection(chapId, secId){
  const c = getChapter(chapId);
  if(!c) return null;
  return c.sections.find(s => s.id === secId) || null;
}
/* هل أداة معينة متوفرة لشابتر معين؟ (تُستعمل في home.js و slides.js) */
function toolAvailable(chapId, tool){
  const c = getChapter(chapId);
  return !!(c && c.tools && c.tools[tool]);
}
/* رابط ملخص شابتر (PDF أو صفحة) — نص فارغ إن لم يوجد شيء بعد */
function resumeLink(c){
  if(c.pdfReady) return c.pdf;
  return c.resume || "";
}

/* --------------------------------------------------------------------------
   تفعيل زر «تحميل ملخص الشابتر PDF» تلقائياً بمجرد رفع الملف (Task 2)
   -------------------------------------------------------------------------
   هل ملف ملخص الشابتر موجود فعلاً على الخادم؟ فحص HEAD صامت واحد.
   - بمجرد رفع الملف إلى assets/pdf (سحب وإفلات في GitHub مثلاً) يتحول زر
     «الملخص» إلى زر تحميل الـPDF في البطاقة وفي القائمة الجانبية — بدون
     تعديل أي كود (المسار مأخوذ من هنا فقط: حقل pdf في الشابتر).
   - يعمل فقط عبر http(s): عند فتح الموقع محلياً (file:) يُتجاهل الفحص
     ويبقى العلم اليدوي pdfReady هو المتحكم.
   - الشابتر المقفول لا يُفحص إطلاقاً: لا طلب شبكة ولا أي تسريب للمسار.
   - النتيجة الإيجابية فقط تُحفظ في sessionStorage؛ السالب يُعاد فحصه في كل
     صفحة (طلب HEAD واحد خفيف على خادم ثابت — وقد يظهر سطر 404 مؤقت في
     Console قبل رفع الملف: أمر طبيعي ومتوقع).
   ------------------------------------------------------------------------- */
function pdfOnServer(chap){
  if(!chap || !chap.pdf) return Promise.resolve(false);
  if(chap.pdfReady) return Promise.resolve(true);
  if(typeof LockSys !== "undefined" && LockSys.isLocked && LockSys.isLocked(chap.id)){
    return Promise.resolve(false);
  }
  try{
    if(location.protocol === "file:") return Promise.resolve(false);
    const KEY = "yb-pdf200:" + chap.id;
    try{ if(sessionStorage.getItem(KEY) === "1") return Promise.resolve(true); }catch(e){}
    return fetch(chap.pdf, { method: "HEAD" })
      .then(r => {
        const ok = !!r && r.ok;
        if(ok){ try{ sessionStorage.setItem(KEY, "1"); }catch(e){} }
        return ok;
      })
      .catch(() => false);
  }catch(e){
    return Promise.resolve(false);
  }
}

/* إعدادات فصول Algorithmique وملخصات PDF (مصدر واحد للمسارات) */
const ALGO_CHAPTERS_CFG = [
  {
    id: "algo-chap1",
    num: 1,
    titleFr: "Les éléments de base d'un algorithme",
    titleAr: "العناصر الأساسية للخوارزمية",
    pdf: u("assets/pdf/Resume_Algo_Chap1_Youness_Baou.pdf"),
    pdfReady: true
  },
  {
    id: "algo-chap2",
    num: 2,
    titleFr: "Les Structures Alternatives",
    titleAr: "البنيات الشرطية (الاختيارية)",
    pdf: u("assets/pdf/Resume_Algo_Chap2_Youness_Baou.pdf"),
    pdfReady: true
  },
  {
    id: "algo-chap3",
    num: 3,
    titleFr: "Les structures répétitives (Les boucles)",
    titleAr: "البنيات التكرارية (الحلقات)",
    pdf: u("assets/pdf/Resume_Algo_Chap3_Youness_Baou.pdf"),
    pdfReady: true
  }
];
