/* ==========================================================================
   content/chap3-familles.js — Chapitre 3 : Espaces vectoriels
   Section : Familles libres et génératrices / العائلات الحرة والمولّدة
   --------------------------------------------------------------------------
   المحتوى النظري منقول حرفياً من ملف الدرس:
   MSD-14 GP-14 GI-14 GC-14 chap3 (FST Errachidia)
   الشرح بالعربية المبسطة منفصل عن النص الفرنسي (بدون خلط في نفس الجملة).
   الشابتر يبقى مقفولاً برمز (config.js) — slides.js يحجب المحتوى كلياً
   حتى إدخال الرمز الصحيح، من الرابط المباشر أيضاً.
   ========================================================================== */

window.SECTION_CONTENT = {
  chap: "chap3",
  sec:  "familles",

  slides: [

    /* ---------- الشريحة 1 : العائلة المولّدة ---------- */
    {
      title: "Combinaisons linéaires et familles génératrices",
      titleAr: "التركيبات الخطية والعائلات المولّدة",
      blocks: [
        {
          type: "definition",
          fr: "Une famille \\(\\\\(v_1, \\dots, v_n\\\\)\\) de vecteurs de E est <b>génératrice</b> de E si tout vecteur de E s'écrit comme combinaison linéaire de \\(v_1, \\dots, v_n\\) : <br>\\(\\forall w \\in E,\\ \\exists \\lambda_1, \\dots, \\lambda_n \\in K,\\ w = \\lambda_1 v_1 + \\dots + \\lambda_n v_n\\).",
          ar: "العائلة المولّدة تعني: كل متجه في الفضاء يمكن الحصول عليه من هذه العائلة بواسطة تركيبة خطية ما.",
        },
        {
          type: "exemple",
          items: [
            {
              fr: "\\(((1,0,0), (0,1,0), (0,0,1))\\) est génératrice de \\(\\mathbb{R}^3\\) : \\(\\(x, y, z\\) = x(1,0,0) + y(0,1,0) + z(0,0,1)\\).",
              ar: "العائلة الأساسية (الكانونية) تولّد \\(\\mathbb{R}^3\\) والمعاملات هي الإحداثيات.",
            },
            {
              fr: "\\(\\(1, X, X^2\\)\\) est génératrice de \\(K_2[X]\\) : tout polynôme \\(a + bX + cX^2\\) s'écrit avec les coefficients a, b, c.",
              ar: "في متعددات الحدود، القوى المتتالية \\(1, X, X^2\\) تولّد \\(K_2[X]\\).",
            },
          ],
        },
        {
          type: "methode",
          fr: "Pour montrer qu'une famille est génératrice : on prend un vecteur w quelconque de E (générique), on écrit w = Σ λi vi, et on montre que le système des λi a au moins une solution (on peut les calculer).",
          ar: "الطريقة: اكتب المتجه العام كتركيبة خطية واحسب المعاملات — إن وجدت حلّاً للمعاملات فالعائلة مولّدة.",
        },
      ],
    },

    /* ---------- الشريحة 2 : العائلة الحرة ---------- */
    {
      title: "Famille libre",
      titleAr: "العائلة الحرة",
      blocks: [
        {
          type: "definition",
          fr: "La famille \\(\\\\(v_1, \\dots, v_n\\\\)\\) est <b>libre</b> si la seule combinaison linéaire qui donne le vecteur nul est la combinaison triviale : <br>\\(\\lambda_1 v_1 + \\dots + \\lambda_n v_n = 0 \\ \\Rightarrow\\ \\lambda_1 = \\lambda_2 = \\dots = \\lambda_n = 0\\). <br>Si des coefficients non tous nuls donnent \\(0\\), la famille est dite <b>liée</b>.",
          ar: "العائلة الحرة: لا توجد طريقة «ذكية» لتجميع المتجهات فتعطي الصفر إلا بوضع كل المعاملات أصفاراً. إن وُجدت معاملات غير منعدمة تعطي الصفر فالعائلة مرتبطة (ليست حرة).",
        },
        {
          type: "exemple",
          fr: "\\(((1,0), (0,1))\\) est libre dans \\(\\mathbb{R}^2\\) : \\(\\lambda(1,0) + \\mu(0,1) = (\\lambda, \\mu) = (0,0)\\) impose \\(\\lambda = \\mu = 0\\). En revanche \\(((1,1), (2,2))\\) est liée car \\(2(1,1) - (2,2) = (0,0)\\) avec des coefficients non tous nuls.",
          ar: "المتجهان (1,1) و(2,2) أحدهما مضاعف الآخر — لذلك العائلة مرتبطة. القاعدة: متجهان مرتبطان إذا كان أحدهما مضاعفاً للآخر (مستقيمان على نفس المستقيم).",
        },
        {
          type: "proposition",
          items: [
            {
              fr: "Une famille qui contient le vecteur nul est toujours liée.",
              ar: "أي عائلة تحتوي المتجه الصفري مرتبطة تلقائياً (خذ معامله 1 وغيرها أصفاراً).",
            },
            {
              fr: "Deux vecteurs sont liés si et seulement si l'un est multiple de l'autre (colinéaires).",
              ar: "متجهان مرتبطان ⟺ أحدهما مضاعف للآخر.",
            },
            {
              fr: "Toute sous-famille d'une famille libre est libre ; toute sur-famille d'une famille génératrice (dans E) est génératrice.",
              ar: "الحرّية تنتقل للعائلات الجزئية، والتوليد ينتقل للعائلات الأكبر — خاصيتان تُستعملان كثيراً.",
            },
          ],
        },
      ],
    },

    /* ---------- الشريحة 3 : دراسة الحرّية عملياً ---------- */
    {
      title: "Méthode : étudier la liberté",
      titleAr: "طريقة دراسة استقلال العائلة",
      blocks: [
        {
          type: "methode",
          fr: "Pour étudier la liberté de \\(\\\\(v_1, \\dots, v_n\\\\)\\) dans \\(K^p\\) : <br>1) écrire \\(\\lambda_1 v_1 + \\dots + \\lambda_n v_n = 0\\) ; <br>2) identifier les coordonnées : cela donne un système linéaire homogène d'inconnues \\(\\lambda_1, \\dots, \\lambda_n\\) ; <br>3) conclure : famille libre si et seulement si la seule solution est \\(\\lambda_1 = \\dots = \\lambda_n = 0\\).",
          ar: "التحويل الكلاسيكي: مسألة حرّية العائلة ⟶ نظام خطي جبري معاملاته هي السكاليرات. سنستعمل لاحقاً (الشابتر 4) المحور والترتيب لحل هذا النظام بسرعة.",
        },
        {
          type: "exemple",
          fr: "Étudions \\(((1,1,0), (0,1,1), (1,2,1))\\) dans \\(\\mathbb{R}^3\\) : \\(\\lambda(1,1,0) + \\mu(0,1,1) + \\nu(1,2,1) = (\\lambda + \\nu,\\ \\lambda + \\mu + 2\\nu,\\ \\mu + \\nu)\\). Le système \\(\\lambda + \\nu = 0\\), \\(\\lambda + \\mu + 2\\nu = 0\\), \\(\\mu + \\nu = 0\\) admet la solution non triviale \\((\\lambda, \\mu, \\nu) = (-1, -1, 1)\\). La famille est donc <b>liée</b> : \\(-(1,1,0) - (0,1,1) + (1,2,1) = (0,0,0)\\).",
          ar: "لاحظ: وجدنا معاملات غير منعدمة تعطي الصفر، إذن العائلة مرتبطة. العلاقة \\( (1,2,1) = (1,1,0) + (0,1,1) \\ تظهر أن المتجه الثالث زائد.",
        },
        {
          type: "remarque",
          fr: "Pour trois vecteurs ou plus, le calcul par identification devient pénible : le pivot de Gauss (chapitre 4) est l'outil systématique pour ces questions.",
          ar: "من ثلاثة متجهات فصاعداً، لا تُجامل الحساب اليدوي — انتظر المحور (الشابتر 4) فهو الأداة النظامية.",
        },
      ],
    },

    /* ---------- الشريحة 4 : خلاصة الفقرة ---------- */
    {
      title: "À retenir",
      titleAr: "خلاصة الفقرة",
      blocks: [
        {
          type: "astuce",
          items: [
            {
              fr: "« Libre » = aucune relation non triviale donne 0 ; « génératrice » = tout le monde s'écrit avec elle. Les deux propriétés sont indépendantes.",
              ar: "الحرّية والتوليد شرطان مستقلان: قد تكون عائلة حرة غير مولّدة (قليلة العدد) أو مولّدة مرتبطة (كثيرة العدد).",
            },
            {
              fr: "Famille liée ⟹ un des vecteurs s'écrit au moins comme combinaison des autres (il est « superflu »).",
              ar: "العائلة المرتبطة تعني دائماً وجود متجه زائد يمكن الاستغناء عنه.",
            },
            {
              fr: "Vocabulaire pour l'examen : « la famille engendre E », « la famille est libre », « les vecteurs sont linéairement indépendants » — mêmes idées, formulations différentes.",
              ar: "تعوّد الصيغ الفرنسية المختلفة لنفس الفكرة، فهي كلها تظهر في الأسبوع المحضّر.",
            },
          ],
        },
        {
          type: "attention",
          fr: "Section suivante : Bases et dimension — quand une famille est à la fois libre et génératrice.",
          ar: "الفقرة الموالية: الأسس والبعد — عندما نجمع الشرطين معاً.",
        },
      ],
    },
  ],
};
