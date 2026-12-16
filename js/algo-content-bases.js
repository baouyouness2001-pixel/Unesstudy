/* ==========================================================================
   algo-content-bases.js — محتوى قسم «Les éléments de base d'un algorithme»
   المصدر الوحيد: ملخص PDF الرسمي + مقرر Prof Y. FARHAOUI (FST Errachidia).
   يُجمَّع في ALGO_COURSE.chapters[0] بواسطة js/algo-data.js — لا يُستعمل هنا وحده.
   لإضافة درس أو تمرين أو سؤال QCM أو بطاقة، يكفي نسخ أحد القوالب هنا.
   ========================================================================== */

"use strict";

window.ALGO_CONTENT_BASES = {
  lessons: [
    {
      id: "c1-l1",
      titleFr: "Problème, Algorithme & Compilateur",
      titleAr: "المسألة، الخوارزمية والمترجم",
      duration: "5 دقائق",
      source: "PDF Chap. I, pp. 2–8",
      defFr: "Un algorithme est une suite d'instructions, qui une fois exécutée correctement, conduit à un résultat donné. Un programme source est le premier résultat de la traduction d'un algorithme en un langage évolué. Un compilateur permet d'obtenir un programme exécutable (programme Objet) à partir d'un programme source.",
      syntaxFr: "Problème —(Analyse)→ Algorithme —(Traduction)→ Programme —(Exécution avec Données)→ Résultat",
      arExplain: "لحل أي مسألة بالحاسوب نمرّ بثلاث مراحل: التحليل (فهم المسألة)، ثم كتابة الخوارزمية (خطوات منطقية واضحة بلغة وصفية)، ثم البرمجة (ترجمتها للغة يفهمها الحاسوب). المترجم (Compilateur) يحوّل الكود المصدري إلى برنامج قابل للتنفيذ (Programme Objet).",
      exampleCode: "Algorithme Bonjour\nDébut\n  Écrire('Bienvenue en Algorithmique !')\nFin",
      exampleInput: "",
      miniExercise: {
        promptAr: "اكتب خوارزمية باسم Salut تطبع الجملة: Bonjour FST",
        starter: "Algorithme Salut\nDébut\n  Écrire('...')\nFin",
        expectedOutput: "Bonjour FST"
      },
      quiz: [
        {
          qFr: "Qu'est-ce qu'un algorithme selon le cours ?",
          choices: [
            "Une suite d'instructions qui conduit à un résultat donné",
            "Un logiciel de dessin graphique",
            "Un composant matériel du processeur",
            "Un fichier exécutable binaire uniquement"
          ],
          correct: 0,
          ar: "الخوارزمية هي سلسلة من التعليمات التي تؤدي عند تنفيذها بشكل صحيح إلى نتيجة محددة (ص 5).",
          source: "PDF p. 5"
        },
        {
          qFr: "Comment appelle-t-on le programme obtenu après compilation d'un programme source ?",
          choices: [
            "Programme Objet",
            "Programme Analyse",
            "Pseudo-code",
            "Variable globale"
          ],
          correct: 0,
          ar: "المترجم (Compilateur) يحوّل البرنامج المصدري إلى برنامج قابل للتنفيذ يُسمى Programme Objet (ص 8).",
          source: "PDF p. 8"
        },
        {
          qFr: "Dans la création d'un logiciel, quel est l'ordre correct des 3 étapes ?",
          choices: [
            "Analyse → Algorithmique → Programmation",
            "Programmation → Analyse → Algorithmique",
            "Compilation → Analyse → Exécution",
            "Algorithmique → Compilation → Analyse"
          ],
          correct: 0,
          ar: "نبدأ بالتحليل، ثم كتابة الخوارزمية، ثم البرمجة (ص 4).",
          source: "PDF p. 4"
        }
      ],
      sectionId: "algo-bases"
    },
    {
      id: "c1-l2",
      titleFr: "Structure générale d'un algorithme",
      titleAr: "البنية العامة للخوارزمية",
      duration: "5 دقائق",
      source: "PDF Chap. I, pp. 9–10, 19–21",
      defFr: "Un algorithme comporte trois parties : 1) Titre du problème (Algorithme Nom), 2) Déclaration des Objets (Constantes et Variables), 3) Manipulation (commence par Début et se termine par Fin).",
      syntaxFr: "Algorithme Titre_du_probleme\n  Constante ...\n  Variable ...\nDébut\n  Instruction 1\n  ...\nFin",
      arExplain: "كل خوارزمية تتكوّن من ثلاثة أقسام مرتّبة: العنوان (Algorithme)، ثم قسم التصريح بالأشياء (الثوابت والمتغيرات)، وأخيراً قسم المعالجة الذي يبدأ بـ Début وينتهي بـ Fin وتُكتب داخله التعليمات.",
      exampleCode: "Algorithme Exemple_Structure\nConstante Pi ← 3.14\nVariable r : Réel\nDébut\n  r ← 2\n  Écrire('Diamètre = ', 2 * r)\nFin",
      exampleInput: "",
      miniExercise: {
        promptAr: "أكمل الخوارزمية لحساب وعرض ضعف العدد 7 في المتغير d.",
        starter: "Algorithme Double7\nVariable d : Entier\nDébut\n  d ← 7 * 2\n  Écrire(d)\nFin",
        expectedOutput: "14"
      },
      quiz: [
        {
          qFr: "Par quels mots-clés est délimitée la partie Manipulation d'un algorithme ?",
          choices: [
            "Début et Fin",
            "Variable et Constante",
            "Algorithme et Titre",
            "Lire et Écrire"
          ],
          correct: 0,
          ar: "تبدأ كتلة المعالجة بكلمة Début وتنتهي بكلمة Fin (ص 9 و 21).",
          source: "PDF p. 9, 21"
        },
        {
          qFr: "Quelle est la première étape de la démarche pour résoudre un problème ?",
          choices: [
            "Identifier les données du départ (entrées) et les sorties",
            "Compiler directement le code",
            "Supprimer les variables",
            "Choisir une couleur de police"
          ],
          correct: 0,
          ar: "أول خطوة هي تحديد معطيات البداية (Entrées) والنتائج المطلوبة (Sorties) (ص 10).",
          source: "PDF p. 10"
        },
        {
          qFr: "Qu'est-ce qu'une instruction ?",
          choices: [
            "Une commande élémentaire appliquée sur des objets pour avoir des sorties bien définies",
            "Un commentaire ignoré par la machine",
            "Une constante invariante",
            "Un type de variable réelle"
          ],
          correct: 0,
          ar: "التعليمة (Instruction) هي أمر أولي يُطبَّق على الأشياء للحصول على مخرجات محددة (ص 20).",
          source: "PDF p. 20"
        }
      ],
      sectionId: "algo-bases"
    },
    {
      id: "c1-l3",
      titleFr: "Objets : Constantes, Variables et Types",
      titleAr: "الثوابت والمتغيرات وأنواعها",
      duration: "7 دقائق",
      source: "PDF Chap. I, pp. 11–18",
      defFr: "Un objet est caractérisé par son nom, son type et sa valeur. Les Constantes désignent des valeurs invariantes. Les Variables sont des adresses mémoires où sont stockées des valeurs variables. Les 4 types du cours sont : Entier, Réel, Caractère, Booléen (ou Logique).",
      syntaxFr: "Constante Pi ← 3.14\nVariable a, b : Entier\nVariable x, y : Réel\nVariable c : Caractère\nVariable test : Booléen",
      arExplain: "الثابت (Constante) قيمته لا تتغير أبداً طوال الخوارزمية، أما المتغير (Variable) فمساحة في الذاكرة تتغير قيمته أثناء التنفيذ. أنواع المتغيرات الأساسية في المقرر أربعة: عدد صحيح (Entier)، عدد حقيقي عشري (Réel)، حرف واحد (Caractère)، ومنطقي يأخذ Vrai أو Faux فقط (Booléen).",
      exampleCode: "Algorithme Types_Demo\nConstante Max ← 100\nVariable age : Entier\nVariable note : Réel\nVariable grade : Caractère\nVariable admis : Booléen\nDébut\n  age ← 19\n  note ← 14.5\n  grade ← 'A'\n  admis ← (note >= 10)\n  Écrire(age, ' - ', note, ' - ', grade, ' - ', admis)\nFin",
      exampleInput: "",
      miniExercise: {
        promptAr: "صرّح بثابت TVA قيمته 20 ومتغير prix من نوع Réel ثم اطبع prix + TVA إذا كان prix ← 100.",
        starter: "Algorithme Prix\nConstante TVA ← 20\nVariable prix : Réel\nDébut\n  prix ← 100\n  Écrire(prix + TVA)\nFin",
        expectedOutput: "120"
      },
      quiz: [
        {
          qFr: "Quelles sont les seules valeurs possibles pour une variable de type Booléen ?",
          choices: [
            "Vrai ou Faux",
            "0, 1 ou 2",
            "Des lettres de 'a' à 'z'",
            "Des nombres décimaux"
          ],
          correct: 0,
          ar: "النوع المنطقي Booléen لا يقبل سوى قيمتين: Vrai أو Faux (ص 18).",
          source: "PDF p. 18"
        },
        {
          qFr: "Par quoi est caractérisé un objet dans un algorithme ?",
          choices: [
            "Son nom, son type et sa valeur",
            "Sa couleur et sa taille",
            "Son mot de passe",
            "Uniquement sa valeur"
          ],
          correct: 0,
          ar: "يتميز كل كائن (Objet) باسمه ونوعه وقيمته (ص 12).",
          source: "PDF p. 12"
        },
        {
          qFr: "Quelle syntaxe déclare correctement une constante Pi égale à 3.14 ?",
          choices: [
            "Constante Pi ← 3.14",
            "Variable Pi : Constante",
            "Pi : 3.14",
            "Lire(Pi)"
          ],
          correct: 0,
          ar: "يُصرّح بالثابت بالصيغة: Constante Nom_Constante ← Valeur (ص 13).",
          source: "PDF p. 13"
        }
      ],
      sectionId: "algo-bases"
    },
    {
      id: "c1-l4",
      titleFr: "Affectation & Dialogue (←, Écrire, Lire)",
      titleAr: "الإسناد والإدخال والإخراج",
      duration: "6 دقائق",
      source: "PDF Chap. I, pp. 22–26, 36–39",
      defFr: "L'affectation (Variable ← Valeur) stocke une valeur dans une variable (qui ne peut contenir qu'une seule valeur à un instant donné). Écrire(...) affiche des informations à l'écran. Lire(Variable) lit une donnée saisie par l'utilisateur.",
      syntaxFr: "X ← 3\nÉcrire('Saisissez la valeur de a')\nLire(a)",
      arExplain: "السهم (←) يعني وضع القيمة الموجودة على اليمين داخل المتغير الموجود على اليسار، وتُمسح القيمة القديمة تلقائياً. تعليمة Écrire تطبع رسالة أو قيمة على الشاشة، وتعليمة Lire تقرأ قيمة يُدخلها المستخدم وتخزنها في المتغير.",
      exampleCode: "Algorithme Surface_Cercle\nConstante Pi ← 3.14\nVariable Rayon : Entier\nVariable Surface : Réel\nDébut\n  Écrire('Saisir la valeur du rayon')\n  Lire(Rayon)\n  Surface ← Rayon * Rayon * Pi\n  Écrire('La Surface du cercle est : ', Surface)\nFin",
      exampleInput: "5",
      miniExercise: {
        promptAr: "اقرأ عدداً صحيحاً n عبر Lire(n) ثم اطبع مربعه n * n (جرّب إدخال 6).",
        starter: "Algorithme Carre\nVariable n : Entier\nDébut\n  Lire(n)\n  Écrire(n * n)\nFin",
        expectedOutput: "36"
      },
      quiz: [
        {
          qFr: "Après X ← 3 puis X ← 2 puis Y ← X, quelles sont les valeurs de X et Y ?",
          choices: [
            "X = 2 et Y = 2",
            "X = 3 et Y = 2",
            "X = 3 et Y = 3",
            "X = 5 et Y = 2"
          ],
          correct: 0,
          ar: "المتغير يحتفظ بقيمة واحدة فقط في كل لحظة؛ X تصبح 2 ثم تُنسخ إلى Y فتصبح 2 أيضاً (ص 24).",
          source: "PDF p. 24"
        },
        {
          qFr: "Quelle instruction permet de lire une valeur entrée au clavier dans a ?",
          choices: [
            "Lire(a)",
            "Écrire(a)",
            "a ← Lire",
            "Constante a"
          ],
          correct: 0,
          ar: "تعليمة Lire(Variable) هي المسؤولة عن قراءة المعطيات من المستخدم (ص 26).",
          source: "PDF p. 26"
        },
        {
          qFr: "Que fait l'instruction Écrire('R = ', r) ?",
          choices: [
            "Elle affiche le texte 'R = ' suivi de la valeur de r",
            "Elle modifie la valeur de r",
            "Elle lit r au clavier",
            "Elle déclare la variable r"
          ],
          correct: 0,
          ar: "تطبع النص كما هو ثم تطبع قيمة المتغير r بجانبه (ص 25).",
          source: "PDF p. 25"
        }
      ],
      sectionId: "algo-bases"
    },
    {
      id: "c1-l5",
      titleFr: "Opérateurs, DIV/MOD & Priorités",
      titleAr: "العمليات الحسابية والمنطقية والأولويات",
      duration: "7 دقائق",
      source: "PDF Chap. I, pp. 27–35",
      defFr: "Opérateurs arithmétiques : +, -, *, /, DIV (quotient entier) et MOD (reste entier). Comparaison : =, <>, <, >, <=, >=. Logiques : ET, OU, NON. Priorité : *, /, div, % avant + et -, et associativité de gauche à droite.",
      syntaxFr: "7 DIV 2 = 3   |   7 MOD 2 = 1\n5 + 9 * 3 = 32   |   15 / 5 * 3 = 9",
      arExplain: "DIV تعطي خارج القسمة الصحيحة (مثلاً 7 DIV 2 = 3)، و MOD تعطي باقي القسمة الصحيحة (7 MOD 2 = 1). في الأولويات: الأقواس أولاً، ثم الضرب والقسمة و DIV و MOD، ثم الجمع والطرح، ومن اليسار لليمين عند تساوي الأولوية. العوامل المنطقية هي ET (و)، OU (أو)، NON (نفي).",
      exampleCode: "Algorithme Calcul\nVariable A : Entier\nVariable C, B : Réel\nVariable D : Caractère\nVariable E : Booléen\nDébut\n  A ← 30\n  B ← A * 2\n  Écrire('B=', B)\n  C ← (B + A) / 4\n  B ← C / 5\n  D ← 'A'\n  E ← (A > 40) Ou (C < B)\n  Écrire('A=', A, ' B=', B, ' C=', C, ' D=', D, ' E=', E)\nFin",
      exampleInput: "",
      miniExercise: {
        promptAr: "احسب واطبع باقي قسمة 25 على 4 باستعمال Mod.",
        starter: "Algorithme Reste\nVariable r : Entier\nDébut\n  r ← 25 Mod 4\n  Écrire(r)\nFin",
        expectedOutput: "1"
      },
      quiz: [
        {
          qFr: "Quel est le résultat de 15 / 5 * 3 selon les priorités du cours ?",
          choices: [
            "9",
            "1",
            "45",
            "5"
          ],
          correct: 0,
          ar: "القسمة والضرب لهما نفس الأولوية فتُحسب من اليسار إلى اليمين: 15/5 = 3 ثم 3*3 = 9 (ص 32).",
          source: "PDF p. 32"
        },
        {
          qFr: "Que vaut l'expression : Non(13.4 < 15) ?",
          choices: [
            "Faux",
            "Vrai",
            "13.4",
            "15"
          ],
          correct: 0,
          ar: "13.4 < 15 هي Vrai، وعند تطبيق Non تصبح Faux (ص 30).",
          source: "PDF p. 30"
        },
        {
          qFr: "Que donnent 7 DIV 2 et 7 MOD 2 ?",
          choices: [
            "3 et 1",
            "3.5 et 0",
            "1 et 3",
            "4 et 1"
          ],
          correct: 0,
          ar: "DIV تعطي الخارج الصحيح 3 و MOD تعطي الباقي 1 (ص 31).",
          source: "PDF p. 31"
        }
      ],
      sectionId: "algo-bases"
    }
  ],
  exercices: [
    {
      id: "td1-ex1",
      tag: "TD 1, Ex 1",
      titleFr: "Trace d'instructions arithmétiques",
      statementFr: "Quelles seront les valeurs des variables A, B et Y après exécution des instructions suivantes ?",
      codeGiven: "Variables A, B : Entier\nX, Y : Reel\nDébut\n  A ← 5\n  X ← 7\n  B ← A + 4\n  A ← A + 1\n  Y ← X / 2\n  B ← A - 4\n  Ecrire('A=', A, ' B=', B, ' Y=', Y)\nFin",
      solutionCode: "Algorithme TD1_Ex1\nVariables A, B : Entier\nVariable X, Y : Réel\nDébut\n  A ← 5\n  X ← 7\n  B ← A + 4\n  A ← A + 1\n  Y ← X / 2\n  B ← A - 4\n  Écrire('A=', A, ' B=', B, ' Y=', Y)\nFin",
      solutionAr: "بعد التنفيذ خطوة بخطوة: A تبدأ بـ 5 ثم تصبح 6. B تأخذ 5+4=9 ثم تُعوّض بـ 6-4=2. و Y تأخذ 7/2 = 3.5. النتيجة النهائية: A=6، B=2، Y=3.5."
    },
    {
      id: "td1-ex2",
      tag: "TD 1, Ex 2",
      titleFr: "Opérateurs Div et Mod",
      statementFr: "Quelles seront les valeurs des variables A, B et C après exécution des instructions suivantes ?",
      codeGiven: "Variables A, B, C : Entier\nDébut\n  A ← 3\n  B ← 10\n  C ← A + B\n  B ← A - B\n  A ← C\n  A ← C Div B\n  A ← C Mod A\n  Ecrire('A=', A, ' B=', B, ' C=', C)\nFin",
      solutionCode: "Algorithme TD1_Ex2\nVariables A, B, C : Entier\nDébut\n  A ← 3\n  B ← 10\n  C ← A + B\n  B ← A - B\n  A ← C\n  A ← C Div B\n  A ← C Mod A\n  Écrire('A=', A, ' B=', B, ' C=', C)\nFin",
      solutionAr: "C ← 13، ثم B ← 3 - 10 = -7، ثم A ← 13، ثم A ← 13 Div (-7) = -1، ثم A ← 13 Mod (-1) = 0. إذن: A=0، B=-7، C=13."
    },
    {
      id: "td1-ex3",
      tag: "TD 1, Ex 3",
      titleFr: "Calcul de prix TTC (TVA 20.6%)",
      statementFr: "Quels résultats fournit l'algorithme ParExemple qui saisit un prix HT et affiche le prix TTC correspondant ?",
      codeGiven: "Algorithme ParExemple\nConstante TVA ← 20.6\nVariable prixHT, prixTTC : réel\nDébut\n  Ecrire('Donnez-moi le prix hors taxe :')\n  Lire(prixHT)\n  prixTTC ← prixHT * (1 + TVA / 100)\n  Ecrire(prixHT, ' DH H.T. devient ', prixTTC, ' DH T.T.C.')\nFin",
      solutionCode: "Algorithme ParExemple\nConstante TVA ← 20.6\nVariable prixHT, prixTTC : Réel\nDébut\n  Écrire('Donnez-moi le prix hors taxe :')\n  Lire(prixHT)\n  prixTTC ← prixHT * (1 + TVA / 100)\n  Écrire(prixHT, ' DH H.T. devient ', prixTTC, ' DH T.T.C.')\nFin",
      solutionAr: "يقرأ الخوارزمية الثمن بدون ضريبة (prixHT) ويضربه في (1 + 20.6/100) أي 1.206. مثلاً عند إدخال 100 يطبع: 100 DH H.T. devient 120.6 DH T.T.C."
    },
    {
      id: "td1-ex4",
      tag: "TD 1, Ex 4",
      titleFr: "Évaluation d'expressions booléennes",
      statementFr: "Quelle est la valeur de la variable b dans les deux cas : (1) b1 ← 3<7 ; b ← b1 et VRAI ; (2) e ← 5 ; r ← 4 ; b ← (5=e) ou non(r=3.3).",
      solutionCode: "Algorithme TD1_Ex4\nVariable e, r : Entier\nVariable b1, b : Booléen\nDébut\n  b1 ← 3 < 7\n  b ← b1 et VRAI\n  Écrire('Cas 1: ', b)\n  e ← 5\n  r ← 4\n  b ← (5 = e) ou non(r = 3.3)\n  Écrire('Cas 2: ', b)\nFin",
      solutionAr: "في الحالة 1: 3<7 هي Vrai و Vrai ET Vrai = Vrai. في الحالة 2: 5=e هي Vrai، وبما أن الرابط OU يكفي أن يكون أحد الطرفين Vrai فتكون النتيجة Vrai."
    },
    {
      id: "td1-ex5",
      tag: "TD 1, Ex 5",
      titleFr: "Périmètre d'un cercle, Carré et f(x) = ax² + bx + c",
      statementFr: "1) Périmètre d'un cercle. 2) Carré d'un nombre. 3) Image f(x) = a*x*x + b*x + c.",
      solutionCode: "Algorithme TD1_Ex5\nConstante Pi ← 3.14\nVariable r, perim, n, carre, a, b, c, x, fx : Réel\nDébut\n  Lire(r, n, a, b, c, x)\n  perim ← 2 * Pi * r\n  carre ← n * n\n  fx ← a * x * x + b * x + c\n  Écrire('Périmètre=', perim, ' Carré=', carre, ' f(x)=', fx)\nFin",
      solutionAr: "محيط الدائرة هو 2 * Pi * r، والمربع هو n * n، وصورة الدالة هي a*x*x + b*x + c."
    },
    {
      id: "td1-ex6",
      tag: "TD 1, Ex 6",
      titleFr: "Somme et moyenne (4 variables et 2 variables)",
      statementFr: "1) Saisir 4 entiers et afficher somme et moyenne. 2) Demander 5 entiers en n'utilisant que 2 variables.",
      solutionCode: "Algorithme TD1_Ex6_2vars\nVariable x, S : Réel\nDébut\n  S ← 0\n  Lire(x)\n  S ← S + x\n  Lire(x)\n  S ← S + x\n  Lire(x)\n  S ← S + x\n  Lire(x)\n  S ← S + x\n  Lire(x)\n  S ← S + x\n  Écrire('Somme=', S, ' Moyenne=', S / 5)\nFin",
      solutionAr: "لاستعمال متغيرين فقط (x و S)، نقرأ كل عدد في x ونضيفه مباشرة إلى المجموع التراكمي S، ثم نقسم S على 5 في النهاية."
    },
    {
      id: "td1-ex7",
      tag: "TD 1, Ex 7",
      titleFr: "Échanger deux variables A et B",
      statementFr: "1) Avec variable intermédiaire C. 2) Sans variable intermédiaire (2 variables uniquement).",
      solutionCode: "Algorithme TD1_Ex7_2vars\nVariable A, B : Entier\nDébut\n  Lire(A, B)\n  A ← A + B\n  B ← A - B\n  A ← A - B\n  Écrire('Après échange: A=', A, ' B=', B)\nFin",
      solutionAr: "بثلاثة متغيرات نستعمل متغيراً وسيطاً C ← B ; B ← A ; A ← C. وبمتغيرين فقط (للأعداد) نستعمل الجمع والطرح: A ← A+B ثم B ← A-B ثم A ← A-B."
    },
    {
      id: "td1-ex8",
      tag: "TD 1, Ex 8",
      titleFr: "Prix HT depuis TTC (18.6%) & Facture totale",
      statementFr: "1) Saisir prix TTC et afficher prix HT (TVA 18.6%). 2) Lire prix HT, quantité et taux TVA, et afficher le prix total TTC.",
      solutionCode: "Algorithme TD1_Ex8\nVariable prixHT, taux, totalTTC : Réel\nVariable qte : Entier\nDébut\n  Lire(prixHT, qte, taux)\n  totalTTC ← prixHT * qte * (1 + taux / 100)\n  Écrire('Prix total TTC = ', totalTTC)\nFin",
      solutionAr: "لحساب السعر بدون ضريبة من TTC نقسم على (1 + 18.6/100). ولحساب الفاتورة الإجمالية نضرب سعر الوحدة في الكمية ثم في (1 + taux/100)."
    }
  ],
  qcm: [
    {
      qFr: "Quel symbole représente l'affectation en algorithmique dans le cours ?",
      choices: [
        "←",
        "=",
        "==",
        ":"
      ],
      correct: 0,
      ar: "يُستعمل السهم ← للإسناد (Affectation) بينما = للمقارنة (ص 23 و 27).",
      source: "PDF p. 23, 27"
    },
    {
      qFr: "Lequel n'est PAS un des 4 types de base présentés dans le Chapitre I ?",
      choices: [
        "Tableau",
        "Entier",
        "Réel",
        "Booléen"
      ],
      correct: 0,
      ar: "الأنواع الأربعة المقدمة في الفصل الأول هي: Entier, Réel, Caractère, Booléen (ص 15–18).",
      source: "PDF p. 15–18"
    },
    {
      qFr: "Que vaut 5 + 9 * 3 ?",
      choices: [
        "32",
        "42",
        "27",
        "17"
      ],
      correct: 0,
      ar: "للضرب أولوية على الجمع: 9*3 = 27 ثم +5 = 32 (ص 32).",
      source: "PDF p. 32"
    },
    {
      qFr: "Que vaut (4 < 7) ET (9 > 0) ?",
      choices: [
        "Vrai",
        "Faux",
        "4",
        "9"
      ],
      correct: 0,
      ar: "العبارتان صحيحتان معاً، لذا نتيجة ET هي Vrai (ص 30).",
      source: "PDF p. 30"
    },
    {
      qFr: "Dans l'algorithme Commission (p. 39), quelle donnée est intermédiaire ?",
      choices: [
        "Com (la commission)",
        "CA (le chiffre d'affaire)",
        "M (le montant fixe)",
        "Sal (le salaire)"
      ],
      correct: 0,
      ar: "في ص 39: CA معطى إدخال، Com معطى وسيط (intermédiaire)، و Sal معطى إخراج.",
      source: "PDF p. 39"
    }
  ],
  flashcards: [
    {
      fr: "Algorithme",
      defFr: "Suite d'instructions, qui une fois exécutée correctement, conduit à un résultat donné.",
      ar: "مجموعة تعليمات مرتبة تؤدي عند تنفيذها بشكل صحيح إلى نتيجة محددة (ص 5)."
    },
    {
      fr: "Constante",
      defFr: "Référence à une valeur invariante dans le programme (Constante Nom ← Valeur).",
      ar: "قيمة ثابتة لا تتغير أثناء تنفيذ الخوارزمية (ص 13)."
    },
    {
      fr: "Variable",
      defFr: "Adresse mémoire où sont stockées des valeurs variables appartenant à un type donné.",
      ar: "مساحة في الذاكرة لتخزين قيمة قابلة للتغيير وفق نوع محدد (ص 14)."
    },
    {
      fr: "Affectation (←)",
      defFr: "Stockage d'une valeur dans une variable. Une variable ne contient qu'une seule valeur à la fois.",
      ar: "إسناد قيمة لمتغير مع استبدال قيمته السابقة (ص 23–24)."
    },
    {
      fr: "DIV et MOD",
      defFr: "DIV donne le quotient de la division entière ; MOD donne le reste de la division entière.",
      ar: "DIV تعطي خارج القسمة الصحيحة و MOD تعطي الباقي (ص 31)."
    },
    {
      fr: "Compilateur",
      defFr: "Programme spécial qui transforme un programme source en programme exécutable (programme Objet).",
      ar: "برنامج يحوّل الكود المصدري إلى برنامج قابل للتنفيذ (ص 8)."
    }
  ],
  fiche: [
    {
      titleFr: "Structure générale",
      bodyFr: "Algorithme Nom\nConstante c ← val\nVariable v : Type\nDébut\n  Actions\nFin",
      ar: "التصريح بالثوابت والمتغيرات قبل Début، والتعليمات بين Début و Fin."
    },
    {
      titleFr: "Types de base",
      bodyFr: "Entier, Réel, Caractère, Booléen (Vrai / Faux)",
      ar: "الأنواع الأربعة الأساسية في المقرر."
    },
    {
      titleFr: "Dialogue & Affectation",
      bodyFr: "X ← expr | Lire(X) | Écrire('msg', X)",
      ar: "السهم ← للإسناد، Lire للإدخال، و Écrire للإخراج."
    },
    {
      titleFr: "Opérateurs & Priorités",
      bodyFr: "1) ( )  2) *, /, DIV, MOD  3) +, -  4) =, <>, <, >, <=, >=  5) NON, ET, OU",
      ar: "العمليات ذات الأولوية المتساوية تُنفّذ من اليسار إلى اليمين."
    }
  ]
};
