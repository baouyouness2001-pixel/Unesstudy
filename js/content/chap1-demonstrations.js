/* ==========================================================================
   content/chap1-demonstrations.js — الخطوة 2
   Chapitre 1 — Section : Grands types de démonstrations
   --------------------------------------------------------------------------
   المحتوى النظري منقول حرفياً من ملف الدرس:
   MSD-14 GP-14 GI-14 GC-14 chap1 ( — ) صفحات 13 إلى 19.
   القاعدة نفسها: النص الفرنسي كما في الدرس + شرح عربي مبسّط منفصل عنه.
   ========================================================================== */

window.SECTION_CONTENT = {
  chap: "chap1",
  sec:  "demonstrations",

  slides: [

    /* ---------- الشريحة 1 : Par contraposée ---------- */
    {
      title: "Démonstration par contraposée",
      titleAr: "البرهان بالمتضادة",
      blocks: [
        {
          type: "methode",
          fr: "Pour prouver une implication du type \\(P \\Rightarrow Q\\), il peut être intéressant de prouver sa contraposée, l'implication \\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\), qui lui est équivalente. Cela n'est évidemment pertinent que si cette contraposée est plus facile à prouver !",
          ar: "الفكرة: إذا كان «البداية صحيحة تستلزم النتيجة» صعباً، جرّب برهان العكس المقلوب: «النتيجة خاطئة تستلزم البداية خاطئة». الاتجاهان متكافئان تماماً، فيكفي إثبات أحدهما.",
        },
        {
          type: "exemple",
          items: [
            { fr: "Soit n un entier : montrer que « \\(n^2\\) est impair \\(\\Rightarrow\\) n est impair ».",
              ar: "النفي المباشر صعب، لكن المتضادة سهلة: افترض أن \\(n\\) زوجياً وأظهر أن \\(n^2\\) زوجي." },
            { fr: "Soit \\(a \\in \\mathbb{R}\\) : montrer que « \\(\\forall \\varepsilon > 0,\\ |a| \\le \\varepsilon \\Rightarrow a = 0\\) ».",
              ar: "المتضادة هنا: إذا كان \\(a \\neq 0\\) نأخذ \\(\\varepsilon = \\frac{|a|}{2}\\) فنحصل على تناقض واضح." },
          ],
        },
        {
          type: "attention",
          fr: "Ne pas confondre contraposée \\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\) et réciproque \\(Q \\Rightarrow P\\) : la contraposée est équivalente à l'implication, la réciproque ne l'est pas.",
          ar: "قبل كتابة الحل اسأل نفسك: هل أنا أثبتّ المتضادة أم العكس؟ الخلط بينهما خطأ يتكرر كثيراً في الامتحانات.",
        },
      ],
    },

    /* ---------- الشريحة 2 : Par l'absurde ---------- */
    {
      title: "Démonstration par l'absurde",
      titleAr: "البرهان بالخلف (المعارضة)",
      blocks: [
        {
          type: "definition",
          fr: "On appelle <b>contradiction</b> toute proposition de la forme : Q ET (NON Q).",
          ar: "التناقض هو الاعتراف في نفس الوقت بصحة جملة ونقيضها — لا يمكن أن يحدث في رياضيات سليمة.",
        },
        {
          type: "methode",
          fr: "Le principe du raisonnement par l'absurde : si, en supposant que (NON P) est vraie, on peut exhiber une assertion Q telle que Q ainsi que (NON Q) soient vraies, alors on en déduit que P est vraie.",
          ar: "الخطة العملية: افترض أن المطلوب خاطئ، ثم اجتهد حتى تخرج بتناقض واضح، واختم: الفرضية خاطئة إذن المطلوب صحيح.",
        },
        {
          type: "exemple",
          items: [
            { fr: "Soit n > 0 : si n est le carré d'un entier, alors 2n n'est pas le carré d'un entier.",
              ar: "تخيّل العكس وستجد بين \\(m^2 = 2n\\) تناقضاً في زوجية الأسس." },
            { fr: "Montrer que \\(\\sqrt{3} \\notin \\mathbb{Q}\\).",
              ar: "المثال الكلاسيكي: افترض أن الجذر عدد جذري ثم حطّم الفرضية بالتحليل إلى عوامل أولية." },
            { fr: "Montrer que l'ensemble des nombres premiers est infini.",
              ar: "لو كان العدد محدوداً لتوصلنا إلى عدد أولي جديد غير موجود في القائمة — تناقض." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 3 : Par analyse-synthèse ---------- */
    {
      title: "Par analyse-synthèse",
      titleAr: "التحليل ثم التركيب",
      blocks: [
        {
          type: "methode",
          fr: "Quand on veut déterminer l'ensemble des éléments d'un ensemble E qui satisfont une propriété P, on raisonne en deux temps :<ul><li>Dans l'<b>analyse</b>, on part d'un élément quelconque de E et on montre que s'il satisfait la propriété P, il a forcément telle ou telle forme et non telle autre. En résumé : dans l'analyse, on restreint le champ des solutions possibles.</li><li>Dans la <b>synthèse</b>, on vérifie que les possibilités obtenues dans l'analyse sont plus que des possibilités : elles sont bel et bien solutions du problème étudié.</li></ul>",
          ar: "التحليل يضيّق البحث: «الحل إن وُجد لا بد أن يكون على هذه الصورة». والتركيب يُعيد التحقق: «كل ما خرج في التحليل حل فعلاً». بهذين الخطوتين نكون قد حدّدنا كل الحلول ولا شيء غيرها.",
        },
        {
          type: "remarque",
          fr: "À l'issue de ce double mouvement, on a déterminé tous les éléments de E qui satisfont la propriété P.",
          ar: "نسيان خطوة التركيب (التحقق) هو الخطأ القاتل في هذه الطريقة: مرشّح بعد أن يكون حلاً حتى تتحقق منه.",
        },
        {
          type: "exemple",
          items: [
            { fr: "Soit f une application de R dans R : montrer qu'il existe un unique couple \\((f_1, f_2)\\) tel que \\(f = f_1 + f_2\\) avec \\(f_1\\) impaire et \\(f_2\\) paire.",
              ar: "التحليل يفرض صيغة \\(f_1(x) = \\frac{f(x)-f(-x)}{2}\\) ونظيرتها، والتركيب يتحقق من أنهما تحققان المطلوب." },
            { fr: "Chercher l'ensemble des fonctions \\(f : \\mathbb{R} \\to \\mathbb{R}\\) telles que \\(\\forall x, y \\in \\mathbb{R},\\ f(y - f(x)) = 2 - x - y\\).",
              ar: "اختيار قيم مناسبة لـ x و y في التحليل يقيد شكل f، ثم يأتي دور التحقق." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 4 : Par récurrence — théorème et méthode ---------- */
    {
      title: "Par récurrence : théorème et méthode",
      titleAr: "الاستدلال بالتراجع: النظرية والطريقة",
      blocks: [
        {
          type: "theoreme",
          fr: "Soit P un prédicat défini sur \\(\\mathbb{N}\\). Si P(0) est vraie et si : \\(\\forall n \\in \\mathbb{N},\\ P(n) \\Rightarrow P(n+1)\\), alors la propriété P(n) est vraie pour tout entier naturel n.",
          ar: "سقّط الكرة من الدرجة صفر ثم أثبتّ أن من يتقن درجة يتقن التالية — بذلك يصل الجميع إلى أي درجة.",
        },
        {
          type: "methode",
          fr: "Pour montrer, par récurrence, qu'une propriété P(n) est vraie pour tout entier n tel que \\(n \\ge n_0\\), on montre que :<ul><li>\\(P(n_0)\\) est vraie (<b>initialisation</b>) ;</li><li>pour tout entier n fixé tel que \\(n \\ge n_0\\), si P(n) est vraie, alors P(n+1) est vraie (<b>hérédité</b>).</li></ul>",
          ar: "خطوتان إجباريتان بنفس هذين الاسمين في الورقة: التمهيد (initialisation) ثم التوارث (hérédité). لا تنسَ التصريح بأن \\(n\\) عدد صحيح عام قبل الخطوة الثانية.",
        },
      ],
    },

    /* ---------- الشريحة 5 : Pourquoi la récurrence est correcte ---------- */
    {
      title: "Justification du théorème",
      titleAr: "لماذا يصحّ الاستدلال بالتراجع؟",
      blocks: [
        {
          type: "preuve",
          fr: "Raisonnons par l'absurde en supposant que P n'est pas vérifiée sur tout \\(\\mathbb{N}\\). L'ensemble A des entiers n pour lesquels P(n) est faux est alors une partie non vide de \\(\\mathbb{N}\\), qui admet donc un plus petit élément \\(\\alpha\\). Comme P(0) est vraie, on a \\(0 \\notin A\\) et donc \\(\\alpha \\neq 0\\) ; étant donné que \\(\\alpha\\) est le plus petit élément de A, l'entier \\(\\alpha - 1\\) n'appartient pas à A. Par suite \\(P(\\alpha - 1)\\) est vraie ; l'hypothèse d'hérédité entraîne alors que \\(P(\\alpha)\\) est vraie, ce qui contredit l'appartenance de \\(\\alpha\\) à A.",
          ar: "الجدل الذكي: لو كانت هناك درجة فاشلة لا بد أن تكون أول درجة فاشلة — لكن سابقتها سليمة والتوارث يجعلها سليمة أيضاً. تناقض، إذن لا توجد درجة فاشلة.",
        },
        {
          type: "remarque",
          fr: "La conclusion de l'absurde prouve que, pour tout entier naturel n, la propriété P(n) est vraie.",
          ar: "لاحظ أن برهان النظرية نفسه يستعمل طريقة من الطرق التي درسناها قبل قليل — الطرق الأربعة متشابكة.",
        },
      ],
    },

    /* ---------- الشريحة 6 : Exemple résolu ---------- */
    {
      title: "Exemple résolu par récurrence",
      titleAr: "مثال محلول بالتراجع",
      blocks: [
        {
          type: "exemple",
          fr: "Soit f une application strictement croissante de \\(\\mathbb{N}\\) dans \\(\\mathbb{N}\\). Montrer par récurrence que : \\(\\forall n \\in \\mathbb{N},\\ f(n) \\ge n\\).",
          ar: "تطبيق كامل للطريقة على خطوتيها، نقله من حل الدرس نفسه. أعد قراءته ثم أعد كتابته من الذاكرة قبل قراءة تمارين التراجع.",
        },
        {
          type: "preuve",
          items: [
            { fr: "<b>Initialisation :</b> pour \\(n = 0\\), P(0) est vraie puisque, par hypothèse, \\(f(0) \\in \\mathbb{N}\\) et donc \\(f(0) \\ge 0\\).",
              ar: "الدرجة صفر: \\(f(0)\\) عدد طبيعي فلا يمكن أن يكون أصغر من الصفر." },
            { fr: "<b>Hérédité :</b> soit \\(n \\in \\mathbb{N}\\) tel que P(n) soit vraie : \\(f(n) \\ge n\\). Comme f est strictement croissante, on a \\(f(n+1) > f(n) \\ge n\\). Étant donné que \\(f(n+1) \\in \\mathbb{N}\\), on en déduit \\(f(n+1) \\ge n+1\\), ce qui prouve P(n+1).",
              ar: "الدرجة \\(n+1\\): التزايد الصارم يعطينا \\(f(n+1) > n\\)، وبما أن \\(f(n+1)\\) عدد طبيعي فهو على الأقل \\(n+1\\)." },
            { fr: "<b>Conclusion :</b> la propriété P(n) est vraie pour tout \\(n \\in \\mathbb{N}\\).",
              ar: "الخاتمة تُكتب حرفياً: الخاصية صحيحة لكل عدد طبيعي." },
          ],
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
            { fr: "Choisir la bonne méthode : implication dont la négation est plus simple → contraposée ; assertion du type « impossible » → absurde ; « trouver tous les… » → analyse-synthèse ; propriété « pour tout n » → récurrence.",
              ar: "قاعدة اختيار سريعة: نفي بسيط ← متضادة؛ إثبات استحالة ← خلف؛ تحديد كل الحلول ← تحليل وتركيب؛ خاصية عن كل الأعداد ← تراجع." },
            { fr: "Dans l'absurde comme dans la contraposée, écrivez explicitement la phrase « supposons que… » au début et la phrase de conclusion à la fin.",
              ar: "ابدأ بجملة «نفترض أنّ...» واختم بجملة «إذن...» — الشكل جزء من النقطة في التصحيح." },
            { fr: "Une récurrence sans initialisation n'est pas une récurrence : même si le cas n₀ semble évident, écrivez-le.",
              ar: "لا تتخطَّ التمهيد أبداً ولو بدا واضحاً — المُصحِّح يخصّص له نقطة مستقلة." },
          ],
        },
        {
          type: "attention",
          fr: "La réciproque n'est jamais une méthode de preuve de \\(P \\Rightarrow Q\\) : prouver \\(Q \\Rightarrow P\\) ne dit rien sur \\(P \\Rightarrow Q\\).",
          ar: "إثبات العكس لا يثبت الأصل أبداً — تذكير من فقرة الاستدلال الأولى، وهنا مكانه الطبيعي ليتثبّت.",
        },
      ],
    },
  ],
};
