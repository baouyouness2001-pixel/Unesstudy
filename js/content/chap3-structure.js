/* ==========================================================================
   content/chap3-structure.js — Chapitre 3 : Espaces vectoriels
   Section : Structure d'espace vectoriel / بنية الفضاء الاتجاهي
   --------------------------------------------------------------------------
   المحتوى النظري منقول حرفياً من ملف الدرس:
   MSD-14 GP-14 GI-14 GC-14 chap3 (FST Errachidia)
   الشرح بالعربية المبسطة منفصل عن النص الفرنسي (بدون خلط في نفس الجملة).
   الشابتر يبقى مقفولاً برمز (config.js) — slides.js يحجب المحتوى كلياً
   حتى إدخال الرمز الصحيح، من الرابط المباشر أيضاً.
   ========================================================================== */

window.SECTION_CONTENT = {
  chap: "chap3",
  sec:  "structure",

  slides: [

    /* ---------- الشريحة 1 : تعريف الفضاء الاتجاهي ---------- */
    {
      title: "Espace vectoriel : définition",
      titleAr: "الفضاء الاتجاهي: التعريف",
      blocks: [
        {
          type: "definition",
          fr: "Soit K un corps (en pratique \\(K = \\mathbb{R}\\) ou \\(K = \\mathbb{C}\\)). Un <b>K-espace vectoriel</b> est un ensemble E muni de deux lois : une loi interne \\(+\\) sur E et une loi externe « multiplication par un scalaire » \\(K \\times E \\to E\\), qui vérifient : <br>1) \\((E, +)\\) est un groupe abélien (associativité, commutativité, un élément nul \\(0_E\\), et tout \\(u \\in E\\) a un opposé \\(-u\\)) ; <br>2) pour tous \\(\\lambda, \\mu \\in K\\) et \\(u, v \\in E\\) : <br>\\(\\lambda(u + v) = \\lambda u + \\lambda v\\) ;<br>\\((\\lambda + \\mu)u = \\lambda u + \\mu u\\) ;<br>\\((\\lambda \\mu)u = \\lambda(\\mu u)\\) ;<br>\\(1 \\cdot u = u\\).",
          ar: "الفكرة ببساطة: داخل الفضاء الاتجاهي نستطيع جمع المتجهات مع بعضها، وضرب المتجه بعدد (سكالير)، وكل ذلك يحترم قواعد الحساب المعهودة. العناصر تسمى <b>متجهات (vecteurs)</b> وأعداد K تسمى <b>سكاليرات (scalaires)</b>.",
        },
        {
          type: "remarque",
          fr: "Les huit axiomes ne sont pas à apprendre par cœur un par un : dans ce module, les espaces utilisés (Kⁿ, les matrices, les polynômes, les fonctions) sont déjà des espaces vectoriels avec leurs lois naturelles.",
          ar: "في هذا المقياس لا نُطالبك بالتحقق من البديهيات ثمانياً وثمانية في كل تمرين؛ الأمثلة الأساسية معروفة ومقبولة كفضاءات اتجاهية. الشغل الحقيقي يكون على الفضاءات الجزئية (الفقرة الموالية).",
        },
      ],
    },

    /* ---------- الشريحة 2 : خصائص أولى ---------- */
    {
      title: "Premières propriétés",
      titleAr: "خصائص أولى",
      blocks: [
        {
          type: "proposition",
          fr: "Dans un K-espace vectoriel E : <br>1) le vecteur nul \\(0_E\\) est unique ; <br>2) pour tout \\(u \\in E\\) : \\(0 \\cdot u = 0_E\\) et \\((-1) \\cdot u = -u\\) ; <br>3) si \\(\\lambda u = 0_E\\) avec \\(\\lambda \\neq 0\\), alors \\(u = 0_E\\).",
          ar: "الخاصية 3 مهمة جداً في التمارين: جداء سكالير غير معدوم بمتجه لا يعطي المتجه الصفري إلا إذا كان المتجه نفسه صفرياً.",
        },
        {
          type: "preuve",
          fr: "2) On a \\(0 \\cdot u = (0 + 0) \\cdot u = 0 \\cdot u + 0 \\cdot u\\) ; en simplifiant par \\(0 \\cdot u\\) dans le groupe \\((E,+)\\), on obtient \\(0 \\cdot u = 0_E\\). De même \\(u + (-1)u = 1 \\cdot u + (-1) \\cdot u = (1 + (-1)) \\cdot u = 0 \\cdot u = 0_E\\), donc \\((-1)u = -u\\).",
          ar: "البرهان يستعمل فقط البديهيات: وزع، بسّط داخل المجموعة \\((E,+)\\)، وانتهى. نفس التقنية تُستعمل في الخاصية 3.",
        },
        {
          type: "remarque",
          fr: "On note 0 aussi bien le nombre 0 que le vecteur nul : le contexte (ou l'indice \\(0_E\\)) lève toujours l'ambiguïté.",
          ar: "نفس الرمز 0 يُستعمل للعدد والمتجه الصفري؛ لا تقلق: السياق يوضح دائماً المقصود.",
        },
      ],
    },

    /* ---------- الشريحة 3 : أمثلة أساسية ---------- */
    {
      title: "Exemples fondamentaux",
      titleAr: "أمثلة أساسية",
      blocks: [
        {
          type: "exemple",
          items: [
            {
              fr: "\\(K^n\\) : les n-listes \\((x_1, \\dots, x_n)\\) avec addition terme à terme et multiplication par scalaire terme à terme.",
              ar: "أشهر مثال: \\(\\mathbb{R}^3\\) المتجهات الثلاثية، الجمع عنصراً بعنصر.",
            },
            {
              fr: "\\(M_{n,p}(K)\\) : les matrices à n lignes et p colonnes.",
              ar: "المصفوفات ذات n سطراً وp عموداً (الشابتر 4).",
            },
            {
              fr: "\\(K_n[X]\\) : les polynômes de degré \\(\\leq n\\) (avec le polynôme nul).",
              ar: "متعددات الحدود التي درجتها أقل أو تساوي n — انتبه: <b>مع</b> المتعدد الصفري.",
            },
            {
              fr: "\\(\\mathcal{F}(A, K)\\) : les fonctions définies sur un ensemble A à valeurs dans K, avec \\((f+g)(x) = f(x) + g(x)\\) et \\((\\lambda f)(x) = \\lambda f(x)\\).",
              ar: "الدوال المعرفة على مجموعة ما؛ الجمع والضرب بالسكالير يُجرَيان نقطة بنقطة.",
            },
          ],
        },
        {
          type: "erreur",
          items: [
            {
              fr: "L'ensemble des polynômes de degré <b>exactement</b> n n'est pas un espace vectoriel : \\(X^n + (-X^n + 1) = 1\\) est de degré 0, et le polynôme nul n'y figure pas.",
              ar: "شرط «الدرجة تساوي n بالضبط» يكسر الاستقرار بالجمع، والمتجه الصفري غير موجود فيه.",
            },
            {
              fr: "L'ensemble des fonctions f avec f(0) = 1 n'est pas un espace vectoriel : si f(0) = g(0) = 1 alors \\((f+g)(0) = 2 \\neq 1\\).",
              ar: "مجموعة الدوال التي تحقق شرطاً بعيداً عن الصفر ليست مستقرة، لأن الجمع يضاعف القيمة.",
            },
          ],
        },
      ],
    },

    /* ---------- الشريحة 4 : التركيبات الخطية ---------- */
    {
      title: "Combinaisons linéaires",
      titleAr: "التركيبات الخطية",
      blocks: [
        {
          type: "definition",
          fr: "Une <b>combinaison linéaire</b> des vecteurs \\(v_1, \\dots, v_n\\) de E est un vecteur de la forme \\(\\lambda_1 v_1 + \\lambda_2 v_2 + \\dots + \\lambda_n v_n\\) où les \\(\\lambda_i\\) sont des scalaires de K. Pour une partie S de E, on note \\(\\text{vect}(S)\\) l'ensemble de toutes les combinaisons linéaires d'éléments de S.",
          ar: "التركيبة الخطية = اجمع متجهات معطاة مع معاملات (سكاليرات) تختارها أنت. مجموعة كل التركيبات الخطية لعائلة S تُرمز بـ vect(S).",
        },
        {
          type: "proposition",
          fr: "\\(\\text{vect}(S)\\) est le plus petit sous-espace vectoriel de E contenant S. En particulier, dans \\(\\mathbb{R}^3\\) : \\(\\text{vect}((1,1,0))\\) est la droite \\(\\{(\\lambda, \\lambda, 0) : \\lambda \\in \\mathbb{R}\\}\\), et \\(\\text{vect}((1,0,0), (0,1,0))\\) est le plan d'équation \\(z = 0\\).",
          ar: "vect(S) هو أصغر فضاء اتجاهي جزئي يحتوي S. في \\(\\mathbb{R}^3\\): تركيبة متجه واحد تعطي مستقيماً يمر من المبدأ، وتركيبة متجهين مستقلين تعطي مستوياً.",
        },
        {
          type: "exemple",
          fr: "Dans \\(\\mathbb{R}^3\\), le vecteur \\(w = (5, 3, -2)\\) s'écrit \\(w = 5(1,0,0) + 3(0,1,0) - 2(0,0,1)\\) : c'est une combinaison linéaire de la base canonique.",
          ar: "كل متجه في \\(\\mathbb{R}^3\\) هو تركيبة خطية من المتجهات الأساسية الثلاثة، والمعاملات هي إحداثياته.",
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
              fr: "Deux mots à ne jamais confondre : <b>scalaire</b> = nombre de K ; <b>vecteur</b> = élément de E.",
              ar: "السكالير عدد، والمتجه عنصر من الفضاء. الخلط بينهما أشهر خطأ في بدايات هذا الشابتر.",
            },
            {
              fr: "\\(\\lambda u = 0_E\\) avec \\(\\lambda \\neq 0\\) entraîne \\(u = 0_E\\) : à utiliser pour les questions « montrer que... ».",
              ar: "احفظ هذه الخاصية: ستغنيك عن كثير من الحسابات في البراهين.",
            },
            {
              fr: "Les contre-exemples (degré exactement n, f(0) = 1) reviennent presque chaque année en QCM.",
              ar: "الأمثلة المضادة لهذا الدرس أسئلة QCM كلاسيكية — احفظها كما هي.",
            },
          ],
        },
        {
          type: "attention",
          fr: "Section suivante : Sous-espaces vectoriels — comment vérifier qu'une partie est bien un sous-espace.",
          ar: "الفقرة الموالية: الفضاءات الاتجاهية الجزئية — الطريقة العملية للتحقق.",
        },
      ],
    },
  ],
};
