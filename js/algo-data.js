/* ==========================================================================
   algo-data.js — بيانات مسار الخوارزميات والبرمجة بلغة C (Unesstudy)
   بنية المسار: فصلان فقط —
     الفصل 1 «Algorithmique» : مفتوح — محتواه كله من مقرر Prof Y. FARHAOUI
       (ملخصا PDF الرسميان للعناصر الأساسية والبنيات الشرطية)، ويُجمَّع من
       js/algo-content-bases.js و js/algo-content-alternatives.js.
     الفصل 2 «Langage C»     : مقفل — بانتظار الملخصات الرسمية، بدون أي محتوى مُختلق.
   لا يحتوي المسار على فصل ثالث ولا على دروس الحلقات (Les boucles).
   لإضافة درس أو تمرين أو سؤال QCM أو بطاقة مراجعة: انسخ أحد القوالب في ملف
   المحتوى المناسب (bases أو alternatives) — هذا الملف للبنية فقط.
   ========================================================================== */

"use strict";

const ALGO_COURSE = {
  id: "algorithmique",
  titleFr: "Algorithmique & Programmation en C",
  titleAr: "الخوارزميات والبرمجة بلغة C",
  module: "Module : Algo et Prog 1",
  teacher: "Prof Y. FARHAOUI",
  teacherThankAr: "شكر خاص للأستاذ على دروس وسلاسل تمارين المقرر المعتمدة في هذا المسار.",
  school: "FST Errachidia — Université Moulay Ismaïl (2026/2027)",

  chapters: [
    {
      id: "algo-chap1",
      num: 1,
      titleFr: "Algorithmique",
      titleAr: "الخوارزميات",
      pdf: "assets/pdf/Resume_Algo_Chap1_Youness_Baou.pdf",
      pdfReady: true,
      pdfs: [
        {
          url: "assets/pdf/Resume_Algo_Chap1_Youness_Baou.pdf",
          labelFr: "Résumé — Les éléments de base (PDF)",
          labelAr: "تحميل ملخص العناصر الأساسية PDF"
        },
        {
          url: "assets/pdf/Resume_Algo_Chap2_Youness_Baou.pdf",
          labelFr: "Résumé — Les Structures Alternatives (PDF)",
          labelAr: "تحميل ملخص البنيات الشرطية PDF"
        }
      ],
      sections: [
        {
          id: "algo-bases",
          titleFr: "Les éléments de base d'un algorithme",
          titleAr: "العناصر الأساسية للخوارزمية",
          lessonIds: ["c1-l1", "c1-l2", "c1-l3", "c1-l4", "c1-l5"]
        },
        {
          id: "algo-alternatives",
          titleFr: "Les Structures Alternatives",
          titleAr: "البنيات الشرطية (الاختيارية)",
          lessonIds: ["c2-l1", "c2-l2", "c2-l3", "c2-l4"]
        }
      ],
      lessons: [],
      exercices: [],
      qcm: [],
      flashcards: [],
      fiche: []
    },
    {
      id: "algo-chap2",
      num: 2,
      titleFr: "Langage C",
      titleAr: "لغة C",
      locked: true,
      pdfReady: false,
      /* Langage C: لا دروس بعد. المحتوى يأتي فقط من ملخصات PDF الرسمية عند توفرها —
         لا يُختلق أي محتوى هنا. */
      pendingAr: "هذا الفصل مخصص لدورة لغة C. المحتوى سيُضاف حصراً من الملخصات الرسمية (PDF) عند توفرها — لا يُضاف أي محتوى من عند الموقع.",
      pendingFr: "Chapitre réservé au Langage C. Le contenu sera ajouté uniquement à partir des résumés PDF officiels dès qu'ils seront disponibles.",
      lessons: [],
      exercices: [],
      qcm: [],
      flashcards: [],
      fiche: []
    }
  ]
};

/* ---------- التجميع: دمج وحدات المحتوى في الفصل الأول ---------- */
(function () {
  const ch1 = ALGO_COURSE.chapters[0];
  const bases = (typeof window !== "undefined" && window.ALGO_CONTENT_BASES) || null;
  const alts = (typeof window !== "undefined" && window.ALGO_CONTENT_ALTS) || null;
  if (bases) {
    ch1.lessons = ch1.lessons.concat(bases.lessons || []);
    ch1.exercices = ch1.exercices.concat(bases.exercices || []);
    ch1.qcm = ch1.qcm.concat(bases.qcm || []);
    ch1.flashcards = ch1.flashcards.concat(bases.flashcards || []);
    ch1.fiche = ch1.fiche.concat(bases.fiche || []);
  }
  if (alts) {
    ch1.lessons = ch1.lessons.concat(alts.lessons || []);
    ch1.exercices = ch1.exercices.concat(alts.exercices || []);
    ch1.qcm = ch1.qcm.concat(alts.qcm || []);
    ch1.flashcards = ch1.flashcards.concat(alts.flashcards || []);
    ch1.fiche = ch1.fiche.concat(alts.fiche || []);
  }
})();
