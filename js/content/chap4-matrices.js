/* ==========================================================================
   content/chap4-matrices.js — Chapitre 4 : Matrices et systèmes linéaires
   Section : Matrices / المصفوفات
   ========================================================================== */

window.SECTION_CONTENT = {
  chap: "chap4",
  sec:  "matrices",

  slides: [

    /* ---------- الشريحة 1 : التعريف والعمليات ---------- */
    {
      title: "Matrices : définition et premières opérations",
      titleAr: "المصفوفات: التعريف والعمليات الأولى",
      blocks: [
        {
          type: "definition",
          fr: "Une <b>matrice</b> A de \\(M_{n,p}(K)\\) est un tableau de np nombres (de K) rangés en n lignes et p colonnes ; le nombre de la ligne i et de la colonne j se note \\(a_{ij}\\). <br>La <b>somme</b> de deux matrices de même taille se calcule terme à terme, et le produit par un scalaire aussi : \\((\\lambda A)_{ij} = \\lambda a_{ij}\\).",
          ar: "المصفوفة جدول أعداد له n سطراً وp عموداً. الجمع والضرب بالعدد يُجرَيان عنصراً بعنصر — بشرط أن يكون الحجمان متطابقين في الجمع.",
        },
        {
          type: "exemple",
          fr: "\\(\\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix} + \\begin{pmatrix} 4 & 0 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} 5 & 2 \\\\ 1 & 4 \\end{pmatrix}\\) et \\(2 \\cdot \\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix} = \\begin{pmatrix} 2 & 4 \\\\ 0 & 6 \\end{pmatrix}\\).",
          ar: "أمثلة رقمية مباشرة: جمع عنصراً بعنصر، ثم مضاعفة كل العناصر في 2.",
        },
        {
          type: "remarque",
          fr: "\\(M_{n,p}(K)\\) muni de ces deux opérations est un espace vectoriel de dimension np : c'est un exemple du chapitre 3.",
          ar: "لاحظ الاتصال بالشابتر 3: مجموعة المصفوفات \\(M_{n,p}(K)\\) فضاء اتجاهي بعده np.",
        },
      ],
    },

    /* ---------- الشريحة 2 : الجداء المصفوفي ---------- */
    {
      title: "Produit matriciel",
      titleAr: "الجداء المصفوفي",
      blocks: [
        {
          type: "definition",
          fr: "Si \\(A \\in M_{n,p}(K)\\) et \\(B \\in M_{p,q}(K)\\) (le nombre de colonnes de A égale le nombre de lignes de B), le produit \\(AB \\in M_{n,q}(K)\\) est défini par : <br>\\[(AB)_{ij} = \\sum_{k=1}^{p} a_{ik}\\, b_{kj}\\] <br>« ligne de A fois colonne de B ».",
          ar: "الجداء: كل خانة \\((AB)_{ij}\\) تُحسب بسطر i من A ضرب عمود j من B ثم جمع النواتج. شرط الجداء: عدد أعمدة الأولى = عدد أسطر الثانية.",
        },
        {
          type: "exemple",
          fr: "\\(\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} = \\begin{pmatrix} 1\\cdot0 + 2\\cdot1 & 1\\cdot1 + 2\\cdot0 \\\\ 3\\cdot0 + 4\\cdot1 & 3\\cdot1 + 4\\cdot0 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 4 & 3 \\end{pmatrix}\\).",
          ar: "احسب خانة بخانة: السطر الأول مع العمودين، ثم السطر الثاني. لا تستعجل — الخطأ الحسابي هنا هو الأكثر شيوعاً.",
        },
        {
          type: "attention",
          items: [
            {
              fr: "En général \\(AB \\neq BA\\) : le produit matriciel n'est pas commutatif.",
              ar: "الجداء المصفوفي ليس تبديلياً: رتّب المعاملات كما هي في النص، لا تعيد الترتيب.",
            },
            {
              fr: "\\(AB = 0\\) n'entraîne pas \\(A = 0\\) ou \\(B = 0\\) : par exemple \\(\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}^2 = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}\\).",
              ar: "جداء معدوم لا يعني أن أحد العاملين معدوم — مثال المصفوفة المرتفعة على مربعها فوق يكفي كهدام.",
            },
          ],
        },
      ],
    },

    /* ---------- الشريحة 3 : المنقولة والمصفوفات الخاصة ---------- */
    {
      title: "Transposée et matrices remarquables",
      titleAr: "المنقولة والمصفوفات الخاصة",
      blocks: [
        {
          type: "definition",
          fr: "La <b>transposée</b> \\(A^{t}\\) d'une matrice A s'obtient en échangeant lignes et colonnes : \\((A^{t})_{ij} = a_{ji}\\). Propriétés : \\((A^{t})^{t} = A\\) ; \\((A + B)^{t} = A^{t} + B^{t}\\) ; \\((\\lambda A)^{t} = \\lambda A^{t}\\) ; \\((AB)^{t} = B^{t} A^{t}\\) (l'ordre s'inverse !).",
          ar: "المنقولة = قلب الأسطر والأعمدة. احفظ الجداء المُنقول: يعكس الترتيب \\((AB)^t = B^t A^t\\) — سؤال QCM كلاسيكي.",
        },
        {
          type: "definition",
          items: [
            {
              fr: "La matrice <b>identité</b> \\(I_n\\) : des 1 sur la diagonale et des 0 ailleurs ; elle vérifie \\(AI_n = I_nA = A\\) pour toute A de \\(M_n(K)\\).",
              ar: "مصفوفة الوحدة: عنصر محيّد للجداء — مثل العدد 1 في الأعداد.",
            },
            {
              fr: "Une matrice <b>diagonale</b> : coefficients non nuls seulement sur la diagonale ; une matrice <b>triangulaire</b> : des zéros d'un côté de la diagonale.",
              ar: "القطرية: غير صفري على القطر فقط. المثلثية: أصفار فوق أو تحت القطر.",
            },
          ],
        },
      ],
    },

    /* ---------- الشريحة 4 : القابلية للقلب ---------- */
    {
      title: "Matrices inversibles",
      titleAr: "المصفوفات القابلة للقلب",
      blocks: [
        {
          type: "definition",
          fr: "Une matrice \\(A \\in M_n(K)\\) est <b>inversible</b> s'il existe \\(B \\in M_n(K)\\) telle que \\(AB = BA = I_n\\). Cette matrice B est alors unique et se note \\(A^{-1}\\).",
          ar: "المصفوفة القابلة للقلب لها جداء عكسي يعيدها إلى وحدة: \\(AB = BA = I_n\\). العكس وحيد عند وجوده.",
        },
        {
          type: "methode",
          fr: "Pour \\(A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\) : A est inversible si et seulement si \\(ad - bc \\neq 0\\), et alors <br>\\[A^{-1} = \\dfrac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}\\]",
          ar: "صيغة معكوس 2×2: عكس القطرين وتغيير إشارتي الضلعين، والكل مقسوم على المحدد \\(ad - bc\\). شرط الوجود: المحدد غير معدوم.",
        },
        {
          type: "exemple",
          fr: "\\(A = \\begin{pmatrix} 2 & 1 \\\\ 3 & 2 \\end{pmatrix}\\) : \\(ad - bc = 4 - 3 = 1 \\neq 0\\), donc \\(A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -3 & 2 \\end{pmatrix}\\). Vérification : \\(AA^{-1} = \\begin{pmatrix} 4-3 & -2+2 \\\\ 6-6 & -3+4 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}\\).",
          ar: "تأكد دائماً من المعكوس بجداء يعطي وحدة — ثوانٍ من الحساب تُطمئنك على كل التمرين.",
        },
        {
          type: "proposition",
          fr: "A est inversible si et seulement si le système homogène \\(AX = 0\\) a pour seule solution \\(X = 0\\) (c'est-à-dire : rang de A égal à n).",
          ar: "الجسر مع فقرة الأنظمة: المعكوس موجود ⟺ النظام المتجانس لا حل له إلا الصفر ⟺ الرتبة كاملة.",
        },
      ],
    },

    /* ---------- الشريحة 5 : الربط والخلاصة ---------- */
    {
      title: "Lien avec les systèmes linéaires — À retenir",
      titleAr: "الربط مع الأنظمة الخطية — خلاصة الشابتر",
      blocks: [
        {
          type: "proposition",
          fr: "Résoudre le système \\(AX = B\\) avec A inversible : la solution est \\(X = A^{-1}B\\), et elle est unique. Exemple : pour \\(A = \\begin{pmatrix} 2 & 1 \\\\ 3 & 2 \\end{pmatrix}\\) et \\(B = \\begin{pmatrix} 5 \\\\ 8 \\end{pmatrix}\\) : \\(X = A^{-1}B = \\begin{pmatrix} 2 & -1 \\\\ -3 & 2 \\end{pmatrix}\\begin{pmatrix} 5 \\\\ 8 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}\\).",
          ar: "لما A قابلة للقلب: الحل \\(X = A^{-1}B\\) وحيد وغيره يحسب جداءً واحداً. تحقق: \\(2\\cdot2 + 1\\cdot1 = 5\\) و \\(3\\cdot2 + 2\\cdot1 = 8\\) — صحيح.",
        },
        {
          type: "astuce",
          items: [
            {
              fr: "Avant tout produit : vérifier que les tailles sont compatibles \\((n \\times p)(p \\times q)\\).",
              ar: "قبل أي جداء: تحقق من التوافق \\((n \\times p)(p \\times q)\\) وإلا فالجداء غير معرّف.",
            },
            {
              fr: "\\((AB)^{t} = B^{t}A^{t}\\) : « chaussettes puis chaussures » — l'ordre s'inverse.",
              ar: "المنقولة تعكس الترتيب دائماً — احفظ القاعدة بصورة «الجوارب قبل الحذاء».",
            },
            {
              fr: "Pour 2×2, tout passe par le déterminant \\(ad - bc\\) : nul ⟹ pas d'inverse.",
              ar: "في 2×2 المحدد يقرر كل شيء: معدوم ⟶ لا معكوس، غير معدوم ⟶ احسب بالصيغة الجاهزة.",
            },
          ],
        },
        {
          type: "attention",
          fr: "Fin du chapitre 4. Les outils TD / Flashcards / QCM / Fiche de ce chapitre arriveront plus tard ; pour réviser efficacement, refaites l'exemple du pivot de Gauss et l'exemple d'inverse sur papier.",
          ar: "انتهى الشابتر 4. سلاسل التمارين وبطاقات المراجعة والاختبار ستُضاف لاحقاً — حتى ذلك الحين، أعد حل مثال المحور ومثال المعكوس على الورق.",
        },
      ],
    },
  ],
};
