/* ==========================================================================
   content/chap1-raisonnement.js — محتوى الفقرة التجريبية (الخطوة 1)
   Chapitre 1 — Raisonnement
   --------------------------------------------------------------------------
   المحتوى النظري منقول حرفياً من ملف الدرس:
   MSD-14 GP-14 GI-14 GC-14 chap1 ( — )
   الشرح بالعربية المبسطة منفصل عن النص الفرنسي (بدون خلط في نفس الجملة).
   في الخطوة 2 سنكمل بقية فقرات الشابتر 1 بنفس النمط.
   ========================================================================== */

window.SECTION_CONTENT = {
  chap: "chap1",
  sec:  "raisonnement",

  slides: [

    /* ---------- الشريحة 1 : Implication ---------- */
    {
      title: "Implication",
      titleAr: "الاستلزام",
      blocks: [
        {
          type: "definition",
          fr: "Si P et Q sont deux assertions, alors (NON P) ou Q se note \\(P \\Rightarrow Q\\). Le connecteur \\(\\Rightarrow\\) est appelé <b>implication</b>, et l'assertion \\(P \\Rightarrow Q\\) se lit alors « P implique Q ».",
          ar: "الاستلزام \\(P \\Rightarrow Q\\) معناه شيئاً واحداً فقط: إذا كان \\(P\\) صحيحاً فيجب أن يكون \\(Q\\) صحيحاً. أما إذا كان \\(P\\) خاطئاً فالاستلزام صحيح تلقائياً ولا يُطالبك بشيء.",
        },
        {
          type: "remarque",
          fr: "Soient P et Q deux assertions. Pour démontrer \\(P \\Rightarrow Q\\) : si P est fausse, alors il n'y a rien à faire ; si P est vraie, alors on est dans l'obligation de prouver que Q est vraie.",
          ar: "بمعنى عملي: كل الشغل في إثبات \\(P \\Rightarrow Q\\) يكون في إثبات \\(Q\\) بعد افتراض \\(P\\) صحيحة. ولا يجوز إثبات \\(P\\) ثم تجاهل \\(Q\\).",
        },
      ],
    },

    /* ---------- الشريحة 2 : Négation d'une implication ---------- */
    {
      title: "Négation d'une implication",
      titleAr: "نفي الاستلزام",
      blocks: [
        {
          type: "definition",
          fr: "Si P et Q sont deux assertions, la négation de \\(P \\Rightarrow Q\\) s'écrit : P et (NON Q).",
          ar: "لهدم استلزام لا يلزمنا سوى مثال واحد: حالة يكون فيها \\(P\\) صحيحاً و \\(Q\\) خاطئاً في نفس الوقت.",
        },
        {
          type: "proposition",
          fr: "Soit P(x) et Q(x) deux prédicats de la variable x définis sur un ensemble E. La négation de l'assertion « \\(\\forall x \\in E,\\ P(x) \\Rightarrow Q(x)\\) » est : \\(\\exists x \\in E,\\ P(x)\\ \\text{et}\\ (\\text{NON}\\ Q(x))\\).",
          ar: "قاعدة مهمة: نفي «لكل... يستلزم» هو «يوجد مثال يكون فيه الأول صحيحاً والثاني خاطئاً».",
        },
      ],
    },

    /* ---------- الشريحة 3 : Équivalence ---------- */
    {
      title: "Équivalence",
      titleAr: "التكافؤ",
      blocks: [
        {
          type: "definition",
          fr: "Si P et Q sont deux assertions, l'assertion \\(P \\Leftrightarrow Q\\) est l'abréviation de : \\((P \\Rightarrow Q)\\ \\text{ET}\\ (Q \\Rightarrow P)\\). Le connecteur « \\(\\Leftrightarrow\\) » est appelé <b>équivalence</b>, et l'assertion \\(P \\Leftrightarrow Q\\) se lit « P équivaut à Q » ou encore « P est équivalente à Q ».",
          ar: "التكافؤ اتجاهان معاً: استلزام من \\(P\\) إلى \\(Q\\) واستلزام عكسي من \\(Q\\) إلى \\(P\\).",
        },
        {
          type: "remarque",
          fr: "L'équivalence \\(P \\Leftrightarrow Q\\) étant la connexion par ET de l'implication \\(P \\Rightarrow Q\\) et de l'implication \\(Q \\Rightarrow P\\) : si l'on sait que \\(P \\Leftrightarrow Q\\) est vraie (hypothèse), alors on sait que les deux implications sont vraies ; pour justifier que \\(P \\Leftrightarrow Q\\) est vraie (conclusion), on a besoin de prouver les deux implications.",
          ar: "لا تكتب الرمز \\(\\Leftrightarrow\\) بين جملتين إلا إذا أثبتّ الاتجاهين معاً. إثبات اتجاه واحد لا يكفي أبداً.",
        },
      ],
    },

    /* ---------- الشريحة 4 : Contraposée et réciproque ---------- */
    {
      title: "Contraposée et implication réciproque",
      titleAr: "المتضادة والعكس",
      blocks: [
        {
          type: "definition",
          fr: "\\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\) est la <b>contraposée</b> de l'implication \\(P \\Rightarrow Q\\). \\(Q \\Rightarrow P\\) est l'<b>implication réciproque</b> de l'implication \\(P \\Rightarrow Q\\).",
          ar: "انتبه: المتضادة (contraposée) ليست العكس (réciproque). هما شيئان مختلفان تماماً.",
        },
        {
          type: "proposition",
          fr: "L'assertion \\(P \\Rightarrow Q\\) est vraie si, et seulement si, sa contraposée est vraie.",
          ar: "هذه الخاصية هي المبرر القانوني لطريقة الإثبات بالتضاد.",
        },
        {
          type: "preuve",
          fr: "Par définition, \\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\) s'écrit (NON (NON Q)) OU (NON P), ou encore Q OU (NON P), ce qui est équivalent à (NON P) OU Q, et donc à \\(P \\Rightarrow Q\\).",
          ar: "الفكرة ببساطة: «ليس ليس» ترجعنا إلى الأصل.",
        },
        {
          type: "erreur",
          items: [
            {
              fr: "Croire que \\(Q \\Rightarrow P\\) est vraie dès que \\(P \\Rightarrow Q\\) est vraie.",
              ar: "العكس ليس صحيحاً تلقائياً. مثال: \\(x = 2\\) يستلزم \\(x^2 = 4\\)، لكن \\(x^2 = 4\\) لا يستلزم \\(x = 2\\) لأن \\(x\\) يمكن أن يكون \\(-2\\).",
            },
            {
              fr: "Penser que \\(P \\Rightarrow Q\\) est fausse lorsque P est fausse.",
              ar: "خطأ شائع في أسئلة جدول الصواب: إذا كانت الفرضية \\(P\\) خاطئة فالاستلزام \\(P \\Rightarrow Q\\) صحيح تلقائياً.",
            },
          ],
        },
      ],
    },

    /* ---------- الشريحة 5 : خلاصة الفقرة ---------- */
    {
      title: "À retenir",
      titleAr: "خلاصة الفقرة",
      blocks: [
        {
          type: "astuce",
          items: [
            {
              fr: "Pour démontrer \\(P \\Leftrightarrow Q\\) : prouver deux implications, \\(\\Rightarrow\\) puis \\(\\Leftarrow\\).",
              ar: "قسّم إثبات التكافؤ في ورقتك إلى خطوتين واضحتين بعنوانين.",
            },
            {
              fr: "Mémo : la contraposée est toujours équivalente à l'implication, la réciproque non.",
              ar: "احفظ: المتضادة تعادل الأصل دائماً، أما العكس فقد يكون خاطئاً.",
            },
            {
              fr: "La négation de « \\(\\forall\\) » donne « \\(\\exists\\) » et la négation de « \\(\\exists\\) » donne « \\(\\forall\\) ».",
              ar: "احفظ: نفي «لكل» هو «يوجد»، ونفي «يوجد» هو «لكل».",
            },
          ],
        },
        {
          type: "attention",
          fr: "Dans ce site, chaque terme technique reste en français, et l'explication est toujours en arabe.",
          ar: "الفقرة القادمة: Opérations sur les ensembles (العمليات على المجموعات) — تُضاف في الخطوة 2.",
        },
      ],
    },
  ],
};
