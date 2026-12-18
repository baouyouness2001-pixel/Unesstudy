/* ==========================================================================
   content/chap1-exercices.js — تمارين الشابتر 1 المصححة (الخطوة 3)
   Chapitre 1 — Recueil des 40 exercices corrigés
   --------------------------------------------------------------------------
   المصدر: Algebre_1_Chapitre_1_40_Exercices_Corriges.pdf
   (Recueil complet des 40 exercices corrigés avec explication détaillée —
   , 1ère Année MIP/MIPC).
   الإليزانات الفرنسية منقولة حرفياً من الملف الأصلي، والشرح بالدارجة
   أسفل كل خطوة منقول من نفس الملف.
   التنظيم: 4 أجزاء تتبع خطة الدرس (المنطق 1-10، المجموعات 11-20،
   التطبيقات 21-30، العلاقات الثنائية 31-40).
   ========================================================================== */

window.SECTION_CONTENT = {
  chap: "chap1",
  sec:  "exercices",

  slides: [

    /* ---------- الشريحة 1 : تقديم المجموعة ---------- */
    {
      title: "Recueil complet — 40 exercices corrigés",
      titleAr: "المجموعة الكاملة: 40 تمريناً مصححاً",
      blocks: [
        {
          type: "methode",
          fr: "Ce recueil réunit les 40 exercices corrigés du Chapitre 1, organisés en 4 parties qui suivent le plan du cours : logique (1–10), ensembles (11–20), applications (21–30), relations binaires (31–40). Chaque correction est rédigée pas à pas en français, avec l'explication en darija sous chaque étape.",
          ar: "هذه المجموعة تجمع تمارين الشابتر 1 الأربعين مصححة، مقسمة على 4 أجزاء تتبع ترتيب الدرس: المنطق (1–10)، المجموعات (11–20)، التطبيقات (21–30)، العلاقات الثنائية (31–40). كل تصحيح مكتوب خطوة بخطوة بالفرنسية، وتحته الشرح بالدارجة. ابدأ بالجزء الموافق للدرس الذي قرأته، وتقدم بالترتيب.",
        },
        {
          type: "astuce",
          fr: "Méthode de travail : cherchez chaque exercice sur papier avant de consulter la correction, puis comparez votre rédaction avec celle du corrigé.",
          ar: "طريقة العمل: حاول كل تمرين على الورق قبل فتح التصحيح، ثم قارن تحريرك مع التصحيح — هذا أفضل طريق لترقى في كتابة البراهين.",
        },
      ],
    },

    /* ---------- الشريحة 2 : فاصل الجزء 1 ---------- */
    {
      title: "Partie 1 : Logique et Modes de Raisonnement",
      titleAr: "الجزء الأول: المنطق وأنماط الاستدلال",
      blocks: [
        {
          type: "methode",
          fr: "Exercices 1 à 10 — corrigés pas à pas (Français / الدارجة المغربية). Ils correspondent à la section du cours « Raisonnement ».",
          ar: "التمارين 1 إلى 10 حول المنطق وأساليب الاستدلال: المباشر، التكافؤ، الترجع، الخلط، التضاد، تفصيل الحالات، والمكمّلات. حاول كل تمرين قبل قراءة التصحيح.",
        },
      ],
    },

    /* ---------- الشريحة 3 : Exercice 1 ---------- */
    {
      title: "Exercice 1 — Raisonnement direct et Équivalence",
      titleAr: "التمرين 1: الاستدلال المباشر والتكافؤ",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soient \\(x, y \\in \\mathbb{R}^+\\). Montrer que : \\(x + y = 0 \\iff x = 0\\ \\text{et}\\ y = 0\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Sens direct (\\(\\implies\\)) : Supposons que \\(x + y = 0\\) avec \\(x \\geq 0\\) et \\(y \\geq 0\\).",
              ar: "الملاحظ المباشر: نفترض أن مجموع عددين موجبين هو الصفر مع \\(x \\geq 0\\) و \\(y \\geq 0\\)." },
            { fr: "Comme \\(y \\geq 0\\), on a : \\(x = -y \\leq 0\\).",
              ar: "بما أن \\(y \\geq 0\\)، فإن \\(x = -y \\leq 0\\)." },
            { fr: "Comme \\(x \\geq 0\\) et \\(x \\leq 0\\), on en déduit que : \\(x = 0\\).",
              ar: "بما أن \\(x \\geq 0\\) و \\(x \\leq 0\\) في نفس الوقت، نستنتج بالضرورة أن \\(x = 0\\)." },
            { fr: "En remplaçant \\(x = 0\\) dans \\(x + y = 0\\), on obtient : \\(y = 0\\).",
              ar: "نعوض قيمة \\(x = 0\\) في المعادلة الأصلية فنحصل على \\(y = 0\\)." },
            { fr: "Sens réciproque (\\(\\impliedby\\)) : Si \\(x = 0\\) et \\(y = 0\\), alors \\(x + y = 0 + 0 = 0\\).",
              ar: "الملاحظ العكسي: إذا كان \\(x = 0\\) و \\(y = 0\\)، فإن المجموع يساوي الصفر مباشرة." },
            { fr: "Conclusion : \\(x + y = 0 \\iff x = 0\\ \\text{et}\\ y = 0\\).",
              ar: "خلاصة: التكافؤ صحيح في الاتجاهين." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 4 : Exercice 2 ---------- */
    {
      title: "Exercice 2 — Raisonnement par récurrence",
      titleAr: "التمرين 2: الاستدلال بالترجع",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Montrer par récurrence que pour tout \\(n \\in \\mathbb{N}\\) : \\(2^n > n\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Pour \\(n \\in \\mathbb{N}\\), notons \\(P(n)\\) la propriété : \\(2^n > n\\).",
              ar: "لكل \\(n \\in \\mathbb{N}\\) نرمز بـ \\(P(n)\\) الخاصية المراد إثباتها." },
            { fr: "Initialisation : Pour \\(n = 0\\), \\(2^0 = 1 > 0\\), donc \\(P(0)\\) est vraie.",
              ar: "مرحلة التحقق: من أجل \\(n = 0\\) نجد \\(2^0 = 1 > 0\\)، إذن الخاصية صحيحة بالنسبة للحد الأول." },
            { fr: "Hérédité : Soit \\(n \\in \\mathbb{N}\\). Supposons \\(P(n)\\) vraie, c'est-à-dire \\(2^n > n\\).",
              ar: "مرحلة التوريث: نفترض أن الخاصية صحيحة بالنسبة لـ \\(n\\) (أي \\(2^n > n\\))." },
            { fr: "Montrons que \\(P(n+1)\\) est vraie, c'est-à-dire \\(2^{n+1} > n+1\\).",
              ar: "نريد إثبات أن الخاصية صحيحة لـ \\(n+1\\) (أي \\(2^{n+1} > n+1\\))." },
            { fr: "On a : \\(2^{n+1} = 2 \\times 2^n > 2n\\) par l'hypothèse de récurrence.",
              ar: "نعلم أن \\(2^{n+1} = 2 \\times 2^n\\) وحسب فرضية التراجع هي أكبر قطعاً من \\(2n\\)." },
            { fr: "Or pour tout \\(n \\geq 1\\), \\(2n = n + n \\geq n + 1\\). Et pour \\(n = 0\\), \\(2^1 = 2 > 1\\).",
              ar: "ولكل \\(n \\geq 1\\)، لدينا \\(2n = n + n \\geq n + 1\\). ومن أجل \\(n = 0\\) نجد \\(2 > 1\\) صحيحة أيضاً." },
            { fr: "Conclusion : Par récurrence, \\(\\forall n \\in \\mathbb{N}\\), \\(2^n > n\\).",
              ar: "خلاصة: حسب البرهان بالتراجع، المتباينة صحيحة لكل \\(n \\in \\mathbb{N}\\)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 5 : Exercice 3 ---------- */
    {
      title: "Exercice 3 — Raisonnement par l'absurde (Logarithme)",
      titleAr: "التمرين 3: الاستدلال بالخلط (اللوغاريتم)",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Montrer par l'absurde que \\(\\log_2(3) \\notin \\mathbb{Q}\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Supposons par l'absurde que \\(\\log_2(3) \\in \\mathbb{Q}\\).",
              ar: "نفترض بالخلط أن \\(\\log_2(3)\\) عدد جذري ينتمي لـ \\(\\mathbb{Q}\\)." },
            { fr: "Il existe \\(p, q \\in \\mathbb{N}^*\\) tels que \\(\\log_2(3) = p / q\\).",
              ar: "يوجد عددان صحيحان موجبان قطعاً \\(p\\) و \\(q\\) بحيث \\(\\log_2(3) = p/q\\)." },
            { fr: "Par définition du logarithme en base 2 : \\(2^{p/q} = 3 \\implies 2^p = 3^q\\).",
              ar: "حسب تعريف اللوغاريتم في الأساس 2 نجد \\(2^{p/q} = 3\\). برفع الطرفين للأس \\(q\\) نحصل على \\(2^p = 3^q\\)." },
            { fr: "Ceci est une contradiction car \\(2^p\\) est pair et \\(3^q\\) est impair.",
              ar: "وهذا تناقض مستحيل في الرياضيات لأن \\(2^p\\) عدد زوجي بينما \\(3^q\\) عدد فردي." },
            { fr: "Conclusion : \\(\\log_2(3) \\notin \\mathbb{Q}\\).",
              ar: "خلاصة: \\(\\log_2(3)\\) عدد غير جذري." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 6 : Exercice 4 ---------- */
    {
      title: "Exercice 4 — Raisonnement par contraposée",
      titleAr: "التمرين 4: الاستدلال بالتضاد",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soient \\(x, y \\in \\mathbb{R}\\). Montrer par contraposée : \\(x \\neq y \\implies (x+1)(y-1) \\neq (x-1)(y+1)\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Montrons la contraposée : \\((x+1)(y-1) = (x-1)(y+1) \\implies x = y\\).",
              ar: "حسب العكس النقيض، نثبت أنه إذا تساوى التكافؤان فإن \\(x = y\\)." },
            { fr: "Développement du membre de gauche : \\((x+1)(y-1) = xy - x + y - 1\\).",
              ar: "ننشر الطرف الأيسر نحصل على: \\(xy - x + y - 1\\)." },
            { fr: "Développement du membre de droite : \\((x-1)(y+1) = xy + x - y - 1\\).",
              ar: "ننشر الطرف الأيمن نحصل على: \\(xy + x - y - 1\\)." },
            { fr: "En égalisant et simplifiant par \\(xy\\) et \\(-1\\) : \\(-x + y = x - y \\implies 2y = 2x \\implies x = y\\).",
              ar: "بمساواة الطرفين والاختزال نجد \\(2y = 2x\\) أي أن \\(x = y\\)." },
            { fr: "Conclusion : Par contraposée, si \\(x \\neq y\\) alors \\((x+1)(y-1) \\neq (x-1)(y+1)\\).",
              ar: "خلاصة: العكس النقيض مثبت وبالتالي الاستلزام الأصلي صحيح." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 7 : Exercice 5 ---------- */
    {
      title: "Exercice 5 — Raisonnement par disjonction des cas",
      titleAr: "التمرين 5: الاستدلال بتفصيل الحالات",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Montrer que pour tout \\(n \\in \\mathbb{N}\\), le produit \\(n(n+1)(n+2)\\) est un multiple de 3.",
        },
        {
          type: "solution",
          items: [
            { fr: "Par la division euclidienne par 3, \\(n \\in \\{3k,\\ 3k+1,\\ 3k+2\\}\\).",
              ar: "حسب القسمة الإقليدية على 3، فإن أي عدد طبيعي \\(n\\) يكتب على إحدى الحالات الثلاث: \\(3k\\) أو \\(3k+1\\) أو \\(3k+2\\)." },
            { fr: "Cas 1 : Si \\(n = 3k\\), alors \\(n(n+1)(n+2) = 3k(3k+1)(3k+2)\\), multiple de 3.",
              ar: "الحالة 1: إذا كان \\(n = 3k\\)، الجداء يحتوي على العامل 3، إذن فهو مضاعف لـ 3." },
            { fr: "Cas 2 : Si \\(n = 3k+1\\), alors \\(n+2 = 3k+3 = 3(k+1)\\), multiple de 3.",
              ar: "الحالة 2: إذا كان \\(n = 3k+1\\)، فإن العامل الثالث يصبح \\(3(k+1)\\) وهو مضاعف لـ 3." },
            { fr: "Cas 3 : Si \\(n = 3k+2\\), alors \\(n+1 = 3k+3 = 3(k+1)\\), multiple de 3.",
              ar: "الحالة 3: إذا كان \\(n = 3k+2\\)، فإن العامل الثاني يصبح \\(3(k+1)\\) وهو مضاعف لـ 3." },
            { fr: "Conclusion : Pour tout \\(n \\in \\mathbb{N}\\), \\(n(n+1)(n+2)\\) est divisible par 3.",
              ar: "خلاصة: الجداء مضاعف للعدد 3 في جميع الحالات." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 8 : Exercice 6 ---------- */
    {
      title: "Exercice 6 — Quantificateurs et Négation",
      titleAr: "التمرين 6: المكمّلات والنفي",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(f : \\mathbb{R} \\to \\mathbb{R}\\). Écrire la proposition « \\(f\\) est majorée sur \\(\\mathbb{R}\\) » puis sa négation.",
        },
        {
          type: "solution",
          items: [
            { fr: "La proposition « \\(f\\) est majorée sur \\(\\mathbb{R}\\) » s'écrit : \\(\\exists M \\in \\mathbb{R},\\ \\forall x \\in \\mathbb{R},\\ f(x) \\leq M\\).",
              ar: "العبارة «الدالة مكبورة على \\(\\mathbb{R}\\)» تكتب باستخدام المكمّلات هكذا." },
            { fr: "La négation est : \\(\\forall M \\in \\mathbb{R},\\ \\exists x \\in \\mathbb{R},\\ f(x) > M\\).",
              ar: "نفي العبارة هو: لكل عدد \\(M\\) يوجد عنصر \\(x\\) بحيث الصورة \\(f(x)\\) أكبر قطعاً من \\(M\\)." },
            { fr: "Conclusion : Cette négation signifie que « \\(f\\) n'est pas majorée sur \\(\\mathbb{R}\\) ».",
              ar: "خلاصة: هذا النفي يعبر منطقياً عن أن الدالة غير مكبورة على \\(\\mathbb{R}\\)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 9 : Exercice 7 ---------- */
    {
      title: "Exercice 7 — Raisonnement par récurrence forte",
      titleAr: "التمرين 7: الترجع الشديد",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(u_0 = 1\\), \\(u_1 = 3\\) et \\(u_{n+2} = 3u_{n+1} - 2u_n\\). Montrer que \\(u_n = 2^{n+1} - 1\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Initialisation : Pour \\(n = 0\\), \\(2^1 - 1 = 1 = u_0\\). Pour \\(n = 1\\), \\(2^2 - 1 = 3 = u_1\\).",
              ar: "مرحلة التحقق: بالنسبة لـ \\(n=0\\) و \\(n=1\\) المتساوية صحيحة." },
            { fr: "Hérédité : Supposons la formule vraie pour \\(n\\) et \\(n+1\\).",
              ar: "مرحلة التوريث: نفترض أن الصيغة صحيحة بالنسبة لـ \\(n\\) و \\(n+1\\)." },
            { fr: "Montrons \\(u_{n+2} = 2^{n+3} - 1\\) : \\(u_{n+2} = 3(2^{n+2} - 1) - 2(2^{n+1} - 1) = 3 \\times 2^{n+2} - 3 - 2^{n+2} + 2 = 2 \\times 2^{n+2} - 1 = 2^{n+3} - 1\\).",
              ar: "نعوض الصيغة الفرضية ونبسط ونعمل بـ \\(2^{n+2}\\) فنحصل على النتيجة المطلوبة تماماً." },
            { fr: "Conclusion : Par récurrence forte, \\(\\forall n \\in \\mathbb{N}\\), \\(u_n = 2^{n+1} - 1\\).",
              ar: "خلاصة: بالترجع الشديد، الصيغة صحيحة لكل \\(n \\in \\mathbb{N}\\)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 10 : Exercice 8 ---------- */
    {
      title: "Exercice 8 — Raisonnement par l'absurde (Inégalités)",
      titleAr: "التمرين 8: الخلط (المتباينات)",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soient \\(a, b \\in \\mathbb{R}\\). Montrer par l'absurde que : \\((\\forall \\varepsilon > 0,\\ a < b + \\varepsilon) \\implies a \\leq b\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Supposons par l'absurde que \\(a > b\\), ce qui implique \\(a - b > 0\\).",
              ar: "نفترض بالخلط عكس النتيجة، أي أن \\(a > b\\)، مما يعني أن الفرق \\(a - b > 0\\)." },
            { fr: "Posons \\(\\varepsilon_0 = a - b > 0\\). Par hypothèse pour \\(\\varepsilon = \\varepsilon_0\\) : \\(a < b + (a - b) \\implies a < a\\).",
              ar: "نختار \\(\\varepsilon_0 = a - b\\) ونطبق القاعدة فنحصل على المتباينة القطعية \\(a < a\\)." },
            { fr: "Ceci est une contradiction absurde car un nombre ne peut être strictement inférieur à lui-même.",
              ar: "وهذا تناقض مستحيل لأن أي عدد لا يمكن أن يكون أصغر قطعاً من نفسه." },
            { fr: "Conclusion : L'hypothèse \\(a > b\\) est fausse, donc \\(a \\leq b\\).",
              ar: "خلاصة: الفرضية خاطئة و \\(a \\leq b\\) صحيحة." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 11 : Exercice 9 ---------- */
    {
      title: "Exercice 9 — Raisonnement par Analyse-Synthèse",
      titleAr: "التمرين 9: التحليل والتركيب",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Trouver toutes les fonctions \\(f : \\mathbb{R}^* \\to \\mathbb{R}\\) telles que \\(f(x) + 2f(1/x) = x\\) (1).",
        },
        {
          type: "solution",
          items: [
            { fr: "Analyse : En remplaçant \\(x\\) par \\(1/x\\) dans (1) : \\(f(1/x) + 2f(x) = 1/x\\) (2).",
              ar: "مرحلة التحليل: بتعويض \\(x\\) بـ \\(1/x\\) في المعادلة (1) نحصل على المعادلة (2)." },
            { fr: "En multipliant (2) par 2 puis en faisant (3) - (1) : \\(3f(x) = 2/x - x \\implies f(x) = (2 - x^2)/(3x)\\).",
              ar: "نضرب المعادلة (2) في 2 ثم نطرح المعادلة (1) فنجد صيغة \\(f(x)\\)." },
            { fr: "Synthèse : Posons \\(f(x) = (2 - x^2)/(3x)\\). On vérifie \\(f(x) + 2f(1/x) = (2-x^2)/(3x) + (4x^2-2)/(3x) = x\\).",
              ar: "مرحلة التركيب، نتحقق بالتعويض الفعلي فنجد أن النتيجة تساوي \\(x\\) بالفعل." },
            { fr: "Conclusion : L'unique fonction solution est \\(f(x) = (2 - x^2) / (3x)\\).",
              ar: "خلاصة: الدالة الوحيدة التي تحقق المعادلة هي \\(f(x) = (2 - x^2) / (3x)\\)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 12 : Exercice 10 ---------- */
    {
      title: "Exercice 10 — Inégalité de Bernoulli par récurrence",
      titleAr: "التمرين 10: متباينة برنولي بالترجع",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(x > -1\\). Montrer par récurrence que pour tout \\(n \\in \\mathbb{N}\\) : \\((1+x)^n \\geq 1 + nx\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Initialisation : Pour \\(n = 0\\), \\((1+x)^0 = 1\\) et \\(1 + 0 = 1\\). Donc la propriété est vraie.",
              ar: "مرحلة التحقق: من أجل \\(n = 0\\) نجد \\(1 \\geq 1\\)، إذن الخاصية صحيحة." },
            { fr: "Hérédité : Supposons \\((1+x)^n \\geq 1 + nx\\). Comme \\(1+x > 0\\) : \\((1+x)^{n+1} \\geq (1+nx)(1+x) = 1 + (n+1)x + nx^2\\).",
              ar: "مرحلة التوريث: نضرب الفرضية في \\((1+x)\\) وننشر الطرف الأيمن." },
            { fr: "Comme \\(nx^2 \\geq 0\\), on a \\(1 + (n+1)x + nx^2 \\geq 1 + (n+1)x\\).",
              ar: "بما أن \\(nx^2 \\geq 0\\)، فإن التعبير أكبر من أو يساوي \\(1 + (n+1)x\\)." },
            { fr: "Conclusion : Par récurrence, \\(\\forall n \\in \\mathbb{N}\\), \\((1+x)^n \\geq 1 + nx\\).",
              ar: "خلاصة: متباينة برنولي صحيحة لكل \\(n \\in \\mathbb{N}\\)." },
          ],
        },
      ],
    },
  ],
};
