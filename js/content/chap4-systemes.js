/* ==========================================================================
   content/chap4-systemes.js — Chapitre 4 : Matrices et systèmes linéaires
   Section : Systèmes linéaires / الأنظمة الخطية
   ========================================================================== */

window.SECTION_CONTENT = {
  chap: "chap4",
  sec:  "systemes",

  slides: [

    /* ---------- الشريحة 1 : تعريفات ---------- */
    {
      title: "Système linéaire : définitions",
      titleAr: "النظام الخطي: تعريفات",
      blocks: [
        {
          type: "definition",
          fr: "Un <b>système linéaire</b> de m équations à n inconnues \\(x_1, \\dots, x_n\\) s'écrit : <br>\\(a_{11}x_1 + a_{12}x_2 + \\dots + a_{1n}x_n = b_1\\)<br>\\(a_{21}x_1 + a_{22}x_2 + \\dots + a_{2n}x_n = b_2\\)<br>\\(\\dots\\)<br>\\(a_{m1}x_1 + a_{m2}x_2 + \\dots + a_{mn}x_n = b_m\\)<br>où les \\(a_{ij}\\) (coefficients) et les \\(b_i\\) (seconds membres) sont dans K. Une <b>solution</b> est un n-uplet \\((x_1, \\dots, x_n)\\) qui vérifie toutes les équations à la fois. Le système est <b>homogène</b> si \\(b_1 = \\dots = b_m = 0\\).",
          ar: "النظام الخطي = مجموعة معادلات من الدرجة الأولى تتقاسم نفس المجهولات. الحل هو القيم التي تحقق كل المعادلات في نفس الوقت. النظام المتجانس هو الذي يكون كل أطرفه ثابتاً تساوي صفراً.",
        },
        {
          type: "remarque",
          fr: "On écrit le système sous forme matricielle \\(AX = B\\) où A est la matrice des coefficients \\((a_{ij})\\), X la colonne des inconnues et B la colonne des seconds membres. Cette écriture sera pleinement exploitée dans la section Matrices.",
          ar: "الكتابة المصفوفية \\(AX = B\\) تختصر النظام كله في سطر واحد — سنعود إليها في فقرة المصفوفات.",
        },
        {
          type: "remarque",
          fr: "Un système peut avoir : aucune solution, une seule solution, ou une infinité de solutions. Jamais exactement 2 ou 3 solutions : l'ensemble des solutions d'un système linéaire homogène est un sous-espace vectoriel.",
          ar: "قاعدة غريبة لكنها صحيحة: عدد حلول نظام خطي إما صفر أو واحد أو ما لا نهاية — لا يوجد نظام خطي له حلّان فقط.",
        },
      ],
    },

    /* ---------- الشريحة 2 : العمليات الأولية ---------- */
    {
      title: "Opérations élémentaires sur les lignes",
      titleAr: "العمليات الأولية على الأسطر",
      blocks: [
        {
          type: "proposition",
          fr: "Les trois <b>opérations élémentaires</b> transforment un système en un système <b>équivalent</b> (exactement les mêmes solutions) : <br>1) permuter deux lignes : \\(L_i \\leftrightarrow L_j\\) ; <br>2) multiplier une ligne par un scalaire non nul : \\(L_i \\leftarrow \\lambda L_i\\) avec \\(\\lambda \\neq 0\\) ; <br>3) ajouter à une ligne un multiple d'une autre : \\(L_i \\leftarrow L_i + \\lambda L_j\\).",
          ar: "ثلاث عمليات مسموحة فقط: التبديل، الضرب في عدد غير معدوم، وإضافة مضاعف سطر لسطر آخر. كل عملية تحفظ مجموعة الحلول كما هي.",
        },
        {
          type: "attention",
          fr: "Dans l'opération 2, le scalaire doit être non nul : multiplier par 0 détruit une équation et change l'ensemble des solutions.",
          ar: "لماذا \\(\\lambda \\neq 0\\)؟ لأن الضرب في الصفر يمحو المعادلة ويُفسد المساواة في الحلول — خطأ شائع يُنقص درجة التمرين.",
        },
      ],
    },

    /* ---------- الشريحة 3 : طريقة المحور ---------- */
    {
      title: "Méthode du pivot de Gauss",
      titleAr: "طريقة المحور (غوس)",
      blocks: [
        {
          type: "methode",
          items: [
            {
              fr: "Étape 1 : choisir un pivot non nul dans la première colonne (échanger des lignes si nécessaire).",
              ar: "الخطوة 1: اختر محوراً غير معدوم في العمود الأول (بدّل الأسطر عند الحاجة).",
            },
            {
              fr: "Étape 2 : éliminer les coefficients sous le pivot : \\(L_i \\leftarrow L_i - \\dfrac{a_{i1}}{p} L_1\\).",
              ar: "الخطوة 2: صفّر ما تحت المحور بعمليات \\(L_i \\leftarrow L_i - \\frac{a_{i1}}{p} L_1\\).",
            },
            {
              fr: "Étape 3 : recommencer sur le sous-système restant jusqu'à obtenir un système <b>échelonné</b> (des zéros en dessous de chaque pivot).",
              ar: "الخطوة 3: أعد العمل على النظام الجزئي حتى تحصل على نظام مدرّج (الصفر تحت كل محور).",
            },
            {
              fr: "Étape 4 : remonter du bas vers le haut (substitution) pour lire les solutions.",
              ar: "الخطوة 4: اعرض من الأسفل إلى الأعلى لتستخرج قيم المجهولات.",
            },
          ],
        },
        {
          type: "exemple",
          fr: "Résolvons : \\(x + y + z = 6\\) (L1), \\(2x - y + z = 3\\) (L2), \\(x + 2y - z = 2\\) (L3). <br>Pivot 1 sur L1 : \\(L_2 \\leftarrow L_2 - 2L_1\\) donne \\(-3y - z = -9\\), et \\(L_3 \\leftarrow L_3 - L_1\\) donne \\(y - 2z = -4\\). <br>Pivot \\(-3\\) : \\(L_3 \\leftarrow L_3 + \\tfrac{1}{3}L_2\\) donne \\(-\\tfrac{5}{3}z = -5\\), donc \\(z = 3\\). <br>Remontée : \\(y - 6 = -4\\) donne \\(y = 2\\), puis \\(x = 6 - 2 - 3 = 1\\). <br><b>Solution unique : \\((1, 2, 3)\\).</b>",
          ar: "تدرّج كامل: صفّرنا تحت المحور الأول، ثم الثاني، ثم عدنا للوراء: z = 3 ثم y = 2 ثم x = 1. تحقق دائماً من الحل النهائي بتعويضه في المعادلة الأصلية.",
        },
      ],
    },

    /* ---------- الشريحة 4 : مناقشة الحلول ---------- */
    {
      title: "Discuter un système : le rang",
      titleAr: "مناقشة النظام: الرتبة",
      blocks: [
        {
          type: "definition",
          fr: "Le <b>rang</b> d'un système est le nombre de pivots obtenus à la fin de l'échelonnement (le nombre de lignes non nulles du système échelonné). On le note r.",
          ar: "رتبة النظام = عدد المحاور (الأسطر غير المنعدمة) في النهاية بعد التدرّج.",
        },
        {
          type: "proposition",
          fr: "Après échelonnement d'un système à n inconnues de rang r : <br>1) si une ligne « \\(0 = b\\) » avec \\(b \\neq 0\\) apparaît : <b>aucune solution</b> ; <br>2) sinon, si \\(r = n\\) : <b>une seule solution</b> ; <br>3) sinon (\\(r < n\\)) : <b>une infinité de solutions</b>, avec \\(n - r\\) paramètres libres.",
          ar: "قاعدة القرار الكاملة: سطر من الشكل 0 = b غير معدوم ⟶ لا حلول. إذا كان المحور يساوي عدد المجهولات ⟶ حل وحيد. وإلا ⟶ ما لا نهاية من الحلول بعدد حرّ من \\(n - r\\) بارامترات.",
        },
        {
          type: "proposition",
          fr: "Le système homogène \\(AX = 0\\) a toujours au moins la solution nulle \\(X = 0\\). Il admet des solutions non triviales si et seulement si son rang est strictement inférieur à n ; dans ce cas, ses solutions forment un sous-espace vectoriel de \\(K^n\\) de dimension \\(n - r\\).",
          ar: "النظام المتجانس يحلّ الصفر دائماً، وتوجد حلول غير منعدمة إذا كان \\(r < n\\). ومجموعة حلوله فضاء اتجاهي جزئي — الجسر الجميل بين الشابتر 3 والشابتر 4.",
        },
        {
          type: "exemple",
          fr: "Un système de 3 équations à 3 inconnues dont l'échelonnement donne \\(r = 2\\) et aucune ligne « \\(0 = b\\) » : une infinité de solutions avec \\(3 - 2 = 1\\) paramètre : \\((x, y, z) = (x_0 + \\lambda a, y_0 + \\lambda b, z_0 + \\lambda c)\\), \\(\\lambda \\in K\\).",
          ar: "عندما \\(r < n\\) نعوّض المجهولات الحرّة ببارامتر λ ونكتب الحل العام صراحة — هذا هو الشكل المطلوب في التمارين.",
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
              fr: "Un seul outil, trois issues : pas de solutions / une solution / une infinité — tout se lit sur le système échelonné.",
              ar: "بعد التدرّج، انظر فقط: هل هناك سطر 0 = b؟ كم محوراً؟ الجواب يُقرأ مباشرة.",
            },
            {
              fr: "Vérifiez toujours votre solution finale par substitution dans une équation d'origine.",
              ar: "التحقق النهائي بالتعويض واجب أخلاقي في كل تمرين — ثوانٍ فقط تضمن العلامة.",
            },
            {
              fr: "« Système homogène » ⟹ toujours solution nulle ; question classique : « quand y a-t-il d'autres solutions ? »",
              ar: "احفظ جملة الامتحان: الحلول غير المنعدمة للمتجانس توجد إذا كان الرتبة أصغر من عدد المجهولات.",
            },
          ],
        },
        {
          type: "attention",
          fr: "Section suivante : Matrices — l'écriture compacte \\(AX = B\\) expliquée en détail.",
          ar: "الفقرة الموالية: المصفوفات — آخر فقرة من الشابتر 4.",
        },
      ],
    },
  ],
};
