/* ==========================================================================
   content/chap2-fiche.js — فشيت مراجعة الشابتر 2
   Chapitre 2 — Polynômes et fractions rationnelles
   --------------------------------------------------------------------------
   المصدر الوحيد للمحتوى: درس المقرر الرسمي (72 شريحة، ،
    — MSD-14/GP-14/GI-14/GC-14، chap2_AU24-25.pdf) وبالترتيب
   نفسه لفقراته الأربع كما في js/data.js.
   كل بند منقول حرفياً من الشريحة المذكورة (ش = رقم الشريحة، § = رقم الفقرة
   في ملخص الشابتر المرفق للموقع) — لم يُخترع أي نص نظري، وكل مثال عددي
   مُتحقق منه بالحساب قبل إدراجه. الشكل نفسه المستعمل في chap1-fiche.js.
   ========================================================================== */

window.FICHE_CONTENT = {
  chap: "chap2",

  titleFr: "Fiche de révision — Chapitre 2",
  titleAr: "ملخص الشابتر الثاني: كثيرات الحدود والكسور النسبية",

  groups: [

    /* ================= 1. Polynômes à une indéterminée ================= */
    {
      sec: "polynomes",
      fr: "1. Polynômes à une indéterminée",
      ar: "كثيرات الحدود بمتغير واحد",
      items: [
        {
          t: "definition",
          fr: "<b>Polynôme.</b> Dans tout ce qui suit, \\(K\\) désigne le corps \\(\\mathbb{R}\\) ou \\(\\mathbb{C}\\). Un polynôme de \\(K[X]\\) est une suite presque nulle \\((a_k)_{k \\in \\mathbb{N}}\\) : tous les coefficients sont nuls à partir d'un certain rang ; \\(a_k\\) est le coefficient de degré \\(k\\). Deux polynômes sont égaux si, et seulement si, ils ont les mêmes coefficients.",
          ar: "في كل ما يلي \\(K\\) يعني \\(\\mathbb{R}\\) أو \\(\\mathbb{C}\\). كثيرة الحدود متتالية «شبه معدومة» من المعاملات، والتساوي بين الكثيرتين تساوي المعاملات حداً حداً. (ش 3 · §1.1)"
        },
        {
          t: "definition",
          fr: "<b>Degré.</b> Pour \\(P \\neq 0\\) : \\(\\deg(P) = \\max\\{k \\in \\mathbb{N} \\mid a_k \\neq 0\\}\\). Le coefficient \\(a_{\\deg P}\\) est le coefficient dominant ; s'il vaut \\(1\\), \\(P\\) est unitaire. Par convention : \\(\\deg(0) = -\\infty\\).",
          ar: "الدرجة أكبر رتبة يوجد فيها معامل غير معدوم ومعاملها هو «المسيطر»؛ وإن كان 1 فالكثيرة مونيكية. المعدومة درجتها \\(-\\infty\\) بالاصطلاح. (ش 4 · §1.2)"
        },
        {
          t: "proposition",
          fr: "<b>Degrés d'une somme et d'un produit.</b> \\(\\deg(P+Q) \\leq \\max\\{\\deg P, \\deg Q\\}\\), avec égalité si \\(\\deg P \\neq \\deg Q\\). Toujours : \\(\\deg(PQ) = \\deg P + \\deg Q\\) et, pour \\(\\lambda \\neq 0\\), \\(\\deg(\\lambda P) = \\deg P\\).",
          ar: "درجة المجموع لا تتعدى الأكبر (وتساويه إذا اختلفت الدرجتان)، ودرجة الجداء مجموع الدرجتين دائماً. (ش 10 · §1.2)"
        },
        {
          t: "theoreme",
          fr: "<b>Intégrité de \\(K[X]\\).</b> \\(PQ = 0 \\Rightarrow P = 0\\) ou \\(Q = 0\\) ; on peut donc simplifier par un polynôme non nul : \\(PQ = PR\\) et \\(P \\neq 0 \\Rightarrow Q = R\\). Les éléments inversibles de \\(K[X]\\) sont les polynômes de degré 0 (constantes non nulles).",
          ar: "جداء معدوم يقتضي أحد العاملين معدوماً، فيجوز الاختصار بغير المعدوم؛ والقابلون للعكس الثوابت غير المعدومة فقط — ولهذا \\(K[X]\\) ليس جسماً. (ش 11 · §1.3)"
        },
        {
          t: "attention",
          fr: "L'indéterminée \\(X\\) n'est pas un nombre et n'a pas de valeur : on n'écrira JAMAIS « en posant \\(X = \\cdots\\) ». Ne pas confondre l'indéterminée \\(X\\) avec l'inconnue \\(x\\), ni le polynôme \\(P\\) avec sa fonction polynomiale \\(\\tilde P\\).",
          ar: "\\(X\\) رمز لا قيمة له: لا يُصرّح أبداً بـ«وضع قيمة» له، ولا يُخلط بينه وبين المجهول \\(x\\)، ولا بين الكثيرة ودالتها المتعددة الحدود. (ش 8-9 · §1.1)"
        },
        {
          t: "definition",
          fr: "<b>Composition et évaluation.</b> \\(P \\circ Q = P(Q)\\) s'obtient en remplaçant chaque \\(X^k\\) par \\(Q^k\\) ; si \\(\\deg Q \\geq 1\\) : \\(\\deg(P \\circ Q) = \\deg P \\times \\deg Q\\). Évaluer \\(P\\) en \\(\\lambda\\) c'est calculer \\(P(\\lambda) = \\sum_k a_k \\lambda^k\\) ; \\(\\tilde P : x \\mapsto P(x)\\) est la fonction polynomiale associée à \\(P\\).",
          ar: "التركيب تعويض \\(Q\\) مكان \\(X\\) ودرجته جداء الدرجتين (بشرط \\(\\deg Q \\geq 1\\))؛ والتقييم حساب \\(P(\\lambda)\\) والقيمة \\(P(\\lambda)\\) عدد. (ش 12-13 · §1.4-1.5)"
        },
        {
          t: "theoreme",
          fr: "<b>Identification polynôme / fonction polynomiale.</b> Sur \\(K = \\mathbb{R}\\) ou \\(\\mathbb{C}\\) (corps infini) : si \\(\\tilde P = \\tilde Q\\) alors \\(P = Q\\). Sur un corps fini c'est faux : dans \\(\\mathbb{Z}/2\\mathbb{Z}\\), les polynômes \\(X^3+X\\) et \\(X^2+X\\) sont distincts mais donnent la même fonction.",
          ar: "على جسم لانهائي تساوي الدالتين يكافئ تساوي الكثيرتين؛ وعلى \\(\\mathbb{Z}/2\\mathbb{Z}\\) تنكسر المساواة كما في مثال الدرس. (ش 32-33 · §1.5 و§1.11)"
        },
        {
          t: "definition",
          fr: "<b>Dérivation.</b> Si \\(P = \\sum_k a_k X^k\\) alors \\(P' = \\sum_{k \\geq 1} k\\, a_k X^{k-1}\\) (et \\(P' = 0\\) si \\(\\deg P \\leq 0\\)). On définit de même les dérivées successives \\(P^{(n)}\\) par \\(P^{(n+1)} = (P^{(n)})'\\).",
          ar: "الاشتقاق حداً حداً بالقاعدة \\(k a_k X^{k-1}\\)، والمشتقات المتتالية تُعرَّف بالتكرار. (ش 14 · §1.6)"
        },
        {
          t: "theoreme",
          fr: "<b>Règles de dérivation.</b> \\(\\deg(P^{(n)}) = \\deg P - n\\) si \\(n \\leq \\deg P\\), sinon \\(P^{(n)} = 0\\) ; \\((P+Q)^{(n)} = P^{(n)} + Q^{(n)}\\) ; \\((PQ)' = P'Q + PQ'\\) et formule de Leibniz : \\((PQ)^{(n)} = \\sum_{k=0}^{n} \\binom{n}{k} P^{(k)} Q^{(n-k)}\\) ; \\((P \\circ Q)' = Q' \\times (P' \\circ Q)\\).",
          ar: "درجة المشتقة \\(n\\)-ية \\(\\deg P - n\\) وإلا فمعدومة، والمجموع حدّ بحد، والجداء بقاعدة لايبنتس، والتركيب بقاعدة السلسلة. (ش 15 · §1.6)"
        },
        {
          t: "proposition",
          fr: "<b>Formule de Taylor.</b> Pour tous \\(n \\in \\mathbb{N}\\), \\(P \\in K_n[X]\\) et \\(\\lambda \\in K\\) : \\(\\displaystyle P(X) = \\sum_{k=0}^{n} \\frac{P^{(k)}(\\lambda)}{k!}\\,(X-\\lambda)^k\\).",
          ar: "كل كثيرة تُعاد كتابتها حول \\(\\lambda\\) بمشتقاتها عند هذه النقطة — مفيدة جداً لقراءة التعّدد حول نقطة. (ش 16 · §1.7)"
        },
        {
          t: "definition",
          fr: "<b>Divisibilité.</b> \\(A \\mid B \\Leftrightarrow \\exists\\, C \\in K[X],\\ B = AC\\). Si \\(A, B\\) sont non nuls et \\(A \\mid B\\) alors \\(\\deg A \\leq \\deg B\\). La relation est réflexive et transitive ; \\(A \\mid B\\) et \\(B \\mid A \\Leftrightarrow \\exists\\, \\lambda \\in K^*,\\ A = \\lambda B\\) (polynômes associés). Si \\(D \\mid A\\) et \\(D \\mid B\\) alors \\(D \\mid (AU+BV)\\) ; si \\(A \\mid B\\) et \\(C \\mid D\\) alors \\(AC \\mid BD\\) (en particulier \\(A^k \\mid B^k\\)).",
          ar: "القسمة: \\(A\\) قاسم لـ\\(B\\) إن وُجدت \\(C\\) بحيث \\(B = AC\\)؛ وقاسم غير معدوم لا يتعدى درجته درجة المقسوم، والعلاقة انعكاسية ومتعدية، والمتقايستان تختلفان بثابت غير معدوم. (ش 17-18 · §1.8)"
        },
        {
          t: "theoreme",
          fr: "<b>Division euclidienne.</b> Pour \\(B \\neq 0\\), il existe un unique couple \\((Q, R)\\) tel que \\(A = BQ + R\\) et \\(\\deg R < \\deg B\\) (quotient et reste). Conséquence : \\(B \\mid A\\) si, et seulement si, le reste de la division de \\(A\\) par \\(B\\) est nul. Cas fondamental : le reste de la division de \\(P\\) par \\(X - \\lambda\\) est \\(P(\\lambda)\\).",
          ar: "القسمة الإقليدية موجودة وفريدة، وكون \\(B\\) قاسماً يعادل انعدام الباقي؛ وباقي القسمة على \\(X-\\lambda\\) هو قيمة الكثيرة عند \\(\\lambda\\). (ش 19-20 · §1.9)"
        },
        {
          t: "theoreme",
          fr: "<b>PGCD et relation de Bézout.</b> Le PGCD de \\(A\\) et \\(B\\) (non tous les deux nuls) est leur diviseur commun de plus grand degré ; il est unique sous forme unitaire, noté \\(A \\wedge B\\), et les diviseurs communs de \\(A\\) et \\(B\\) sont exactement les diviseurs de \\(A \\wedge B\\). Il existe \\(U, V \\in K[X]\\) tels que \\(A \\wedge B = AU + BV\\).",
          ar: "القاسم المشترك الأكبر أعلى درجة، وفريد بصيغة مونيكية، وكل قاسم مشترك يقسمه؛ ويُكتب تركيباً خطياً (علاقة بيزو). (ش 21-22 · §1.10)"
        },
        {
          t: "definition",
          fr: "<b>Premiers entre eux.</b> \\(A\\) et \\(B\\) sont premiers entre eux lorsque \\(A \\wedge B = 1\\). Exemple du cours : \\((X-a) \\wedge (X-b) = 1 \\Leftrightarrow a \\neq b\\). Identité de Bézout : \\(A \\wedge B = 1 \\Leftrightarrow \\exists\\, (U, V),\\ AU + BV = 1\\) — et les polynômes \\(U, V\\) ne sont pas uniques. Si \\(D = A \\wedge B\\), il existe \\(A_1, B_1\\) tels que \\(A = DA_1\\), \\(B = DB_1\\) avec \\(A_1 \\wedge B_1 = 1\\).",
          ar: "الأولية فيما بينهما تعني أن القاسم المشترك الأكبر ثابت؛ وبيزو \\(AU+BV=1\\) تكافئها، والمعاملان ليسا فريدين؛ وإخراج القاسم المشترك يترك عاملين أوليين بينهما. (ش 23-24 · §1.10)"
        },
        {
          t: "proposition",
          fr: "<b>Stabilité de la copremiérité.</b> \\(A \\wedge B = 1\\) et \\(A \\wedge C = 1\\) équivalent à \\(A \\wedge (BC) = 1\\). En particulier, si \\(A \\wedge B = 1\\) alors \\(A^n \\wedge B^m = 1\\) pour tous \\(n, m \\in \\mathbb{N}\\).",
          ar: "كون \\(A\\) أولياً مع كل عامل يكافئ كونه أولياً مع الجداء، ومنه الأولية مع القوى. (ش 24-25 · §1.10)"
        },
        {
          t: "theoreme",
          fr: "<b>Théorème de Gauss.</b> Si \\(A \\wedge B = 1\\) et \\(A \\mid BC\\), alors \\(A \\mid C\\). Lemme : si \\(A_1 \\wedge A_2 = 1\\), \\(A_1 \\mid B\\) et \\(A_2 \\mid B\\), alors \\(A_1 A_2 \\mid B\\) — et le résultat se généralise à \\(m\\) polynômes premiers deux à deux.",
          ar: "الأولي مع أحد العاملين والقاسم لجدائهما يقسم العامل الآخر؛ وإن قاسما أوليان بينهما مقسوماً فجداؤهما يقسمه. (ش 26-27 · §1.10)"
        },
        {
          t: "theoreme",
          fr: "<b>Racines d'un polynôme.</b> \\(\\lambda\\) est racine de \\(P\\) si, et seulement si, \\((X-\\lambda) \\mid P\\). Si \\(a_1, \\dots, a_m\\) sont des racines deux à deux distinctes de \\(P\\), alors \\((X-a_1)\\cdots(X-a_m) \\mid P\\). Tout polynôme non nul admet au plus \\(\\deg P\\) racines distinctes dans \\(K\\), et le seul polynôme admettant une infinité de racines est le polynôme nul.",
          ar: "\\(\\lambda\\) جذر يعادل قابلية \\(X-\\lambda\\) للقسمة؛ والجذور المتباينة اثنان اثنين ينتج قواسمها جداءً قاسماً؛ وعدد الجذور المتباينة لا يتعدى الدرجة، وما له جذور لا نهائية هو المعدوم فقط. (ش 28-30 · §1.11)"
        },
        {
          t: "remarque",
          fr: "<b>Technique utile.</b> On démontre souvent qu'un polynôme \\(P\\) est nul : soit en exhibant \\(n+1\\) racines alors que \\(\\deg P \\leq n\\), soit en exhibant une infinité de racines de \\(P\\).",
          ar: "لإثبات انعدام كثيرة: اعرض \\(n+1\\) جذوراً عندما تكون درجتها \\(\\leq n\\)، أو عدداً لا نهائياً من الجذور. (ش 31 · §1.11)"
        },
        {
          t: "theoreme",
          fr: "<b>Multiplicité d'une racine.</b> La multiplicité de \\(\\lambda\\) dans \\(P \\neq 0\\) est le plus grand \\(m\\) tel que \\((X-\\lambda)^m \\mid P\\), caractérisé par \\(P = (X-\\lambda)^m Q\\) avec \\(Q(\\lambda) \\neq 0\\) (simple si \\(m=1\\), double si \\(m=2\\)) ; elle est \\(\\leq \\deg P\\). Calcul par les dérivées successives : \\(\\lambda\\) est de multiplicité \\(m\\) si et seulement si \\(P^{(i)}(\\lambda) = 0\\) pour tout \\(i < m\\) mais \\(P^{(m)}(\\lambda) \\neq 0\\). Pour \\(P \\in \\mathbb{R}[X]\\), \\(\\lambda\\) et \\(\\bar\\lambda\\) ont la même multiplicité.",
          ar: "التعّدد أكبر قوة لـ\\(X-\\lambda\\) القاسمة للكثيرة، ويُحسب بالمشتقات المتتالية عند الجذر؛ وفي الكثيرات الحقيقية يتساوى تعّدد الجذر العقدي وتعّدد مرافقه. (ش 34-37 · §1.12)"
        },
        {
          t: "theoreme",
          fr: "<b>Factorisation « par les racines ».</b> Si \\(\\lambda_1, \\dots, \\lambda_r\\) sont les racines distinctes de \\(P \\neq 0\\), de multiplicités \\(m_1, \\dots, m_r\\), alors \\(\\prod_{k=1}^{r} (X-\\lambda_k)^{m_k} \\mid P\\) et \\(\\sum_{k=1}^{r} m_k \\leq \\deg P\\). Exemple du cours : \\((X-1)(X+1)^2(X-2)^3\\) possède 3 racines distinctes et 6 racines comptées avec leur ordre de multiplicité.",
          ar: "جداء قواسم الجذور المتباينة بقواها يقسم الكثيرة ومجموع التعّددات لا يتعدى الدرجة؛ وفي المثال: 3 جذور متمايزة و6 بعد العدّ بالتعّدد. (ش 38-39 · §1.12)"
        },
        {
          t: "methode",
          fr: "<b>Montrer une divisibilité par \\((X-a)^m\\).</b> Il suffit de prouver \\(P(a) = P'(a) = \\cdots = P^{(m-1)}(a) = 0\\). Exemple du cours (avec solution) : \\(P = aX^{n+1} + bX^n + 1\\) est divisible par \\((X-1)^2\\) si et seulement si \\(a = n\\) et \\(b = -1 - n\\).",
          ar: "يكفي انعدام القيمة والمشتقات حتى الرتبة \\(m-1\\) عند \\(a\\)؛ ومثال الدرس المحلول يعطي \\(a = n\\) و\\(b = -1-n\\). (ش 40-41 · §1.12)"
        },
        {
          t: "theoreme",
          fr: "<b>Théorème de d'Alembert-Gauss et polynômes scindés.</b> Tout polynôme non constant de \\(\\mathbb{C}[X]\\) possède au moins une racine dans \\(\\mathbb{C}\\) (\\(\\mathbb{C}\\) est algébriquement clos) ; corollaire : \\(P = A\\prod_{k=1}^{n}(X-\\lambda_k)\\). \\(P\\) est scindé sur \\(K\\) lorsqu'il s'écrit \\(A\\prod_{k=1}^{r}(X-\\lambda_k)^{m_k}\\) : tout polynôme non constant de \\(\\mathbb{C}[X]\\) est donc scindé sur \\(\\mathbb{C}\\).",
          ar: "كل كثيرة غير ثابتة على \\(\\mathbb{C}\\) لها جذر على الأقل، فتتحلل كلياً؛ والمنشقة هي التي تُكتب جداء عوامل من الدرجة الأولى بقواها — وهو حاصل كل كثيرة غير ثابتة على \\(\\mathbb{C}\\). (ش 42-44 · §1.13)"
        },
        {
          t: "proposition",
          fr: "<b>Critère de divisibilité dans \\(\\mathbb{C}[X]\\).</b> \\(P\\) est divisible par \\(Q \\neq 0\\) si, et seulement si, pour chaque racine \\(\\alpha_k\\) de \\(Q\\) (de multiplicité \\(r_k\\)), \\(\\alpha_k\\) est racine de \\(P\\) de multiplicité au moins \\(r_k\\).",
          ar: "القسمة على \\(Q\\) تتحقق متى كان كل جذر من جذورها جذراً لـ\\(P\\) بتعلّدد لا يقل عن تعّدده فيها. (ش 45 · §1.13)"
        },
      ],
    },

    /* ================= 2. Factorisation irréductible ================= */
    {
      sec: "factorisation",
      fr: "2. Factorisation irréductible sur ℝ ou ℂ",
      ar: "التحليل إلى عوامل لا تقبل التحليل",
      items: [
        {
          t: "definition",
          fr: "<b>Polynôme irréductible.</b> \\(P \\in K[X]\\) est irréductible sur \\(K\\) si \\(P\\) n'est PAS constant et si ses seuls diviseurs dans \\(K[X]\\) sont les polynômes constants (non nuls) et les polynômes associés \\(\\lambda P\\), \\(\\lambda \\in K^*\\).",
          ar: "لا تقبل التحليل: غير ثابتة، وقواسمها الوحيدة الثوابت غير المعدومة ومرافقاتها \\(\\lambda P\\) — دور الأعداد الأولى في \\(\\mathbb{Z}\\). (ش 46 · §2.1)"
        },
        {
          t: "proposition",
          fr: "<b>Classification.</b> Les polynômes irréductibles de \\(\\mathbb{C}[X]\\) sont les polynômes de degré 1. Ceux de \\(\\mathbb{R}[X]\\) sont les polynômes de degré 1 et les polynômes de degré 2 à discriminant strictement négatif (sans racine réelle).",
          ar: "على \\(\\mathbb{C}\\): عوامل من الدرجة الأولى فقط؛ وعلى \\(\\mathbb{R}\\): الدرجة الأولى والثوابت التربيعية ذات مميز سالب قطعاً (بلا جذر حقيقي). (ش 47 · §2.1)"
        },
        {
          t: "theoreme",
          fr: "<b>Existence et unicité.</b> Tout polynôme non constant de \\(K[X]\\) est produit de polynômes irréductibles, et cette décomposition est unique à l'ordre près des facteurs : \\(P = A\\prod_{k=1}^{r} P_k^{m_k}\\) avec \\(P_k\\) unitaires, irréductibles, deux à deux distincts. Dans \\(\\mathbb{R}[X]\\) : \\(P = A\\prod_{k=1}^{r}(X-a_k)^{n_k}\\prod_{j=1}^{s}(X^2 + b_jX + c_j)^{m_j}\\) avec \\(b_j^2 - 4c_j < 0\\).",
          ar: "كل كثيرة غير ثابتة تتحلل إلى عوامل لا تقبل التحليل، وتحليلها فريد ترتيباً (مع تبديل العوامل)؛ وعلى \\(\\mathbb{R}\\) تظهر عوامل تربيعية بمميز سالب. (ش 48-49 · §2.2)"
        },
        {
          t: "methode",
          fr: "<b>En pratique : factoriser dans \\(\\mathbb{R}[X]\\) via \\(\\mathbb{C}[X]\\).</b> On factorise dans \\(\\mathbb{C}[X]\\) puis on regroupe les conjugués : \\((X-b)(X-\\bar b) = X^2 - 2\\operatorname{Re}(b)X + |b|^2\\). Exemples du cours : \\(X^n - 1 = \\prod_{k=0}^{n-1}\\left(X - e^{2ik\\pi/n}\\right)\\) ; \\(X^{n-1} + \\cdots + X + 1 = \\prod_{k=1}^{n-1}\\left(X - e^{2ik\\pi/n}\\right)\\) ; \\(X^5 + 1 = (X+1)\\left(X^2 - 2X\\cos\\tfrac{\\pi}{5} + 1\\right)\\left(X^2 - 2X\\cos\\tfrac{3\\pi}{5} + 1\\right)\\).",
          ar: "التحليل الحقيقي يمر بالعقدي: حلّل ثم اجمع المرافقين في عامل تربيعي حقيقي؛ وأمثلة الدرس المحلولة تشمل \\(X^n-1\\) و\\(X^5+1\\). (ش 50-53 · §2.3)"
        },
      ],
    },

    /* ================= 3. Fractions rationnelles ================= */
    {
      sec: "fractions",
      fr: "3. Fractions rationnelles",
      ar: "الكسور النسبية",
      items: [
        {
          t: "definition",
          fr: "<b>Le corps \\(K(X)\\).</b> Une fraction rationnelle est une classe du couple \\((P, Q)\\), \\(Q \\neq 0\\), pour la relation \\((P,Q)R(P_1,Q_1) \\Leftrightarrow PQ_1 = P_1Q\\) ; on écrit \\(F = \\dfrac{P}{Q}\\) : \\(P\\) est le numérateur et \\(Q\\) le dénominateur. Somme et produit : \\((P,Q)+(P_1,Q_1) = (PQ_1 + P_1Q,\\ QQ_1)\\) et \\((P,Q)\\cdot(P_1,Q_1) = (PP_1,\\ QQ_1)\\).",
          ar: "\\(K(X)\\) جسم الكسور النسبية: زوج (بسط، مقام غير معدوم) مع عدل \\(PQ_1 = P_1Q\\)، والجمع والضرب كالكسور العددية. (ش 54-55 · §3.1)"
        },
        {
          t: "definition",
          fr: "<b>Forme irréductible, racines et pôles.</b> La forme irréductible de \\(F\\) est \\(F = \\dfrac{P}{Q}\\) avec \\(P\\) et \\(Q\\) premiers entre eux (toujours possible, unique à un scalaire non nul près). Les racines de \\(F\\) sont celles de \\(P\\), les pôles celles de \\(Q\\), avec leurs multiplicités ; pour \\(\\alpha\\) hors des pôles, \\(F(\\alpha) = \\dfrac{P(\\alpha)}{Q(\\alpha)}\\). Un même \\(a\\) ne peut pas être à la fois racine et pôle.",
          ar: "الصورة اللاقابلة للتحليل بسط ومقام أوليان فيما بينهما؛ وجذور الكسر جذور البسط وأقطابه جذور المقام بتعلّدد كل منهما، ولا يجتمع الجذر والقطب في نقطة واحدة. (ش 56-58 · §3.2)"
        },
        {
          t: "erreur",
          fr: "<b>À éviter.</b> Les racines et les pôles se lisent UNIQUEMENT sur une forme irréductible : \\(F = \\dfrac{X^3-1}{X^2-1}\\) n'admet \\(1\\) ni comme racine ni comme pôle, car après simplification \\(F = \\dfrac{X^2+X+1}{X+1}\\).",
          ar: "لا تقرأ الجذور والأقطاب إلا من الصورة اللاقابلة للتحليل: في المثال يبدو 1 جذرَا ظاهرياً لكنه يزول بالاختصار. (ش 58 · §3.2)"
        },
        {
          t: "proposition",
          fr: "<b>Partie entière.</b> Toute fraction \\(F\\) s'écrit de façon unique \\(F = E + F_1\\) avec \\(E \\in K[X]\\) (partie entière) et \\(\\deg F_1 < 0\\) ; \\(E\\) est le quotient de la division euclidienne du numérateur par le dénominateur. Exemples du cours : si \\(\\deg F < 0\\), \\(E = 0\\) ; la partie entière de \\(\\dfrac{X^5}{(X^2+X+1)^2}\\) est \\(X - 2\\).",
          ar: "الجزء الصحيح فريد وهو خارج قسمة البسط على المقام؛ وإن كانت درجة الكسر سالبة فالجزء الصحيح معدوم؛ ومثال الدرس يعطي \\(X-2\\). (ش 59-60 · §3.3)"
        },
        {
          t: "theoreme",
          fr: "<b>Décomposition en éléments simples.</b> Sur \\(\\mathbb{C}\\) : \\(F = E + \\sum_{i=1}^{n}\\sum_{j=1}^{r_i} \\dfrac{\\lambda_{i,j}}{(X-a_i)^j}\\) — partie entière + parties polaires associées aux pôles \\(a_i\\). Sur \\(\\mathbb{R}\\) s'ajoutent les éléments simples de deuxième espèce \\(\\dfrac{u_jX + v_j}{(X^2+b_jX+c_j)^k}\\) avec \\(b_j^2 - 4c_j < 0\\) (les \\(\\dfrac{\\lambda_{i,j}}{(X-a_i)^j}\\) sont de première espèce). Pôles non réels simples : regrouper les parties polaires conjuguées de la décomposition sur \\(\\mathbb{C}\\).",
          ar: "على \\(\\mathbb{C}\\): جزء صحيح وأجزاء قطبية من النوع الأول؛ وعلى \\(\\mathbb{R}\\) تضاف أجزاء النوع الثاني المرافقة للأقطاب غير الحقيقية، وتُستخرج من تجميع الأزواج المرافقة. (ش 61-63 · §3.4)"
        },
        {
          t: "astuce",
          fr: "<b>Exemple du cours (résolu).</b> \\(F = \\dfrac{1}{(X^2+1)(X^2+X+1)}\\) : pôles simples \\(i, -i, j, j^2\\) ; sur \\(\\mathbb{C}\\) on trouve \\(\\alpha = -\\tfrac{1}{2}\\) et \\(\\beta = \\tfrac{1-j}{3}\\), puis en regroupant les termes conjugués : \\(F = -\\dfrac{X}{X^2+1} + \\dfrac{X+1}{X^2+X+1}\\).",
          ar: "مثال الدرس محلول بالكامل: يُحسب كل معامل بالتعويض عند القطب، ثم تُجمَع الأزواج المرافقة فتظهر الصورة الحقيقية للتحليل. (ش 64-67 · §3.4)"
        },
      ],
    },

    /* ================= 4. Annexe ================= */
    {
      sec: "annexe",
      fr: "4. Annexe — Racines n-ièmes et nombre j",
      ar: "ملحق: الجذور النية والعدد j",
      items: [
        {
          t: "definition",
          fr: "<b>Racines n-ièmes de l'unité.</b> Une racine n-ième de \\(z\\) est un complexe \\(\\zeta\\) tel que \\(z = \\zeta^n\\). Celles de \\(1\\) forment \\(U_n = \\left\\{\\, e^{2ik\\pi/n} \\mid k \\in \\{0, 1, \\dots, n-1\\} \\,\\right\\}\\) : \\(n\\) racines simples, régulièrement espacées sur le cercle unité.",
          ar: "الجذر الني لعدد \\(z\\) هو عدد يرفعه الأس \\(n\\) إليه؛ وجذور الوحدة \\(n\\) عدداً منتظمة على دائرة الوحدة بالشكل \\(e^{2ik\\pi/n}\\). (ش 68-69 · §4.1)"
        },
        {
          t: "definition",
          fr: "<b>Le nombre \\(j\\).</b> \\(j = e^{2i\\pi/3} = -\\tfrac{1}{2} + i\\tfrac{\\sqrt{3}}{2}\\). Alors : \\(j^3 = 1\\), \\(\\bar j = j^2\\), \\(1 + j + j^2 = 0\\), et pour tout \\(z \\in \\mathbb{C}\\) : \\(z^2 + z + 1 = (z - j)(z - \\bar j)\\).",
          ar: "العدد \\(j\\) جذر تكعيبي غير حقيقي للوحدة، ومرافقه \\(j^2\\) ومجموعه معه ومع الوحدة معدوم، ومنه تحليل \\(z^2+z+1\\). (ش 70 · §4.2)"
        },
        {
          t: "theoreme",
          fr: "<b>Description générale des racines n-ièmes.</b> La seule racine n-ième de \\(0\\) est \\(0\\). Tout \\(z = r\\,e^{i\\theta} \\in \\mathbb{C}^*\\) (avec \\(r > 0\\)) possède exactement \\(n\\) racines n-ièmes : \\(\\sqrt[n]{r}\\, e^{i\\left(\\frac{\\theta}{n} + \\frac{2k\\pi}{n}\\right)}\\), pour \\(k \\in \\{0, 1, \\dots, n-1\\}\\).",
          ar: "المعدوم له جذر ني وحيد هو المعدوم؛ وأي عدد عقدي غير معدوم له بالضبط \\(n\\) جذور نية بهذا الشكل العام. (ش 71 · §4.2)"
        },
      ],
    },

  ],
};
