/* ==========================================================================
   content/chap3-bases.js — Chapitre 3 : Espaces vectoriels
   Section : Bases et dimension / الأسس والبعد
   ========================================================================== */

window.SECTION_CONTENT = {
  chap: "chap3",
  sec:  "bases",

  slides: [

    /* ---------- الشريحة 1 : تعريف الأساس ---------- */
    {
      title: "Base d'un espace vectoriel",
      titleAr: "أساس الفضاء الاتجاهي",
      blocks: [
        {
          type: "definition",
          fr: "Une famille \\(\\mathcal{B} = (v_1, \\dots, v_n)\\) de vecteurs de E est une <b>base</b> de E si elle est à la fois <b>libre</b> et <b>génératrice</b>. Caractérisation équivalente : tout vecteur de E s'écrit de manière <b>unique</b> comme combinaison linéaire des \\(v_i\\).",
          ar: "الأساس = عائلة تحقق الشرطين معاً: حرّة ومولّدة. النتيجة العملية: كل متجه يُكتب بواسطة الأساس بطريقة واحدة فقط لا غير.",
        },
        {
          type: "exemple",
          items: [
            {
              fr: "La base canonique de \\(K^n\\) : \\(e_1 = (1,0,\\dots,0)\\), \\(e_2 = (0,1,\\dots,0)\\), ... , \\(e_n = (0,\\dots,0,1)\\).",
              ar: "الأساس الكانوني في \\(K^n\\): المتجهات التي تحمل 1 في خانة واحدة وصفراً في البقية.",
            },
            {
              fr: "La base canonique de \\(K_n[X]\\) : \\((1, X, X^2, \\dots, X^n)\\).",
              ar: "في \\(K_n[X]\\): القوى المتتالية من 0 إلى n.",
            },
          ],
        },
        {
          type: "remarque",
          fr: "L'unicité est la vraie force d'une base : les coefficients (les coordonnées) désignent le vecteur sans aucune ambiguïté.",
          ar: "الوحدانية هي ميزة الأساس: الإحداثيات تصف المتجه وصفاً غير لبس فيه — مثل رقم البطاقة الوطنية.",
        },
      ],
    },

    /* ---------- الشريحة 2 : الإحداثيات ---------- */
    {
      title: "Coordonnées dans une base",
      titleAr: "الإحداثيات في أساس معطى",
      blocks: [
        {
          type: "definition",
          fr: "Si \\(\\mathcal{B} = (v_1, \\dots, v_n)\\) est une base de E et si \\(u = x_1 v_1 + x_2 v_2 + \\dots + x_n v_n\\), le n-uplet \\((x_1, x_2, \\dots, x_n)\\) s'appelle les <b>coordonnées</b> de u dans la base \\(\\mathcal{B}\\).",
          ar: "إحداثيات المتجه في أساس ما = معاملات كتابته كتركيبة خطية من متجهات هذا الأساس.",
        },
        {
          type: "exemple",
          fr: "Dans \\(\\mathbb{R}^2\\), prenons \\(\\mathcal{B} = ((1,1), (1,-1))\\) et \\(u = (3,5)\\). On cherche \\(\\alpha, \\beta\\) tels que \\(u = \\alpha(1,1) + \\beta(1,-1)\\), c'est-à-dire \\(\\alpha + \\beta = 3\\) et \\(\\alpha - \\beta = 5\\). D'où \\(\\alpha = 4\\), \\(\\beta = -1\\) : les coordonnées de u dans \\(\\mathcal{B}\\) sont \\((4, -1)\\).",
          ar: "نفس المتجه له إحداثيات مختلفة حسب الأساس: في الأساس الكانوني إحداثياته (3,5) وفي هذا الأساس (4,−1). تغيير الأساس = حل نظام خطي.",
        },
        {
          type: "methode",
          fr: "Pour calculer les coordonnées dans une nouvelle base : écrire l'égalité avec les coefficients inconnus, identifier les coordonnées (ou les degrés pour les polynômes), puis résoudre le système linéaire obtenu.",
          ar: "الروتين دائماً: معاملات مجهولة ⟶ مقابلة ⟶ نظام خطي ⟶ حلّه. في الشابتر 4 سنُسلّح بهذا النظام بأدوات فعّالة.",
        },
      ],
    },

    /* ---------- الشريحة 3 : نظرية الأساس الناقص ---------- */
    {
      title: "Théorème de la base incomplète",
      titleAr: "نظرية الأساس الناقص",
      blocks: [
        {
          type: "theoreme",
          fr: "Soit E un espace vectoriel engendré par une famille finie. Si \\(\\mathcal{L}\\) est une famille <b>libre</b> de E, alors \\(\\mathcal{L}\\) peut être complétée en une <b>base</b> de E en lui ajoutant des vecteurs convenablement choisis.",
          ar: "النظرية الأساسية للشابتر: كل عائلة حرة قابلة للتوسيع لتصبح أساساً كاملاً بإضافة متجهات مناسبة. لذلك لا نضيع أبداً: الحرّية بداية طريق نحو أساس.",
        },
        {
          type: "remarque",
          fr: "Cette théorème justifie la stratégie des exercices : partir d'une famille libre donnée, chercher des vecteurs qui l'« achèvent » en base, en vérifiant à chaque ajout que la famille reste libre et finit par engendrer E.",
          ar: "الاستعمال العملي في التمارين: أضف متجهات واحداً واحداً مع التحقق من بقاء الحرّية حتى يصبح التوليد محققاً.",
        },
        {
          type: "attention",
          fr: "Dans tout ce chapitre, « espace vectoriel » signifie espace admettant une famille génératrice finie (espace de dimension finie) — c'est le cadre du programme d'Algèbre 1.",
          ar: "الإطار المقبول في هذا المقياس: الفضاءات التي تقبل عائلة مولّدة منتهية فقط.",
        },
      ],
    },

    /* ---------- الشريحة 4 : البعد ---------- */
    {
      title: "Dimension",
      titleAr: "البعد",
      blocks: [
        {
          type: "theoreme",
          fr: "Si E admet une base finie, alors <b>toutes</b> les bases de E ont le même nombre de vecteurs. Ce nombre commun s'appelle la <b>dimension</b> de E et se note \\(\\dim E\\).",
          ar: "كل أساسات الفضاء لها نفس عدد العناصر — هذا العدد هو البعد. مثال حسي: المستوى له بعد 2، والفضاء المألوف له بعد 3، أي أساس ما كان.",
        },
        {
          type: "proposition",
          items: [
            {
              fr: "\\(\\dim K^n = n\\) ; \\(\\dim M_{n,p}(K) = np\\) ; \\(\\dim K_n[X] = n + 1\\).",
              ar: "أبعاد الأفضية الأساسية: \\(K^n\\) بعدُه n، المصفوفات n×p بعدُها np، ومتعددات الحدود حتى الدرجة n بعدُها n+1.",
            },
            {
              fr: "Dans un espace de dimension n : toute famille libre a au plus n vecteurs, toute famille génératrice a au moins n vecteurs.",
              ar: "في الفضاء ذي البعد n: العائلة الحرة لا تتجاوز n عنصراً، والمولّدة لا تقل عن n.",
            },
            {
              fr: "Dans un espace de dimension n, une famille libre de n vecteurs est automatiquement une base (de même : toute famille génératrice de n vecteurs).",
              ar: "أهم اختصار للامتحان: عندما يساوي عدد العائلة البعد، يكفي التحقق من شرط واحد فقط (الحرّية <b>أو</b> التوليد) ليكون الأساس محققاً بالكامل.",
            },
          ],
        },
        {
          type: "exemple",
          fr: "\\(\\dim K_2[X] = 3\\) : la famille \\((1, X, X^2)\\) a 3 vecteurs et est une base. La famille \\((1, X)\\) (2 vecteurs) ne peut donc pas engendrer \\(K_2[X]\\), et la famille \\((1, X, X^2, X^2 + 1)\\) (4 vecteurs) ne peut pas être libre.",
          ar: "عدّ العناصر قبل أي حساب: إذا كان عدد العائلة أكبر من البعد فالحرّية مرفوضة مسبقاً، وإذا كان أصغر فالتوليد مرفوض مسبقاً.",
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
              fr: "Base = libre + génératrice. En dimension connue, un seul des deux suffit si le nombre de vecteurs est correct.",
              ar: "الأساس = الحرّية + التوليد، وعدد العناصر المناسب قد يغنيك عن شرط كامل.",
            },
            {
              fr: "Les coordonnées dépendent de la base choisie : précisez toujours « dans la base ... » dans vos réponses.",
              ar: "لا تكتب إحداثيات أبداً دون ذكر الأساس — المصحح يقتص عليها.",
            },
            {
              fr: "\\(\\dim K_n[X] = n+1\\) (et pas n !) : erreur de comptage fréquente en QCM.",
              ar: "خطأ شهير: بعد \\(K_n[X]\\) هو n+1 وليس n — لأن الثابت يُحسب أيضاً.",
            },
          ],
        },
        {
          type: "attention",
          fr: "Section suivante : Sommes directes et sous-espaces supplémentaires.",
          ar: "الفقرة الموالية: المجاميع المباشرة والمكملات — آخر فقرة من الشابتر 3.",
        },
      ],
    },
  ],
};
