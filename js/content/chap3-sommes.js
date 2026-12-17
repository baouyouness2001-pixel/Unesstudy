/* ==========================================================================
   content/chap3-sommes.js — Chapitre 3 : Espaces vectoriels
   Section : Sommes directes et supplémentaires / المجاميع المباشرة والمكملات
   ========================================================================== */

window.SECTION_CONTENT = {
  chap: "chap3",
  sec:  "sommes",

  slides: [

    /* ---------- الشريحة 1 : مجموع فضاءين جزئيين ---------- */
    {
      title: "Somme de deux sous-espaces",
      titleAr: "مجموع فضاءين جزئيين",
      blocks: [
        {
          type: "definition",
          fr: "Si F et G sont deux sev de E, leur <b>somme</b> est \\(F + G = \\{u + v : u \\in F,\\ v \\in G\\}\\). C'est un sev de E, et c'est le plus petit sev contenant \\(F \\cup G\\) : \\(F + G = \\text{vect}(F \\cup G)\\).",
          ar: "مجموع الفضاءين = كل ما يمكن الحصول عليه بجمع عنصر من F مع عنصر من G. وهو أصغر فضاء جزئي يحتوي الاتحاد.",
        },
        {
          type: "exemple",
          fr: "Dans \\(\\mathbb{R}^3\\) : si F est le plan \\(\\{(x, y, 0)\\}\\) et G la droite \\(\\{(0, 0, z)\\}\\), alors \\(F + G = \\mathbb{R}^3\\) car \\((x, y, z) = (x, y, 0) + (0, 0, z)\\).",
          ar: "المستوى الأفقي + المستقيم العمودي = كل \\(\\mathbb{R}^3\\). كل متجه يتفكك إلى جزء أفقي وجزء عمودي.",
        },
        {
          type: "proposition",
          fr: "Si F et G sont des sev de dimensions finies, alors \\(\\dim(F + G) = \\dim F + \\dim G - \\dim(F \\cap G)\\) (formule de Grassmann).",
          ar: "صيغة غراسمان: عدّ الأبعاد يُخصم منها التقاطع. ستكون أداة الحساب المركزية في تمارين التبرير.",
        },
      ],
    },

    /* ---------- الشريحة 2 : المجموع المباشر ---------- */
    {
      title: "Somme directe",
      titleAr: "المجموع المباشر",
      blocks: [
        {
          type: "definition",
          fr: "On dit que la somme de F et G est <b>directe</b>, et on note \\(E = F \\oplus G\\), si tout vecteur w de E s'écrit d'une <b>seule</b> manière \\(w = u + v\\) avec \\(u \\in F\\) et \\(v \\in G\\).",
          ar: "المجموع المباشر يعني أن التفكيك \\(w = u + v\\) وحداني: لا توجد طريقتان مختلفتان لكتابة نفس المتجه.",
        },
        {
          type: "theoreme",
          fr: "La somme F + G est directe si et seulement si \\(F \\cap G = \\{0\\}\\). En particulier : \\(E = F \\oplus G\\) si et seulement si \\(E = F + G\\) et \\(F \\cap G = \\{0\\}\\).",
          ar: "المعيار العملي للتحقق من المباشرة: التقاطع ينحصر في الصفر. شرطان فقط: المجموع يملأ E والتقاطع صفري.",
        },
        {
          type: "preuve",
          fr: "Supposons \\(F \\cap G = \\{0\\}\\). Si \\(w = u_1 + v_1 = u_2 + v_2\\) avec \\(u_1, u_2 \\in F\\) et \\(v_1, v_2 \\in G\\), alors \\(u_1 - u_2 = v_2 - v_1\\) appartient à la fois à F et à G, donc à \\(F \\cap G = \\{0\\}\\) : ainsi \\(u_1 = u_2\\) et \\(v_1 = v_2\\). Réciproquement, si \\(w = u + v\\) avec \\(w \\in F \\cap G\\), alors \\(0 = w + (-w)\\) donne deux décompositions de 0 ; l'unicité impose \\(w = 0\\).",
          ar: "البرهان في الاتجاهين: تقاطع صفري ⟶ وحدانية التفكيك (بالفرق بين التفكيكين)، ووحدانية التفكيك ⟶ تقاطع صفري (طبّقها على عنصر من التقاطع).",
        },
      ],
    },

    /* ---------- الشريحة 3 : أمثلة ---------- */
    {
      title: "Exemples de sommes directes",
      titleAr: "أمثلة على المجموع المباشر",
      blocks: [
        {
          type: "exemple",
          items: [
            {
              fr: "Dans \\(\\mathbb{R}^2\\) : \\(F = \\text{vect}((1,0))\\) et \\(G = \\text{vect}((0,1))\\) : \\(F \\cap G = \\{0\\}\\) et \\(F + G = \\mathbb{R}^2\\), donc \\(\\mathbb{R}^2 = F \\oplus G\\).",
              ar: "المحوران الأفقي والعمودي مكملان: كل متجه يتفكك بشكل وحيد إلى مركّبتين.",
            },
            {
              fr: "Dans \\(\\mathbb{R}^2\\) : \\(F = \\text{vect}((1,0))\\) et \\(G = \\text{vect}((1,1))\\) : deux droites distinctes passant par l'origine ⟹ \\(\\mathbb{R}^2 = F \\oplus G\\).",
              ar: "ليست هناك حاجة لأن يكون المحوران متعامدين: أي مستقيمين مختلفين يمران من المبدأ يكفيان.",
            },
            {
              fr: "Dans \\(\\mathbb{R}[X]\\) : l'ensemble P des polynômes pairs et l'ensemble I des polynômes impairs vérifient \\(\\mathbb{R}[X] = P \\oplus I\\) : \\(f(X) = \\underbrace{\\tfrac{f(X) + f(-X)}{2}}_{\\text{pair}} + \\underbrace{\\tfrac{f(X) - f(-X)}{2}}_{\\text{impair}}\\), et un polynôme à la fois pair et impair est nul.",
              ar: "مثال جميل بالمتعددات: كل متعدد يتفكك إلى جزء زوجي وجزء فردي بشكل وحيد. تحقق بنفسك من أن \\(X^2 + X^3\\) يتفكك إلى \\(X^2\\) و \\(X^3\\).",
            },
          ],
        },
        {
          type: "erreur",
          fr: "Contre-exemple : dans \\(\\mathbb{R}^3\\), si F = G = un même plan, alors \\(F + G = F \\neq \\mathbb{R}^3\\) et surtout \\(F \\cap G = F \\neq \\{0\\}\\) : la somme n'est pas directe.",
          ar: "الأشهر في الهدم: فضاءان جزئيان متطابقان أو عنصر مشترك غير صفري ⟶ المجموع ليس مباشراً.",
        },
      ],
    },

    /* ---------- الشريحة 4 : المكملات والبعد ---------- */
    {
      title: "Sous-espaces supplémentaires",
      titleAr: "الفضاءات الجزئية المكملة",
      blocks: [
        {
          type: "definition",
          fr: "F et G sont dits <b>supplémentaires</b> dans E lorsque \\(E = F \\oplus G\\). Chacun est alors un « complément » de l'autre dans E.",
          ar: "فضاءان جزئيان مكملان: مجموعهما المباشر يساوي الفضاء كله — كل واحد يكمّل الآخر.",
        },
        {
          type: "proposition",
          fr: "Si \\(E = F \\oplus G\\) avec F et G de dimensions finies, alors \\(\\dim E = \\dim F + \\dim G\\). Attention : un sev F peut avoir plusieurs compléments différents dans E (la décomposition n'est pas unique côté « partenaires », elle est unique côté « coefficients »).",
          ar: "بعد المجموع المباشر = مجموع البعدين. وملاحظة مفيدة: المكمل ليس وحيداً — المستقيم \\(\\text{vect}((1,0))\\) في \\(\\mathbb{R}^2\\) له مكملات عديدة (كل مستقيم آخر غيره).",
        },
        {
          type: "methode",
          fr: "Pour montrer \\(E = F \\oplus G\\) en dimension finie : montrer \\(F \\cap G = \\{0\\}\\) puis comparer les dimensions (\\(\\dim F + \\dim G = \\dim E\\)) ; ou bien montrer directement que tout w s'écrit \\(w = u + v\\) et que cette écriture est unique.",
          ar: "أسرع طريق في التمارين: التقاطع الصفري + مساواة الأبعاد. أو البرهان المباشر بالتفكيك الوحيد.",
        },
      ],
    },

    /* ---------- الشريحة 5 : خلاصة الفقرة ---------- */
    {
      title: "À retenir",
      titleAr: "خلاصة الفقرة والشابتر",
      blocks: [
        {
          type: "astuce",
          items: [
            {
              fr: "\\(\\oplus\\) se vérifie par : intersection nulle (+ dimensions ou génération).",
              ar: "لإثبات المباشرة: التقاطع = {0} ثم الأبعاد. لا تبحث عن طريق آخر.",
            },
            {
              fr: "Grassmann : \\(\\dim(F + G) = \\dim F + \\dim G - \\dim(F \\cap G)\\) — à connaître par cœur.",
              ar: "صيغة غراسمان تُحفظ كما هي — ستغنيك عن كثير من الحسابات في الأسئلة المحضّرة.",
            },
            {
              fr: "La décomposition \\(w = u + v\\) est unique dans une somme directe : c'est exactement ce que dit \\(\\oplus\\).",
              ar: "المباشرة = وحدانية التفكيك. هذه الجملة الواحدة تختصر كل التعريفات.",
            },
          ],
        },
        {
          type: "attention",
          fr: "Fin du chapitre 3. Les outils TD / Flashcards / QCM / Fiche de ce chapitre arriveront plus tard ; préparez leur venue en révisant les 5 sections actuelles.",
          ar: "انتهى الشابتر 3 بمحتواه الكامل. سلاسل التمارين وبطاقات المراجعة والاختبار السريع ستُضاف لاحقاً — راجع الفقرات الخمس الحالية أولاً.",
        },
      ],
    },
  ],
};
