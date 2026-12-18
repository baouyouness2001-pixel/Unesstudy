/* ==========================================================================
   content/chap1-ensembles.js — الخطوة 2
   Chapitre 1 — Section : Opérations sur les ensembles
   --------------------------------------------------------------------------
   المحتوى النظري منقول حرفياً من ملف الدرس:
   MSD-14 GP-14 GI-14 GC-14 chap1 ( — ) صفحات 7 إلى 12.
   القاعدة نفسها المتبعة في chap1-raisonnement.js:
     النص الفرنسي كما في الدرس + شرح عربي مبسّط منفصل عنه.
   ========================================================================== */

window.SECTION_CONTENT = {
  chap: "chap1",
  sec:  "ensembles",

  slides: [

    /* ---------- الشريحة 1 : Inclusion et égalité ---------- */
    {
      title: "Inclusion et égalité d'ensembles",
      titleAr: "الاحتواء ومساواة المجموعات",
      blocks: [
        {
          type: "definition",
          fr: "<b>(Relation d'inclusion)</b> Soient E et F deux ensembles. L'assertion \\(\\forall x \\in F,\\ x \\in E\\) se lit « F est inclus dans E » ou « F est une partie de E », et se note \\(F \\subset E\\).",
          ar: "قول \\(F \\subset E\\) معناه بالضبط: كل عنصر موجود في \\(F\\) موجود أيضاً في \\(E\\). لا يُشترط أن تكون \\(F\\) أصغر من \\(E\\) — يمكن أن تكون مساوية له.",
        },
        {
          type: "definition",
          fr: "<b>(Égalité d'ensembles)</b> Par convention, deux ensembles E et F sont égaux si, et seulement si, tout élément de l'un est élément de l'autre, ou encore : \\((\\forall x \\in E,\\ x \\in F)\\ \\text{ET}\\ (\\forall x \\in F,\\ x \\in E)\\). En termes d'inclusion, cette équivalence devient : \\(E = F \\Leftrightarrow (E \\subset F\\ \\text{ET}\\ F \\subset E)\\).",
          ar: "لإثبات أن مجموعتين متساويتين نستعمل دائماً طريقة <b>التضمين المزدوج</b> : نثبت أن الأولى داخل الثانية، ثم أن الثانية داخل الأولى. اتجاه واحد لا يكفي أبداً.",
        },
      ],
    },

    /* ---------- الشريحة 2 : Réunion, intersection, disjoints ---------- */
    {
      title: "Réunion et intersection",
      titleAr: "الاتحاد والتقاطع",
      blocks: [
        {
          type: "definition",
          fr: "Soit E et F deux ensembles.<ul><li>La <b>réunion</b> de E et F est l'ensemble, noté \\(E \\cup F\\) (lire « E union F »), des éléments qui sont dans E ou dans F ; on a donc : \\(x \\in E \\cup F \\Leftrightarrow (x \\in E\\ \\text{OU}\\ x \\in F)\\).</li><li>L'<b>intersection</b> de E et F est l'ensemble, noté \\(E \\cap F\\) (lire « E inter F »), des éléments qui sont à la fois dans E et dans F ; on a donc : \\(x \\in E \\cap F \\Leftrightarrow (x \\in E\\ \\text{ET}\\ x \\in F)\\).</li></ul>",
          ar: "قارن جيداً: «union» ترجمتها «أو» (يكفي أن يكون العنصر في واحدة منهما)، و«inter» ترجمتها «و» (لا بد أن يكون في المجموعتين معاً). هذا الربط هو مفتاح كل تمارين هذا الدرس.",
        },
        {
          type: "definition",
          fr: "<b>(Ensembles disjoints)</b> Deux ensembles E et F sont disjoints si \\(E \\cap F = \\varnothing\\).",
          ar: "المجموعتان منفصلتان إذا لم يشتركا في أي عنصر: تقاطعهما فارغ.",
        },
      ],
    },

    /* ---------- الشريحة 3 : Distributivité ---------- */
    {
      title: "Propriétés de distributivité",
      titleAr: "خاصية التوزيع",
      blocks: [
        {
          type: "proposition",
          fr: "Soit E un ensemble non vide et A, B et C trois sous-ensembles de E. On a les propriétés de distributivité suivantes :<br>1. \\(A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)\\).<br>2. \\(A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)\\).",
          ar: "التوزيع موجود في المجموعات كما في الأعداد: التقاطع يتوزع على الاتحاد، والاتحاد يتوزع على التقاطع. خاصية تُستعمل كثيراً في التبسيط.",
        },
        {
          type: "preuve",
          fr: "<b>(Pour la 1)</b> Montrons d'abord que \\(A \\cap (B \\cup C) \\subset (A \\cap B) \\cup (A \\cap C)\\). Soit \\(x \\in A \\cap (B \\cup C)\\), alors \\(x \\in A\\) et \\(x \\in B \\cup C\\). Ainsi : si \\(x \\in B\\) alors \\(x \\in A \\cap B\\) ; si \\(x \\in C\\) alors \\(x \\in A \\cap C\\). On en déduit que \\(x \\in A \\cap B\\) ou \\(x \\in A \\cap C\\), ce qui est équivalent à \\(x \\in (A \\cap B) \\cup (A \\cap C)\\). De la même façon, on vérifie que \\((A \\cap B) \\cup (A \\cap C) \\subset A \\cap (B \\cup C)\\). D'où l'égalité. (La 2 est un exercice.)",
          ar: "لاحظ البنية: أثبتّنا التضمين في اتجاه واحد، ثم في الاتجاه المعاكس — دائماً نفس طريقة التضمين المزدوج. خذ عناصر ملموسة (مثلاً أعداداً صحيحة) وجرّب تتبع الخطوات لتقتنع بها.",
        },
      ],
    },

    /* ---------- الشريحة 4 : Exercices du cours (équivalences à connaître) ---------- */
    {
      title: "Équivalences à savoir justifier",
      titleAr: "تكافؤات يجب إتقان تبريرها",
      blocks: [
        {
          type: "exemple",
          items: [
            { fr: "\\(A \\subset B \\Leftrightarrow A \\cup B = B\\).",
              ar: "إضافة مجموعة داخل أخرى لا تغيّر شيئاً." },
            { fr: "\\(A = B \\Leftrightarrow A \\cap B = A \\cup B\\).",
              ar: "إذا تقاطع المجموعتان مع اتحادهما صارا نفس المجموعة." },
            { fr: "\\(A \\cup B = A \\cap C \\Leftrightarrow B \\subset A \\subset C\\).",
              ar: "المساواة تفرض ترتيباً: \\(B\\) أصغر ثم \\(A\\) ثم \\(C\\)." },
            { fr: "\\((A \\cup B = A \\cup C)\\ \\text{ET}\\ (A \\cap B = A \\cap C) \\Leftrightarrow B = C\\).",
              ar: "إذا اتفقت المجموعتان في الاتحاد والتقاطع مع \\(A\\) فهما متساويتان." },
          ],
        },
        {
          type: "methode",
          fr: "Pour justifier ce type d'équivalence, on prouve les deux implications séparément, et chaque implication se prouve par des équivalences successives sur l'appartenance d'un élément \\(x\\) quelconque.",
          ar: "الخطة الدائمة: خذ عنصراً عامّاً \\(x\\) وترجم عضويته بكل رمز إلى «و/أو» على العناصر. الحلول المفصلة تأتي في خطوة التمارين بإذن الله.",
        },
      ],
    },

    /* ---------- الشريحة 5 : Différence et complémentaire ---------- */
    {
      title: "Différence et complémentaire",
      titleAr: "الفارق والمتممة",
      blocks: [
        {
          type: "definition",
          fr: "Soit E et F deux ensembles.<ul><li>On appelle <b>différence ensembliste</b> « E moins F », l'ensemble noté \\(E \\setminus F\\) (lire « E privé de F »), des éléments qui sont dans E mais pas dans F ; on a donc : \\(x \\in E \\setminus F \\Leftrightarrow (x \\in E\\ \\text{ET}\\ x \\notin F)\\).</li><li>Lorsque \\(F \\subset E\\), l'ensemble \\(E \\setminus F\\) s'appelle <b>complémentaire</b> de F dans E, et il se note alors \\(\\complement_E F\\), ou \\(F^{c}\\), ou encore \\(\\overline{F}\\).</li></ul>",
          ar: "الفارق \\(E \\setminus F\\) يبقى معرَّفاً حتى لو لم تكن \\(F\\) داخل \\(E\\). أما المتممة فتُذكر فقط عندما \\(F\\) داخل \\(E\\) — وهي كل عناصر \\(E\\) التي خارج \\(F\\).",
        },
        {
          type: "remarque",
          fr: "Si F est une partie de l'ensemble E, alors \\(\\complement_E(\\complement_E F) = F\\), conséquence immédiate de l'équivalence « non(non P) \\(\\Leftrightarrow\\) P ».",
          ar: "متممة المتممة ترجع إلى الأصل — نفس قاعدة «نفي النفي» التي رأيناها في الاستدلال.",
        },
        {
          type: "astuce",
          items: [
            { fr: "\\(x \\in \\complement_E F \\Leftrightarrow x \\in E\\ \\text{ET}\\ x \\notin F\\).",
              ar: "لتجنب الخطأ: المتممة تُحسب داخل \\(E\\) دائماً، فلا تنسَ شرط الانتماء إلى \\(E\\)." },
            { fr: "\\(E \\setminus F = E \\cap \\complement_E F\\) (à retrouver avec la définition).",
              ar: "الفارق = تقاطع مع المتممة — صيغة تختصر كثيراً في الحسابات." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 6 : Ensemble des parties ---------- */
    {
      title: "Ensemble des parties",
      titleAr: "مجموعة الأجزاء",
      blocks: [
        {
          type: "definition",
          fr: "Soit E un ensemble. L'ensemble des parties de E se note \\(\\mathcal{P}(E)\\), et vérifie : \\(F \\in \\mathcal{P}(E) \\Leftrightarrow F \\subset E\\).",
          ar: "انتبه لمستويين مختلفين: قول \\(F \\in \\mathcal{P}(E)\\) تعني بالضبط أن \\(F\\) مجموعة داخل \\(E\\). عنصر من جهة، مجموعة من جهة أخرى.",
        },
        {
          type: "exemple",
          fr: "Si \\(E = \\{1, 2\\}\\), alors on a \\(\\mathcal{P}(E) = \\{\\varnothing, \\{1\\}, \\{2\\}, \\{1,2\\}\\}\\). Pour être sûr de n'oublier aucun élément de \\(\\mathcal{P}(E)\\), classons les parties en fonction de leur nombre d'éléments :<ul><li>les parties à 0 élément ; en fait il n'y en a qu'une : \\(\\varnothing\\) ;</li><li>les parties à 1 élément, encore appelées <b>singletons</b> ; il y en a deux : \\(\\{1\\}\\) et \\(\\{2\\}\\) ;</li><li>les parties à 2 éléments ; ici il n'y en a qu'une : \\(E = \\{1, 2\\}\\).</li></ul>",
          ar: "الترتيب حسب عدد العناصر يضمن ألا تنسى أياً من الأجزاء: فارغة، ثم أحادية (singletons)، ثم الكاملة. جرب نفس التصنيف مع \\(E=\\{1,2,3\\}\\) وستجد 8 أجزاء.",
        },
      ],
    },

    /* ---------- الشريحة 7 : خلاصة الفقرة ---------- */
    {
      title: "À retenir",
      titleAr: "خلاصة الفقرة",
      blocks: [
        {
          type: "astuce",
          items: [
            { fr: "Pour montrer \\(A = B\\) : prouver \\(A \\subset B\\) puis \\(B \\subset A\\) (double inclusion).",
              ar: "مساواة المجموعات = تضمين مزدوج. اكتب العنوانين دائماً قبل الشروع في الإثبات." },
            { fr: "Tout passe par l'appartenance d'un élément \\(x\\) quelconque : traduisez \\(\\cup\\) par OU et \\(\\cap\\) par ET.",
              ar: "الأداة الوحيدة المطلوبة: عنصر عام \\(x\\) وترجمة الرموز إلى «أو/و»." },
            { fr: "\\(\\varnothing\\) est incluse dans tout ensemble, et tout ensemble est inclus dans lui-même.",
              ar: "المجموعة الفارغة داخل الجميع، وكل مجموعة داخل نفسها — تفاصيل تُطلب في التمارين." },
          ],
        },
        {
          type: "attention",
          fr: "Ne pas confondre l'élément \\(x\\) et le singleton \\(\\{x\\}\\), ni l'appartenance \\(\\in\\) et l'inclusion \\(\\subset\\).",
          ar: "خطأ شائع: الخلط بين \\(x\\) و \\(\\{x\\}\\)، وبين \\(\\in\\) و \\(\\subset\\). قبل كل سطر اسأل نفسك: أأتحدث عن عنصر أم عن مجموعة؟",
        },
      ],
    },
  ],
};
