/* ==========================================================================
   algo/course.js — بيانات فضاء « Algorithmique & Programmation »
   -------------------------------------------------------------------------
   كل المحتوى مأخوذ من المقرر المرفق فقط:
     COURS ALGO-C — Prof Y. FARHAOUI — FST Errachidia — Université Moulay Ismail
     Module: Algo et Prog 1 — Filière GI, GC, GP, MSD — 2026/2027
   الشرح بالعربية مكتوب بشكل مبسّط ومنفصل عن النص الفرنسي (لا خلط في نفس الجملة).
   لغة C غير موجودة هنا إطلاقاً: الفضاء « Langage C » مقفول وفارغ تماماً.

   كيف تضيف درساً/سؤالاً/تمريناً لاحقاً؟ انظر README.md (نسخ ولصق فقط).
   ========================================================================== */

"use strict";

const ALGO_COURSE = {
  id: "algo",
  titleFr: "Algorithmique & Programmation",
  titleAr: "الخوارزميات والبرمجة",
  module: "Algo et Prog 1",
  schoolFr: "FST Errachidia — Université Moulay Ismail",
  schoolAr: "كلية العلوم والتقنيات الراشيدية — جامعة مولاي إسماعيل",
  academicYear: "2026/2027",
  /* اسم الأستاذ يظهر فقط داخل ترويسة المادة المفتوحة (وليس في نصوص مشتركة) */
  teacher: "Prof Y. FARHAOUI",
  teacherThanksAr: "شكراً للأستاذ Y. FARHAOUI على مقرر « Algo et Prog 1 »",

  chapters: [
    {
      id: "algo1", num: 1,
      titleFr: "Les éléments de base d'un algorithme",
      titleAr: "العناصر الأساسية للخوارزمية",
      pdf: "assets/pdf/Resume_Algo_Chap1_Youness_Baou.pdf",
      pdfReady: false,
    },
    {
      id: "algo2", num: 2,
      titleFr: "Les structures alternatives",
      titleAr: "التراكيب البديلة (Si / Selon)",
      pdf: "assets/pdf/Resume_Algo_Chap2_Youness_Baou.pdf",
      pdfReady: false,
    },
    {
      id: "algo3", num: 3,
      titleFr: "Les structures répétitives",
      titleAr: "التراكيب التكرارية (الحلقات)",
      pdf: "assets/pdf/Resume_Algo_Chap3_Youness_Baou.pdf",
      pdfReady: false,
    },
  ],

  /* فضاء لغة C: مقفول وخارج منه لا شيء — لا دروس ولا ملفات ولا محتوى */
  cSpace: {
    id: "langc",
    titleFr: "Langage C",
    titleAr: "لغة C",
    locked: true,
    soonAr: "القسم مفتوح لمالك الموقع فقط — اطلب رمز الفتح على واتساب",
  },

  /* قاعدة النجاح في QCM الدرس: 75% ≥ 70% المطلوبة */
  quizPassRatio: 0.70,
};

function getAlgoChapter(chapId){
  return ALGO_COURSE.chapters.find(c => c.id === chapId) || null;
}
