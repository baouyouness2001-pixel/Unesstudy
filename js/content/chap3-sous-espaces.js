/* ==========================================================================
   content/chap3-sous-espaces.js — Chapitre 3 : Espaces vectoriels
   Section : Sous-espaces vectoriels / الفضاءات الاتجاهية الجزئية
   --------------------------------------------------------------------------
   المحتوى النظري منقول حرفياً من ملف الدرس:
   MSD-14 GP-14 GI-14 GC-14 chap3 (FST Errachidia)
   الشرح بالعربية المبسطة منفصل عن النص الفرنسي (بدون خلط في نفس الجملة).
   الشابتر يبقى مقفولاً برمز (config.js) — slides.js يحجب المحتوى كلياً
   حتى إدخال الرمز الصحيح، من الرابط المباشر أيضاً.
   ========================================================================== */

window.SECTION_CONTENT = {
  chap: "chap3",
  sec:  "sous-espaces",

  slides: [

    /* ---------- الشريحة 1 : التعريف والتمييز ---------- */
    {
      title: "Sous-espace vectoriel : définition",
      titleAr: "الفضاء الاتجاهي الجزئي: التعريف",
      blocks: [
        {
          type: "definition",
          fr: "Une partie F d'un K-espace vectoriel E est un <b>sous-espace vectoriel</b> (sev) de E si F est elle-même un K-espace vectoriel pour les mêmes lois que E. En pratique, on utilise la caractérisation suivante : <br>F est un sev de E si et seulement si : <br>1) \\(F \\neq \\varnothing\\) (souvent : \\(0_E \\in F\\)) ; <br>2) pour tous \\(u, v \\in F\\) et tous \\(\\lambda, \\mu \\in K\\) : \\(\\lambda u + \\mu v \\in F\\) (stabilité par combinaison linéaire).",
          ar: "الفضاء الجزئي = قطعة من الفضاء الكبير تحترم نفس القواعد: لا تكون فارغة، وأي تركيبة خطية من عناصرها تبقى داخلها. بهذا الشرطين نتجنب إعادة التحقق من كل البديهيات الثمانية.",
        },
        {
          type: "proposition",
          fr: "Tout sous-espace vectoriel de E contient \\(0_E\\). Conséquence immédiate : si \\(0_E \\notin F\\), alors F n'est pas un sev.",
          ar: "أسرع اختبار هدم: إذا كان المتجه الصفري خارج F فالمسألة منتهية — F ليس فضاء اتجاهياً جزئياً.",
        },
      ],
    },

    /* ---------- الشريحة 2 : الطريقة العملية ---------- */
    {
      title: "Méthode : montrer qu'une partie est un sev",
      titleAr: "طريقة إثبات أن جزء ما فضاء اتجاهياً جزئياً",
      blocks: [
        {
          type: "methode",
          items: [
            {
              fr: "Étape 1 : vérifier que \\(0_E \\in F\\) (cela prouve \\(F \\neq \\varnothing\\)).",
              ar: "الخطوة 1: تحقق أن المتجه الصفري داخل F.",
            },
            {
              fr: "Étape 2 : prendre \\(u \\in F\\), \\(v \\in F\\) et \\(\\lambda, \\mu \\in K\\) quelconques (génériques, sans valeurs numériques).",
              ar: "الخطوة 2: خذ عنصرين عامّين من F ومعاملين عامّين — بدون أرقام.",
            },
            {
              fr: "Étape 3 : calculer \\(\\lambda u + \\mu v\\) et montrer par le calcul qu'il appartient à F (il vérifie la propriété définissant F).",
              ar: "الخطوة 3: احسب التركيبة الخطية وأظهر أنها تحقق نفس الشرط الذي يعرّف F.",
            },
          ],
        },
        {
          type: "exemple",
          fr: "\\(F = \\{P \\in K[X] : P(0) = 0\\}\\) est un sev de \\(K[X]\\) : le polynôme nul vérifie \\(P(0) = 0\\) ; et si \\(P(0) = Q(0) = 0\\), alors \\((\\lambda P + \\mu Q)(0) = \\lambda P(0) + \\mu Q(0) = 0\\).",
          ar: "متعددات الحدود التي تُصفّر في 0 تشكّل فضاء جزئياً: الشرط محفوظ تحت التركيبات الخطية.",
        },
        {
          type: "exemple",
          fr: "L'ensemble des suites arithmétiques de raison donnée r (c'est-à-dire \\(u_{n+1} = u_n + r\\)) est un sev de l'espace des suites : la somme de deux suites arithmétiques de raison r est arithmétique de raison 2r... plus généralement, \\(\\lambda u + \\mu v\\) est arithmétique de raison \\((\\lambda + \\mu)r\\).",
          ar: "المتتاليات الحسابية بنفس الرابط تُجمع وتُضرب بالسكالير وتبقى حسابية — مثال جميل على الاستقرار.",
        },
      ],
    },

    /* ---------- الشريحة 3 : أمثلة مضادة ---------- */
    {
      title: "Contre-exemples classiques",
      titleAr: "أمثلة مضادة كلاسيكية",
      blocks: [
        {
          type: "erreur",
          items: [
            {
              fr: "\\(F = \\{P \\in K[X] : P(0) = 1\\}\\) : le polynôme nul n'y est pas (\\(0 \\notin F\\)), donc F n'est pas un sev.",
              ar: "شرط \\(P(0)=1\\) لا يشمل المتعدد الصفري — هدم فوري بالخطوة 1.",
            },
            {
              fr: "Les polynômes de degré exactement 2 : \\(X^2\\) et \\(-X^2 + 1\\) y sont, mais leur somme \\(1\\) est de degré 0.",
              ar: "«الدرجة تساوي 2 بالضبط» لا يحفظ الجمع.",
            },
            {
              fr: "Dans \\(\\mathbb{R}^2\\), \\(F = \\{(x, y) : x \\geq 0\\}\\) n'est pas un sev : \\(u = (1, 0) \\in F\\) mais \\(-u = (-1, 0) \\notin F\\).",
              ar: "نصف المستوى غير مستقر بضرب السكالير السالب.",
            },
            {
              fr: "Une droite qui ne passe pas par l'origine n'est jamais un sev (elle ne contient pas \\(0_E\\)).",
              ar: "كل مستقيم لا يمر من المبدأ مرفوض مباشرة.",
            },
          ],
        },
        {
          type: "astuce",
          fr: "Dans \\(\\mathbb{R}^2\\) ou \\(\\mathbb{R}^3\\) : les sev sont exactement \\(\\{0\\}\\), les droites passant par l'origine, et les plans passant par l'origine (plus l'espace entier).",
          ar: "قائمة جاهزة للامتحان: في \\(\\mathbb{R}^3\\) الفضاءات الجزئية هي: الصفر، المستقيمات والمستويات المارّة من المبدأ، والفضاء كله.",
        },
      ],
    },

    /* ---------- الشريحة 4 : المجموع والتقاطع ---------- */
    {
      title: "Somme et intersection de sous-espaces",
      titleAr: "مجموع وتقاطع الفضاءات الجزئية",
      blocks: [
        {
          type: "proposition",
          fr: "Si F et G sont des sev de E, alors \\(F \\cap G\\) est un sev de E. <br>La <b>somme</b> \\(F + G = \\{u + v : u \\in F,\\ v \\in G\\}\\) est aussi un sev de E : c'est le plus petit sev contenant F et G, et \\(F + G = \\text{vect}(F \\cup G)\\).",
          ar: "التقاطع والمجموع يبقيانك داخل عالم الفضاءات الجزئية. المجموع F+G هو أصغر فضاء جزئي يحتوي الاثنين معاً.",
        },
        {
          type: "preuve",
          fr: "Pour \\(F \\cap G\\) : \\(0 \\in F \\cap G\\) ; si \\(u, v \\in F \\cap G\\) et \\(\\lambda, \\mu \\in K\\), alors \\(\\lambda u + \\mu v \\in F\\) (F sev) et \\(\\lambda u + \\mu v \\in G\\) (G sev), donc \\(\\lambda u + \\mu v \\in F \\cap G\\).",
          ar: "البرهان سطرين: الاستقرار يتحقق في F وفي G في نفس الوقت، إذن في التقاطع.",
        },
        {
          type: "attention",
          fr: "La réunion \\(F \\cup G\\) n'est <b>pas</b> un sev en général ! Dans \\(\\mathbb{R}^2\\) avec F = axe des x et G = axe des y : \\(\\(1,0) \\in F\\), \\(\\(0,1) \\in G\\), mais \\(\\(1,0) + (0,1) = (1,1) \\notin F \\cup G\\).",
          ar: "انتبه جيداً: الاتحاد ليس فضاء جزئياً (إلا إذا كان أحدهما داخل الآخر). هذا سؤال QCM متكرر جداً.",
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
              fr: "Le reflexe : « sev ? » ⟹ « 0 dedans ? stable ? » — deux cases à cocher, rien de plus.",
              ar: "روتين ثابت: الصفر داخل؟ الاستقرار محفوظ؟ انتهى التحقق.",
            },
            {
              fr: "Pour démontrer que F n'est pas un sev, un seul contre-exemple suffit (souvent \\(0 \\notin F\\) ou une somme qui sort de F).",
              ar: "للهدم: مثال مضاد واحد يكفي — لا تبحث عن برهان طويل.",
            },
            {
              fr: "\\(F + G\\) oui, \\(F \\cup G\\) non : mémorisez ce contraste.",
              ar: "المجموع نعم، الاتحاد لا — قاعدة ذهبية.",
            },
          ],
        },
        {
          type: "attention",
          fr: "Section suivante : Familles libres et génératrices.",
          ar: "الفقرة الموالية: العائلات الحرة والمولّدة.",
        },
      ],
    },
  ],
};
