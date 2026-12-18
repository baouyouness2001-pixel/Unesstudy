/* ==========================================================================
   content/chap1-applications.js — الخطوة 2
   Chapitre 1 — Section : Applications
   --------------------------------------------------------------------------
   المحتوى النظري منقول حرفياً من ملف الدرس:
   MSD-14 GP-14 GI-14 GC-14 chap1 ( — ) صفحات 20 إلى 42.
   القاعدة نفسها: النص الفرنسي كما في الدرس + شرح عربي مبسّط منفصل عنه.
   ========================================================================== */

window.SECTION_CONTENT = {
  chap: "chap1",
  sec:  "applications",

  slides: [

    /* ---------- الشريحة 1 : Définition d'une application ---------- */
    {
      title: "Définition d'une application",
      titleAr: "تعريف التطبيق",
      blocks: [
        {
          type: "definition",
          fr: "On appelle <b>application</b> (ou fonction) de E dans F toute partie u de \\(E \\times F\\) pour laquelle : \\(\\forall x \\in E,\\ \\exists!\\, y \\in F,\\ (x, y) \\in u\\). La présence du quantificateur \\(\\exists!\\) permet de noter \\(u(x)\\) l'unique \\(y \\in F\\) de la proposition ci-dessus : la proposition \\((x, y) \\in u\\) se note plutôt \\(y = u(x)\\).",
          ar: "التطبيق قاعدة تُعطي لكل عنصر من \\(E\\) عنصراً واحداً فقط من \\(F\\) — ولا مجال لعنصر بلا صورة ولا لعنصر بصورتين. هذا معنى الرمز \\(\\exists!\\) («يوجد وحيد»).",
        },
        {
          type: "definition",
          fr: "<b>(Ensembles d'applications)</b> L'ensemble des applications de E dans F est noté \\(F^{E}\\) ou \\(\\mathcal{F}(E, F)\\).",
          ar: "الترميز \\(F^{E}\\) يذكّر بالأس: المجموعة المستهدفة \\(F\\) مرفوعة أسّها مجموعة المصدر \\(E\\).",
        },
      ],
    },

    /* ---------- الشريحة 2 : Vocabulaire ---------- */
    {
      title: "Départ, arrivée, image, antécédent",
      titleAr: "المفردات الأساسية",
      blocks: [
        {
          type: "remarque",
          fr: "Avec les notations de la définition :<ul><li>E est appelé l'<b>ensemble de départ</b> (ou de définition) de u ;</li><li>F est l'<b>ensemble d'arrivée</b> de u ;</li><li>pour \\(x \\in E\\), l'unique élément \\(y \\in F\\) tel que \\(y = u(x)\\) s'appelle l'<b>image</b> de x par u ;</li><li>quand \\(y = u(x)\\), on dit que x est un <b>antécédent</b> de y ;</li><li>l'ensemble \\(\\{y \\in F \\mid \\exists x \\in E,\\ y = u(x)\\} = \\{u(x) ;\\ x \\in E\\}\\) est l'<b>ensemble image</b> de u, c'est un sous-ensemble de F.</li></ul>",
          ar: "احفظ الاتجاه: الصورة (image) تمشي من المصدر نحو الوصول، والأصل (antécédent) نحو العكس. طفل واحد يمكن أن يكون له عدة آباء في الرياضيات — الأصل الواحد قد يكون له عدة عناصر تُعيّنه، والصورة وحيدة دائماً.",
        },
        {
          type: "attention",
          fr: "L'ensemble image de u est un sous-ensemble de F, et il peut être strictement plus petit que F : ne pas confondre « image » (élément) et « ensemble image » (partie de F).",
          ar: "مجموعة الصور ليست بالضرورة كل مجموعة الوصول — الفرق بينهما هو موضوع خاصية السرج (surjectivité) بعد قليل.",
        },
      ],
    },

    /* ---------- الشريحة 3 : Injectivité ---------- */
    {
      title: "Injectivité",
      titleAr: "الحقن (التفرد)",
      blocks: [
        {
          type: "definition",
          fr: "Soit \\(u \\in \\mathcal{F}(E, F)\\). On dit que u est <b>injective</b>, ou que c'est une injection, si elle vérifie l'une des trois propriétés équivalentes suivantes :<ul><li>tout élément de F a au plus un antécédent par u ;</li><li>pour tout \\(y \\in F\\), l'équation \\(u(x) = y\\) possède au plus une solution ;</li><li>on a : \\(\\forall x_1 \\in E,\\ \\forall x_2 \\in E,\\ u(x_1) = u(x_2) \\Rightarrow x_1 = x_2\\).</li></ul>",
          ar: "الحقن معناه: لا يستهدف عنصران مختلفان نفس الصورة أبداً. الصور المختلفة تأتي من عناصر مختلفة.",
        },
        {
          type: "remarque",
          items: [
            { fr: "En général, c'est le 3ème point que l'on utilise pour prouver l'injectivité.",
              ar: "للإثبات خذ الخاصية الثالثة: افترض تساوي الصور واستنتج تساوي العناصر." },
            { fr: "Pour \\(u : X \\to \\mathbb{R}\\) fonction réelle d'une variable réelle, l'injectivité se justifie souvent en prouvant que u est strictement monotone.",
              ar: "الدالة الصارمة الرتابة (متزايدة أو متناقصة) حقنة تلقائياً — حيلة تُختصر بها كثير من التمارين." },
            { fr: "Pour prouver que u n'est pas injective, il suffit d'exhiber \\(x_1 \\in E\\) et \\(x_2 \\in E\\) tels que \\(x_1 \\neq x_2\\) et \\(u(x_1) = u(x_2)\\).",
              ar: "للهدم يكفي مثال مضاد واحد: عنصران مختلفان بنفس الصورة. النفي لا يحتاج برهاناً عاماً." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 4 : Surjectivité ---------- */
    {
      title: "Surjectivité",
      titleAr: "السرج (الشمل)",
      blocks: [
        {
          type: "definition",
          fr: "Soit \\(u \\in \\mathcal{F}(E, F)\\). On dit que u est <b>surjective</b>, ou que c'est une surjection, si elle vérifie l'une des trois propriétés équivalentes suivantes :<ul><li>tout élément de F a au moins un antécédent par u ;</li><li>pour tout \\(y \\in F\\), l'équation \\(u(x) = y\\) possède au moins une solution ;</li><li>on a : \\(\\forall y \\in F,\\ \\exists x \\in E,\\ y = u(x)\\).</li></ul>",
          ar: "السرج معناه: لا عنصر في مجموعة الوصول يبقى بلا أصل — الجميع مغطى بالصور.",
        },
        {
          type: "remarque",
          fr: "Pour prouver que u n'est pas surjective, on utilise la négation des propriétés précédentes : il suffit donc d'exhiber un \\(y \\in F\\) qui n'a pas d'antécédent.",
          ar: "للهدم يكفي عنصر واحد في \\(F\\) بلا أصل. مثال شهير: \\(x \\mapsto x^2\\) من \\(\\mathbb{R}\\) إلى \\(\\mathbb{R}\\) ليست سرجية لأن العدد \\(-1\\) بلا أصل.",
        },
        {
          type: "methode",
          fr: "Bilan pratique : injective = au plus un antécédent, surjective = au moins un antécédent, bijective = exactement un antécédent.",
          ar: "خلاصة لحفظ الثلاثية: حقنة = أكثر من أصل مستحيل، سرجية = غياب الأصل مستحيل، تقابل = الأصل الواحد مضمون لكل عنصر.",
        },
      ],
    },

    /* ---------- الشريحة 5 : Bijectivité ---------- */
    {
      title: "Bijectivité",
      titleAr: "التقابل",
      blocks: [
        {
          type: "definition",
          fr: "Soit \\(u \\in \\mathcal{F}(E, F)\\). On dit que u est <b>bijective</b>, ou que c'est une bijection, si elle vérifie l'une des quatre propriétés équivalentes suivantes :<ul><li>l'application u est injective et surjective ;</li><li>tout élément de F a un et un seul antécédent par u ;</li><li>pour tout \\(y \\in F\\), l'équation \\(u(x) = y\\) possède une unique solution ;</li><li>on a : \\(\\forall y \\in F,\\ \\exists!\\, x \\in E,\\ y = u(x)\\).</li></ul>",
          ar: "التقابل = حقنة + سرجية معاً: كل عنصر من الوصول له أصل واحد بالضبط، لا أكثر ولا أقل.",
        },
        {
          type: "remarque",
          fr: "Une application bijective de E sur E est appelée <b>permutation</b> de E ; l'ensemble des permutations de E est habituellement noté \\(\\mathcal{S}(E)\\). Pour prouver qu'une application est bijective, le plus élémentaire est de prouver qu'elle est injective et qu'elle est surjective.",
          ar: "التقابل من المجموعة على نفسها اسمه «تبديل» (permutation). ولإثبات التقابل، الطريق الأبسط: أثبتّ الخاصيتين واحدة تلو الأخرى.",
        },
      ],
    },

    /* ---------- الشريحة 6 : Composition ---------- */
    {
      title: "Composition d'applications",
      titleAr: "تركيب التطبيقات",
      blocks: [
        {
          type: "definition",
          fr: "Si \\(u \\in \\mathcal{F}(E, F)\\) et \\(v \\in \\mathcal{F}(F, G)\\), l'application \\(x \\mapsto v(u(x))\\), de E dans G, est appelée <b>composée</b> des applications v et u ; on la note \\(v \\circ u\\).",
          ar: "التركيب يقرأ من اليمين إلى اليسار: \\(v \\circ u\\) يطبّق \\(u\\) أولاً ثم \\(v\\). الترتيب مهم جداً كما ستلاحظ في التمارين.",
        },
        {
          type: "proposition",
          fr: "Soit trois applications \\(u \\in \\mathcal{F}(E, F)\\), \\(v \\in \\mathcal{F}(F, G)\\) et \\(w \\in \\mathcal{F}(G, H)\\). Alors les applications \\(w \\circ (v \\circ u)\\) et \\((w \\circ v) \\circ u\\) sont égales.",
          ar: "خاصية التجميع (associativité): الأقواس لا تهم في التركيب — لكن هذا لا يعني أن الترتيب لا يهم.",
        },
        {
          type: "proposition",
          fr: "Soit \\(u \\in \\mathcal{F}(E, F)\\) et \\(v \\in \\mathcal{F}(F, G)\\).<br>1. Si u et v sont injectives, alors \\(v \\circ u\\) est injective.<br>2. Si u et v sont surjectives, alors \\(v \\circ u\\) est surjective.<br>3. Si u et v sont bijectives, alors \\(v \\circ u\\) est bijective.",
          ar: "التركيب يرث الخصائص: حقنة × حقنة = حقنة، وسرجية × سرجية = سرجية، وتقابل × تقابل = تقابل.",
        },
        {
          type: "preuve",
          fr: "<b>(Pour 1)</b> Supposons u et v injectives. Soit \\(x, x' \\in E\\) tels que \\(v(u(x)) = v(u(x'))\\). Grâce à l'injectivité de v on a \\(u(x) = u(x')\\), et l'injectivité de u donne alors \\(x = x'\\), ce qui prouve l'injectivité de \\(v \\circ u\\). <b>(Pour 2)</b> Soit \\(z \\in G\\) : la surjectivité de v fournit \\(y \\in F\\) avec \\(z = v(y)\\), puis la surjectivité de u fournit \\(x \\in E\\) avec \\(y = u(x)\\) ; ainsi \\(z = v(u(x)) = (v \\circ u)(x)\\). (3 est une conséquence immédiate.)",
          ar: "نمط البرهان يُستحفظ: للحقنة نبدأ من تساوي الصور ونعود خطوة خطوة إلى اليمين؛ وللسرجية نبدأ من عنصر الوصول ونبني أصلًا له.",
        },
      ],
    },

    /* ---------- الشريحة 7 : Application réciproque ---------- */
    {
      title: "Application réciproque",
      titleAr: "التطبيق المعاكس",
      blocks: [
        {
          type: "definition",
          fr: "Soit u une application bijective de E dans F. Alors l'application de F dans E qui, à tout \\(y \\in F\\), associe l'unique \\(x \\in E\\) tel que \\(y = u(x)\\), s'appelle <b>application réciproque</b> de u et se note \\(u^{-1}\\).",
          ar: "المعاكس يمشي في الاتجاه المعاكس: يعيد كل عنصر إلى أصلِه الوحيد. وجوده مشروط بالتقابل — بلا حقنة وبلا سرجية لا معاكس.",
        },
        {
          type: "proposition",
          fr: "Si u est une application bijective de E dans F, alors on a : \\(u^{-1} \\circ u = \\mathrm{Id}_E\\) et \\(u \\circ u^{-1} = \\mathrm{Id}_F\\).",
          ar: "المعاكس يلغي الأصل في الاتجاهين — هذه المعادلات هي بطاقة هوية المعاكس، وستُستعمل في كل تمارين هذا الجزء.",
        },
        {
          type: "methode",
          fr: "<b>(Méthode pour montrer que u est bijective et donner \\(u^{-1}\\))</b> Soit \\(u : E \\to F\\). Si l'on exhibe une application \\(v : F \\to E\\) telle que \\(u \\circ v = \\mathrm{Id}_F\\) et \\(v \\circ u = \\mathrm{Id}_E\\), alors on prouve que u est bijective et que \\(u^{-1} = v\\). Souvent, la résolution de l'équation \\(u(x) = y\\) mène à \\(x = v(y)\\) : exhiber directement v puis prouver les deux identités est une méthode efficace de rédaction.",
          ar: "خدعة ذكية: بدل إثبات الحقنة والسرجية منفصلتين، اقترح مرشحاً للمعاكس وتحقق من المعادلتين معاً — تنجز كل شيء دفعة واحدة.",
        },
      ],
    },

    /* ---------- الشريحة 8 : Caractérisation par les identités ---------- */
    {
      title: "Caractérisation par les identités",
      titleAr: "التعرف على التقابل بالمعادلات",
      blocks: [
        {
          type: "proposition",
          fr: "Si \\(u \\in \\mathcal{F}(E, F)\\) et \\(v \\in \\mathcal{F}(F, E)\\) vérifient \\(u \\circ v = \\mathrm{Id}_F\\) et \\(v \\circ u = \\mathrm{Id}_E\\), alors elles sont toutes deux bijectives et réciproques l'une de l'autre.",
          ar: "كافٍ أن يُلغي كلٌّ منهما الآخر من الجهتين، لتكونا تقابلين معاكسين بعضهما لبعض.",
        },
        {
          type: "remarque",
          items: [
            { fr: "Soit u une application de E dans E. On dit qu'elle est <b>involutive</b>, ou que c'est une involution, si elle vérifie \\(u \\circ u = \\mathrm{Id}_E\\). D'après la proposition précédente, une application involutive est bijective, et elle est sa propre réciproque.",
              ar: "التقابل الذي يعكس نفسه (involution) هو معاكسُه هو: تطبيقُه مرتين يعيد الأصل." },
            { fr: "Exemple : l'application \\(u : \\mathcal{P}(E) \\to \\mathcal{P}(E),\\ X \\mapsto \\complement_E X\\) est involutive et donc bijective.",
              ar: "أخذ المتممة مرتين يعيد المجموعة نفسها — مثال جميل يربط فقرتين من الدرس." },
          ],
        },
        {
          type: "preuve",
          fr: "<b>(Idée de la preuve)</b> Si \\(u(x) = u(x')\\) alors \\(x = v(u(x)) = v(u(x')) = x'\\) (injectivité) ; pour tout \\(y \\in F\\), \\(y = (u \\circ v)(y) = u(x)\\) avec \\(x = v(y)\\) (surjectivité). Enfin \\(v = \\mathrm{Id}_E \\circ v = u^{-1} \\circ u \\circ v = u^{-1} \\circ \\mathrm{Id}_F = u^{-1}\\).",
          ar: "البرهان يستعمل فقط المعادلتين المفترضتين — لاحظ كيف يُعاد بناء كل خاصية بسطر واحد.",
        },
      ],
    },

    /* ---------- الشريحة 9 : Réciproque d'une composée ---------- */
    {
      title: "Réciproque d'une composée",
      titleAr: "معاكس المركّب",
      blocks: [
        {
          type: "proposition",
          fr: "<b>(Corollaire)</b><br>1. Si \\(u \\in \\mathcal{F}(E, F)\\) est bijective, alors \\(u^{-1}\\) est bijective et \\((u^{-1})^{-1} = u\\).<br>2. Si \\(u \\in \\mathcal{F}(E, F)\\) et \\(v \\in \\mathcal{F}(F, G)\\) sont deux applications bijectives, alors \\(v \\circ u\\) est une application bijective et \\((v \\circ u)^{-1} = u^{-1} \\circ v^{-1}\\).",
          ar: "قاعدة المشدّين (chaussettes-chaussures): لفكّ التركيب تُفكّ بالترتيب المعاكس — المعاكس يقرأ من اليمين إلى اليسار.",
        },
        {
          type: "erreur",
          items: [
            { fr: "Écrire \\((v \\circ u)^{-1} = v^{-1} \\circ u^{-1}\\) : c'est faux en général !",
              ar: "الخطأ الشائع: عكس التركيب بنفس الترتيب. الصواب \\(u^{-1} \\circ v^{-1}\\) — الترتيب ينعكس." },
            { fr: "Utiliser \\(u^{-1}\\) alors que u n'est pas démontrée bijective.",
              ar: "لا يجوز كتابة \\(u^{-1}\\) قبل إثبات التقابل — الرمز نفسه يجبرك على التقابل." },
          ],
        },
        {
          type: "astuce",
          fr: "Contrôle rapide : \\((v \\circ u) \\circ (u^{-1} \\circ v^{-1}) = v \\circ (u \\circ u^{-1}) \\circ v^{-1} = v \\circ \\mathrm{Id}_F \\circ v^{-1} = \\mathrm{Id}_G\\) — le candidat correct se vérifie par associativité.",
          ar: "للتثبت من الترتيب الصحيح، اضرب التركيب في مرشح المعاكس واستعمل التجميع — إن ظهرت المميزة فالترتيب صحيح.",
        },
      ],
    },

    /* ---------- الشريحة 10 : Images directes et réciproques ---------- */
    {
      title: "Images directes, images réciproques",
      titleAr: "الصور المباشرة والصور العكسية",
      blocks: [
        {
          type: "definition",
          fr: "Soit \\(u \\in \\mathcal{F}(E, F)\\). Si \\(A \\subset E\\) et \\(B \\subset F\\), on appelle :<ul><li><b>image (directe) de A par u</b>, l'ensemble \\(u(A) = \\{y \\in F \\mid \\exists x \\in A,\\ y = u(x)\\} = \\{u(x) ;\\ x \\in A\\}\\) ;</li><li><b>image réciproque de B par u</b>, l'ensemble \\(u^{-1}(B) = \\{x \\in E \\mid u(x) \\in B\\}\\).</li></ul>Ainsi, pour tout \\(y \\in F\\) : \\(y \\in u(A) \\Leftrightarrow (\\exists x \\in A,\\ y = u(x))\\) ; et pour tout \\(x \\in E\\) : \\(x \\in u^{-1}(B) \\Leftrightarrow u(x) \\in B\\).",
          ar: "انتبه: الرمز \\(u^{-1}(B)\\) هنا لا يفترض أن \\(u\\) تقابل — إنه رمز وحيد لمجموعة الأصول. كما أن \\(u(A)\\) مجموعة صور وليست صورة عنصر واحد.",
        },
        {
          type: "proposition",
          fr: "Si \\(u \\in \\mathcal{F}(E, F)\\), \\(B \\subset F\\) et \\(B' \\subset F\\), alors on a :<br>1. \\(B \\subset B' \\Rightarrow u^{-1}(B) \\subset u^{-1}(B')\\) ;<br>2. \\(u^{-1}(B \\cup B') = u^{-1}(B) \\cup u^{-1}(B')\\) ;<br>3. \\(u^{-1}(B \\cap B') = u^{-1}(B) \\cap u^{-1}(B')\\) ;<br>4. \\(u^{-1}(\\complement_F B) = \\complement_E u^{-1}(B)\\).",
          ar: "الصور العكسية محترمة جداً: تحافظ على كل العمليات — الاتحاد، التقاطع، وحتى المتممة. احفظ هذه الأربعة كما هي.",
        },
        {
          type: "attention",
          fr: "Pour les images directes, les résultats analogues ne sont pas identiques : \\(u(A \\cup A') = u(A) \\cup u(A')\\) reste vraie, mais on a seulement \\(u(A \\cap A') \\subset u(A) \\cap u(A')\\), et l'égalité est fausse en général.",
          ar: "الصور المباشرة أدنا: الاتحاد يمرّ كما هو، لكن التقاطع يمرّ فقط كتضمين. مثال مضاد بسيط: \\(u(x) = x^2\\) مع \\(A = \\{-1\\}\\) و \\(A' = \\{1\\}\\) يُظهر أن المساواة تخفق.",
        },
      ],
    },

    /* ---------- الشريحة 11 : Familles indexées ---------- */
    {
      title: "Familles indexées",
      titleAr: "العائلات المفهرسة",
      blocks: [
        {
          type: "definition",
          fr: "Si I est un ensemble quelconque, une application de I dans E est aussi appelée <b>famille d'éléments de E indexée par I</b>.",
          ar: "العائلة المفهرسة تطبيق مقنَّع: الفهرس \\(I\\) هو مجموعة المصدر، والفهرسة تُعطي لكل فهرس عنصراً واحداً من \\(E\\).",
        },
        {
          type: "remarque",
          fr: "Une famille d'éléments de E indexée par I est donc un élément de \\(E^{I}\\), mais l'utilisation du terme famille sous-entend que l'on utilise la notation indexée \\((x_i)_{i \\in I}\\) au lieu de la notation fonctionnelle \\(i \\mapsto x(i)\\).",
          ar: "الفرق أسلوب لا جوهر: بدل كتابة الدالة \\(i \\mapsto x(i)\\) نكتب \\(x_i\\) والفهرس تحته سطر. العائلة قد تكرر نفس العنصر عدة مرات، بخلاف المجموعة.",
        },
      ],
    },

    /* ---------- الشريحة 12 : خلاصة الفقرة ---------- */
    {
      title: "À retenir",
      titleAr: "خلاصة الفقرة",
      blocks: [
        {
          type: "astuce",
          items: [
            { fr: "Injective : \\(u(x_1) = u(x_2) \\Rightarrow x_1 = x_2\\). Surjective : \\(\\forall y \\in F,\\ \\exists x \\in E,\\ y = u(x)\\). Commencez toujours par écrire la définition choisie.",
              ar: "افتح كل إثبات بكتابة التعريف المستهدف — التحكم في التعريفات هو نصف النقطة في هذا الدرس." },
            { fr: "Pour nier l'injectivité ou la surjectivité : inversez les quantificateurs (« au plus un » devient « deux éléments distincts… », « au moins un » devient « il existe y sans antécédent »).",
              ar: "النفي هنا تطبيق مباشر لقاعدة نفي «لكل» و«يوجد» من فقرة الاستدلال." },
            { fr: "\\(v \\circ u\\) se lit de droite à gauche : u d'abord, v ensuite. Cette lecture règle la plupart des erreurs de calcul avec \\((v \\circ u)^{-1}\\).",
              ar: "اقرأ التركيب دائماً من اليمين إلى اليسار — هذه العادة وحدها تُسقط أغلب الأخطاء." },
          ],
        },
        {
          type: "attention",
          fr: "Attention : \\(u^{-1}(B)\\) (image réciproque) se définit pour toute application u, même non bijective — ne pas le confondre avec l'application réciproque \\(u^{-1}\\) qui exige la bijectivité.",
          ar: "أخطر لبس في الفقرة: صورة عكسية لمجموعة مقابل تطبيق معاكس. الأول موجود دائماً، والثاني يستوجب التقابل.",
        },
      ],
    },
  ],
};
