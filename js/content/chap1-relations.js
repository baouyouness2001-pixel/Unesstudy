/* ==========================================================================
   content/chap1-relations.js — الخطوة 2
   Chapitre 1 — Section : Relations binaires
   --------------------------------------------------------------------------
   المحتوى النظري منقول حرفياً من ملف الدرس:
   MSD-14 GP-14 GI-14 GC-14 chap1 ( — ) صفحات 45 إلى 54.
   القاعدة نفسها: النص الفرنسي كما في الدرس + شرح عربي مبسّط منفصل عنه.
   ========================================================================== */

window.SECTION_CONTENT = {
  chap: "chap1",
  sec:  "relations",

  slides: [

    /* ---------- الشريحة 1 : Relation binaire ---------- */
    {
      title: "Relation binaire",
      titleAr: "العلاقة الثنائية",
      blocks: [
        {
          type: "definition",
          fr: "On appelle <b>relation binaire</b> sur un ensemble E toute partie de \\(E \\times E\\). Si R est une telle relation, la proposition \\((x, y) \\in R\\) sera notée de préférence : \\(x \\,R\\, y\\) pour tous \\(x, y \\in E\\), et lue : « x est en relation avec y par R ».",
          ar: "العلاقة الثنائية ليست شيئاً غامضاً: إنها مجموعة من الأزواج \\((x, y)\\) — وقال «  \\(x\\) في علاقة مع   \\(y\\)» معناه فقط أن الزوج ينتمي إلى هذه المجموعة.",
        },
        {
          type: "exemple",
          items: [
            { fr: "la relation d'égalité = sur E ;",
              ar: "المساواة: زوجان متساويان فقط." },
            { fr: "les relations \\(\\le\\) et \\(<\\) sur \\(\\mathbb{R}\\) ;",
              ar: "الترتيب على الأعداد الحقيقية — علاقات تعرفها منذ سنوات." },
            { fr: "la relation d'inclusion \\(\\subset\\) sur \\(\\mathcal{P}(E)\\) ;",
              ar: "الاحتواء بين مجموعة الأجزاء — من فقرة المجموعات." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 2 : Relation d'équivalence ---------- */
    {
      title: "Relation d'équivalence",
      titleAr: "علاقة التكافؤ",
      blocks: [
        {
          type: "definition",
          fr: "Une relation binaire R sur E est une <b>relation d'équivalence</b> sur E si elle est :<ul><li><b>réflexive</b> : \\(\\forall x \\in E,\\ x \\,R\\, x\\) ;</li><li><b>symétrique</b> : \\(\\forall (x, y) \\in E^2,\\ x \\,R\\, y \\Rightarrow y \\,R\\, x\\) ;</li><li><b>transitive</b> : \\(\\forall (x, y, z) \\in E^3,\\ (x \\,R\\, y\\ \\text{et}\\ y \\,R\\, z) \\Rightarrow x \\,R\\, z\\).</li></ul>",
          ar: "الخصائص الثلاث بالترتيب: كل شيء يعكس نفسه، والعكس مزدوج الاتجاه، والتسلسل يُختصر إلى أوله وآخره. في التمارين تتحقق من الخصائص واحدة واحدة بنفس هذا الترتيب.",
        },
        {
          type: "remarque",
          fr: "Sur tout ensemble E, l'égalité est évidemment une relation d'équivalence.",
          ar: "المساواة هي النموذج الأول لعلاقة تكافؤ — كل علاقة تكافؤ تعمل كـ«مساواة جديدة» بين العناصر المتشابهة.",
        },
      ],
    },

    /* ---------- الشريحة 3 : Exemple — congruence modulo n ---------- */
    {
      title: "Exemple : congruence modulo n",
      titleAr: "مثال أساسي: التطابق بالنسبة إلى n",
      blocks: [
        {
          type: "exemple",
          fr: "Si \\(n \\in \\mathbb{N}\\), alors la relation définie sur \\(\\mathbb{Z}\\) par : \\(x \\,R\\, y \\Leftrightarrow \\exists k \\in \\mathbb{Z},\\ x - y = kn\\), est une relation d'équivalence sur \\(\\mathbb{Z}\\), appelée <b>congruence modulo n</b>. Si x et y sont deux éléments de \\(\\mathbb{Z}\\) en relation pour la congruence modulo n, on dit que x est congru à y modulo n et l'on écrit \\(x \\equiv y \\ [n]\\).",
          ar: "العلاقة تربط عددين إذا كان فرقهما مضاعف صحيح لـ \\(n\\). مثال محسوس: التطابق بالنسبة إلى 2 يجمع الأعداد الزوجية معاً والفردية معاً — بذلك تُصنَّف \\(\\mathbb{Z}\\) إلى صنفين فقط.",
        },
        {
          type: "methode",
          fr: "Pour vérifier les trois propriétés sur la congruence : réflexive avec k = 0, symétrique avec −k, transitive en additionnant les deux relations \\(x - y = kn\\) et \\(y - z = k'n\\).",
          ar: "هذه الخطة الثلاثية نفسها تُستعمل في كل تمارين «أثبتّ أن العلاقة تكافؤية» — احفظ الحيل: صفر للمتابكية، الطرح للتماثل، الجمع للانتقالية.",
        },
      ],
    },

    /* ---------- الشريحة 4 : Classes d'équivalence ---------- */
    {
      title: "Classes d'équivalence",
      titleAr: "أصناف التكافؤ",
      blocks: [
        {
          type: "definition",
          fr: "Soit R une relation d'équivalence sur un ensemble E.<ul><li>Pour tout \\(x \\in E\\), l'ensemble \\(\\{y \\in E \\mid x \\,R\\, y\\}\\) est appelé <b>classe d'équivalence</b> de x pour R ; cet ensemble est noté \\(\\mathrm{cl}(x)\\), voire \\(\\overline{x}\\) ou \\(\\dot{x}\\).</li><li>Une partie X de E est une classe d'équivalence s'il existe un \\(x \\in E\\) tel que \\(X = \\mathrm{cl}(x)\\) ; un tel x est alors appelé un <b>représentant</b> de X.</li></ul>",
          ar: "صنف العنصر \\(x\\) هو كل من يشبهه: العنصر وجميع من يرتبط به. وممثل الصنف هو أي عنصر يعيش فيه — الصنف الواحد له ممثلون كثر، وكلهم يعرّفون الصنف نفسه.",
        },
        {
          type: "remarque",
          fr: "Pour tout élément x de E, on a \\(x \\in \\mathrm{cl}(x)\\).",
          ar: "كل عنصر يسكن صنفه الخاصة بفضل المتابكية — تفصيل صغير لكنه يُستعمل في كل براهين هذا الجزء.",
        },
        {
          type: "exemple",
          items: [
            { fr: "Pour la congruence modulo 2 sur \\(\\mathbb{Z}\\), il y a deux classes d'équivalence : la classe de 0 qui est l'ensemble des nombres pairs, la classe de 1 qui est l'ensemble des nombres impairs.",
              ar: "صنفان فقط: الزوجية والفردية — وممثل كل صنف يكفي لتسميته." },
            { fr: "Pour la congruence modulo 5 sur \\(\\mathbb{Z}\\), il y a 5 classes d'équivalence qui sont : \\(\\overline{0}, \\overline{1}, \\overline{2}, \\overline{3}, \\overline{4}\\) ; pour tout \\(x \\in \\mathbb{Z}\\), on a \\(\\overline{x} = \\{x + 5k ;\\ k \\in \\mathbb{Z}\\}\\).",
              ar: "باقي القسمة على 5 يحدد الصنف: خمسة أصناف ممثّلة بالأعداد من 0 إلى 4، وكل عدد صحيح يقع في صنف باقيه." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 5 : Caractérisation ---------- */
    {
      title: "Deux éléments dans la même classe",
      titleAr: "متى يسكن عنصران الصنف نفسه؟",
      blocks: [
        {
          type: "proposition",
          fr: "Étant donné une relation d'équivalence R sur un ensemble E, ainsi que deux éléments x et y de E, les propriétés suivantes sont équivalentes :<br>1. \\(x \\,R\\, y\\) ;<br>2. \\(y \\in \\mathrm{cl}(x)\\) ;<br>3. \\(\\mathrm{cl}(x) = \\mathrm{cl}(y)\\).",
          ar: "ثلاث صيغ لفكرة واحدة: الارتباط بين العنصرين = سكن أحدهما صنف الآخر = تساوي الصنفين. استعمل الصيغة الأنسب لحالة التمرين.",
        },
        {
          type: "methode",
          fr: "Pour calculer une classe, résoudre : \\(y \\in \\mathrm{cl}(x) \\Leftrightarrow x \\,R\\, y\\) puis traduire la relation en équation sur y. Exemple type : \\(x \\,R\\, y \\Leftrightarrow x^2 - y^2 = x - y\\) donne \\(\\mathrm{cl}(x) = \\{x\\} \\cup \\{-x + 1\\}\\).",
          ar: "الطريقة العامة: اكتب شرط الانتماء ثم حُلّ المعادلة بالنسبة إلى \\(y\\). مثال الدرس (علاقة \\(x^2 - y^2 = x - y\\)) يُحلّ بالتحليل: \\(y = x\\) أو \\(y = 1 - x\\) — فالصنف عنصران على الأكثر.",
        },
      ],
    },

    /* ---------- الشريحة 6 : Partition ---------- */
    {
      title: "Partition de E",
      titleAr: "التقسيم الجزئي للمجموعة",
      blocks: [
        {
          type: "definition",
          fr: "Une <b>partition</b> d'un ensemble E est un ensemble de parties de E, toutes non vides, disjointes deux à deux, et dont la réunion est égale à E ; autrement dit, c'est une partie U de \\(\\mathcal{P}(E)\\) telle que :<ul><li>\\(\\forall A \\in U,\\ A \\neq \\varnothing\\) ;</li><li>\\(\\forall A \\in U,\\ \\forall B \\in U,\\ A \\neq B \\Rightarrow A \\cap B = \\varnothing\\) ;</li><li>\\(\\displaystyle\\bigcup_{A \\in U} A = E\\).</li></ul>",
          ar: "التقسيم: صناديق غير فارغة، لا تتقاطع، وتغطي المجموعة كلها — كل عنصر في صندوق واحد بالضبط. مثل توزيع التلاميذ على الفرق: لا لاعب بلا فريق ولا لاعب في فريقين.",
        },
        {
          type: "theoreme",
          fr: "Si R est une relation d'équivalence sur un ensemble E, alors ses classes d'équivalence forment une partition de E.",
          ar: "النظرية المركزية: أصناف التكافؤ تصنّف المجموعة كلها بلا فائض ولا تداخل.",
        },
        {
          type: "preuve",
          fr: "<b>(Idées clés)</b> Pour tout \\(x \\in E\\) : \\(x \\,R\\, x\\), donc \\(x \\in \\mathrm{cl}(x)\\), donc \\(\\mathrm{cl}(x)\\) est non vide et \\(\\bigcup_{x \\in E} \\mathrm{cl}(x) = E\\). Soient x, y tels que \\(\\mathrm{cl}(x)\\) et \\(\\mathrm{cl}(y)\\) ne soient pas disjointes : soit z élément commun. Pour \\(t \\in \\mathrm{cl}(x)\\) : \\(y \\,R\\, z\\) (z ∈ cl(y)), \\(z \\,R\\, x\\) par symétrie, et \\(x \\,R\\, t\\) ; la transitivité donne \\(y \\,R\\, t\\), donc \\(t \\in \\mathrm{cl}(y)\\). Ainsi \\(\\mathrm{cl}(x) \\subset \\mathrm{cl}(y)\\) et, par symétrie des rôles, \\(\\mathrm{cl}(x) = \\mathrm{cl}(y)\\).",
          ar: "الفكرة الذهبية: صنفان لا يتقاطعان أو يتساويان — لا حل ثالث. التقاطع في عنصر واحد فقط يكفي لإثبات التساوي بفضل التماثل والانتقالية.",
        },
      ],
    },

    /* ---------- الشريحة 7 : Relation d'ordre ---------- */
    {
      title: "Relation d'ordre",
      titleAr: "علاقة الترتيب",
      blocks: [
        {
          type: "definition",
          fr: "Une relation binaire R sur E est une <b>relation d'ordre</b> sur E si elle est :<ul><li><b>réflexive</b> : \\(\\forall x \\in E,\\ x \\,R\\, x\\) ;</li><li><b>antisymétrique</b> : \\(\\forall (x, y) \\in E^2,\\ (x \\,R\\, y\\ \\text{et}\\ y \\,R\\, x) \\Rightarrow y = x\\) ;</li><li><b>transitive</b> : \\(\\forall (x, y, z) \\in E^3,\\ (x \\,R\\, y\\ \\text{et}\\ y \\,R\\, z) \\Rightarrow x \\,R\\, z\\).</li></ul>Le couple (E, R) est alors appelé <b>ensemble ordonné</b>.",
          ar: "الفرق الوحيد مع التكافؤ: التماثل استُبدل باللامتماثل (antisymétrique). هنا التشابه يُساوي الأشخاص لا يفرّقهم: إذا كان كلٌّ منهما في علاقة مع الآخر فهما نفس العنصر.",
        },
        {
          type: "exemple",
          fr: "La relation \\(\\le\\) est une relation d'ordre sur \\(\\mathbb{R}\\), ainsi que la relation d'inclusion \\(\\subset\\) sur \\(\\mathcal{P}(E)\\).",
          ar: "مثالان تتحقق منهما الخصائص الثلاث مباشرة — والاحتواء يُظهر أن الترتيب يعمل على المجموعات أيضاً لا على الأعداد فقط.",
        },
        {
          type: "definition",
          fr: "La relation d'ordre R définit un <b>ordre total</b> sur E si deux éléments quelconques de E sont comparables pour R, c'est-à-dire si : \\(\\forall (x, y) \\in E^2,\\ x \\,R\\, y\\ \\text{ou}\\ y \\,R\\, x\\). Dans le cas contraire on dit que c'est un <b>ordre partiel</b>.",
          ar: "ترتيب كلي إذا كان كل عنصرين قابلين للمقارنة دائماً؛ وجزئي إذا وُجد زوجان لا يمكن ترتيبهما. مثال: الاحتواء على \\(\\mathcal{P}(E)\\) جزئي لأن \\(\\{1\\}\\) و \\(\\{2\\}\\) غير قابلتين للمقارنة.",
        },
        {
          type: "exemple",
          items: [
            { fr: "Montrer que la relation d'inclusion est une relation d'ordre sur \\(\\mathcal{P}(E)\\) : est-elle partielle ou totale ?",
              ar: "الاحتواء ترتيب جزئي — ابحث عن مجموعتين غير قابلتين للمقارنة لإثبات ذلك." },
            { fr: "Montrer que la relation de divisibilité définie dans \\(\\mathbb{N}\\) par \\(x \\mid y \\Leftrightarrow \\exists k \\in \\mathbb{N},\\ y = kx\\) est une relation d'ordre. Cet ordre est-il total ?",
              ar: "القابلية ترتيب جزئي على \\(\\mathbb{N}\\): العددان 2 و 3 لا يقارن كلٌّ منهما بالآخر بهذه العلاقة." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 8 : خلاصة الفقرة ---------- */
    {
      title: "À retenir",
      titleAr: "خلاصة الفقرة",
      blocks: [
        {
          type: "astuce",
          items: [
            { fr: "Équivalence : réflexive + symétrique + transitive. Ordre : réflexive + antisymétrique + transitive. Le seul mot qui change est symétrique → antisymétrique.",
              ar: "قارن الخصائص جنباً إلى جنب: الكلمة الوحيدة المتغيرة هي التماثل ← اللامتماثل. بذلك تحفظ التعريفين بجهد واحد." },
            { fr: "Pour prouver qu'une relation est d'équivalence ou d'ordre : vérifier les trois propriétés dans l'ordre, chacune avec sa propre phrase d'introduction.",
              ar: "في الورقة اكتب ثلاث فقرات بعناوين واضحة: المتابكية، ثم التماثل (أو اللامتماثل)، ثم الانتقالية — والمُصحِّح يتبع رأسك." },
            { fr: "Pour montrer que deux classes sont égales : prouver qu'elles ont un élément commun, puis utiliser transitivité + symétrie.",
              ar: "تساوي الصنفين يبدأ دائماً من عنصر مشترك — لا تحاول مقارنة العناصر واحداً واحداً." },
          ],
        },
        {
          type: "erreur",
          items: [
            { fr: "Prouver la réflexivité par « c'est évident » : dans un exercice, chaque propriété exige une preuve écrite avec des quantificateurs.",
              ar: "لا تكتب «واضحة» في المتابكية — اكتب: لكل \\(x\\)، بما أن \\(x - x = 0 = 0 \\cdot n\\) فإن... مثل هذا التفصيل هو ما يُنقط." },
            { fr: "Confondre \\(\\mathrm{cl}(x)\\) (un sous-ensemble de E) et son représentant x (un élément de E).",
              ar: "الصنف مجموعة والأمثل عنصر — الرمز \\(\\overline{x}\\) يوحي بالمجموعة، فلا تعامله كأنه عدد عادي في العمليات." },
          ],
        },
      ],
    },
  ],
};
