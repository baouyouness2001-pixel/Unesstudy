/* ==========================================================================
   algo-data.js — بيانات مسار الخوارزميات (Algorithmique فقط — بدون لغة C)
   المصدر الوحيد: ملفات مقرر Prof Y. FARHAOUI (FST Errachidia — 2026/2027).
   لإضافة درس أو تمرين أو سؤال QCM أو بطاقة مراجعة، يكفي نسخ أحد القوالب هنا.
   ========================================================================== */

"use strict";

const ALGO_COURSE = {
  id: "algorithmique",
  titleFr: "Algorithmique",
  titleAr: "الخوارزميات",
  module: "Module : Algo et Prog 1",
  teacher: "Prof Y. FARHAOUI",
  teacherThankAr: "شكر خاص للأستاذ على دروس وسلاسل تمارين المقرر المعتمدة في هذا المسار.",
  school: "FST Errachidia — Université Moulay Ismaïl (2026/2027)",

  chapters: [
    /* =====================================================================
       CHAPITRE I : Les éléments de base d'un algorithme (pp. 1-40)
       ===================================================================== */
    {
      id: "algo-chap1",
      num: 1,
      titleFr: "Les éléments de base d'un algorithme",
      titleAr: "العناصر الأساسية للخوارزمية",
      pdf: "assets/pdf/Resume_Algo_Chap1_Youness_Baou.pdf",
      pdfReady: true,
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
          ]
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
              ar: "التعليمة (Instruction) هي أمر أولي يُطبَّق على الأشياء للحصول على مخرجات محددة (ص 20).",
              source: "PDF p. 20"
            }
          ]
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
          ]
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
          ]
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
          ]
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
          choices: ["←", "=", "==", ":"],
          correct: 0,
          ar: "يُستعمل السهم ← للإسناد (Affectation) بينما = للمقارنة (ص 23 و 27).",
          source: "PDF p. 23, 27"
        },
        {
          qFr: "Lequel n'est PAS un des 4 types de base présentés dans le Chapitre I ?",
          choices: ["Tableau", "Entier", "Réel", "Booléen"],
          correct: 0,
          ar: "الأنواع الأربعة المقدمة في الفصل الأول هي: Entier, Réel, Caractère, Booléen (ص 15–18).",
          source: "PDF p. 15–18"
        },
        {
          qFr: "Que vaut 5 + 9 * 3 ?",
          choices: ["32", "42", "27", "17"],
          correct: 0,
          ar: "للضرب أولوية على الجمع: 9*3 = 27 ثم +5 = 32 (ص 32).",
          source: "PDF p. 32"
        },
        {
          qFr: "Que vaut (4 < 7) ET (9 > 0) ?",
          choices: ["Vrai", "Faux", "4", "9"],
          correct: 0,
          ar: "العبارتان صحيحتان معاً، لذا نتيجة ET هي Vrai (ص 30).",
          source: "PDF p. 30"
        },
        {
          qFr: "Dans l'algorithme Commission (p. 39), quelle donnée est intermédiaire ?",
          choices: ["Com (la commission)", "CA (le chiffre d'affaire)", "M (le montant fixe)", "Sal (le salaire)"],
          correct: 0,
          ar: "في ص 39: CA معطى إدخال، Com معطى وسيط (intermédiaire)، و Sal معطى إخراج.",
          source: "PDF p. 39"
        }
      ],
      flashcards: [
        { fr: "Algorithme", defFr: "Suite d'instructions, qui une fois exécutée correctement, conduit à un résultat donné.", ar: "مجموعة تعليمات مرتبة تؤدي عند تنفيذها بشكل صحيح إلى نتيجة محددة (ص 5)." },
        { fr: "Constante", defFr: "Référence à une valeur invariante dans le programme (Constante Nom ← Valeur).", ar: "قيمة ثابتة لا تتغير أثناء تنفيذ الخوارزمية (ص 13)." },
        { fr: "Variable", defFr: "Adresse mémoire où sont stockées des valeurs variables appartenant à un type donné.", ar: "مساحة في الذاكرة لتخزين قيمة قابلة للتغيير وفق نوع محدد (ص 14)." },
        { fr: "Affectation (←)", defFr: "Stockage d'une valeur dans une variable. Une variable ne contient qu'une seule valeur à la fois.", ar: "إسناد قيمة لمتغير مع استبدال قيمته السابقة (ص 23–24)." },
        { fr: "DIV et MOD", defFr: "DIV donne le quotient de la division entière ; MOD donne le reste de la division entière.", ar: "DIV تعطي خارج القسمة الصحيحة و MOD تعطي الباقي (ص 31)." },
        { fr: "Compilateur", defFr: "Programme spécial qui transforme un programme source en programme exécutable (programme Objet).", ar: "برنامج يحوّل الكود المصدري إلى برنامج قابل للتنفيذ (ص 8)." }
      ],
      fiche: [
        { titleFr: "Structure générale", bodyFr: "Algorithme Nom\nConstante c ← val\nVariable v : Type\nDébut\n  Actions\nFin", ar: "التصريح بالثوابت والمتغيرات قبل Début، والتعليمات بين Début و Fin." },
        { titleFr: "Types de base", bodyFr: "Entier, Réel, Caractère, Booléen (Vrai / Faux)", ar: "الأنواع الأربعة الأساسية في المقرر." },
        { titleFr: "Dialogue & Affectation", bodyFr: "X ← expr | Lire(X) | Écrire('msg', X)", ar: "السهم ← للإسناد، Lire للإدخال، و Écrire للإخراج." },
        { titleFr: "Opérateurs & Priorités", bodyFr: "1) ( )  2) *, /, DIV, MOD  3) +, -  4) =, <>, <, >, <=, >=  5) NON, ET, OU", ar: "العمليات ذات الأولوية المتساوية تُنفّذ من اليسار إلى اليمين." }
      ]
    },

    /* =====================================================================
       CHAPITRE II : Les Structures Alternatives (pp. 77-97)
       ===================================================================== */
    {
      id: "algo-chap2",
      num: 2,
      titleFr: "Les Structures Alternatives",
      titleAr: "البنيات الشرطية (الاختيارية)",
      pdf: "assets/pdf/Resume_Algo_Chap2_Youness_Baou.pdf",
      pdfReady: true,
      lessons: [
        {
          id: "c2-l1",
          titleFr: "Structure alternative simple (Si ... Alors ... FinSi)",
          titleAr: "الشرط البسيط (Si)",
          duration: "5 دقائق",
          source: "PDF Chap. II, pp. 78, 80",
          defFr: "Si la condition est vérifiée (vraie), le bloc d'instructions est exécuté ; sinon il est ignoré.",
          syntaxFr: "Si condition Alors\n  Instructions\nFinSi",
          arExplain: "نستعمل Si...Alors...FinSi عندما نريد تنفيذ تعليمات معينة فقط إذا تحقق شرط محدد. إذا كان الشرط خاطئاً يتجاهل الحاسوب الكتلة ويكمل ما بعد FinSi.",
          exampleCode: "Algorithme Valeur_Absolue\nVariable X, Y : Entier\nDébut\n  Lire(X)\n  Y ← X\n  Si X < 0 Alors\n    Y ← -X\n  FinSi\n  Écrire('Valeur absolue = ', Y)\nFin",
          exampleInput: "-9",
          miniExercise: {
            promptAr: "اقرأ عدداً x، وإذا كان x > 0 اطبع Positif.",
            starter: "Algorithme Pos\nVariable x : Entier\nDébut\n  Lire(x)\n  Si x > 0 Alors\n    Écrire('Positif')\n  FinSi\nFin",
            expectedOutput: "Positif"
          },
          quiz: [
            {
              qFr: "Que se passe-t-il dans un Si simple si la condition est fausse ?",
              choices: [
                "Le bloc d'instructions est ignoré",
                "Le programme s'arrête avec erreur",
                "Le bloc s'exécute deux fois",
                "La condition devient vraie"
              ],
              correct: 0,
              ar: "إذا لم يتحقق الشرط في Si البسيطة، يتم تجاهل التعليمات داخلها (ص 78).",
              source: "PDF p. 78"
            },
            {
              qFr: "Quel mot-clé ferme obligatoirement une structure Si ?",
              choices: ["FinSi", "FinSelon", "Fin", "FinPour"],
              correct: 0,
              ar: "تُغلق البنية الشرطية بكلمة FinSi (ص 78).",
              source: "PDF p. 78"
            },
            {
              qFr: "Si X = 5 dans Y ← X ; Si X < 0 Alors Y ← -X ; FinSi, que vaut Y ?",
              choices: ["5", "-5", "0", "Erreur"],
              correct: 0,
              ar: "الشرط 5 < 0 خاطئ، فتبقى Y مساوية لـ 5 (ص 78).",
              source: "PDF p. 78"
            }
          ]
        },
        {
          id: "c2-l2",
          titleFr: "Structure alternative complète (Si ... Sinon ... FinSi)",
          titleAr: "الشرط الكامل (Si ... Sinon)",
          duration: "6 دقائق",
          source: "PDF Chap. II, pp. 79–80, 82–86",
          defFr: "Si la condition est vérifiée, le bloc 1 est exécuté et le bloc 2 ignoré ; sinon le bloc 1 est ignoré et le bloc 2 est exécuté.",
          syntaxFr: "Si condition Alors\n  Instructions 1\nSinon\n  Instructions 2\nFinSi",
          arExplain: "تسمح Si...Sinon بالاختيار بين مسارين: إذا تحقق الشرط تُنفّذ تعليمات Si، وإذا لم يتحقق تُنفّذ تعليمات Sinon. ولا يمكن أبداً تنفيذ الكتلتين معاً.",
          exampleCode: "Algorithme Maximum\nVariable a, b, max : Entier\nDébut\n  Lire(a, b)\n  Si a > b Alors\n    max ← a\n  Sinon\n    max ← b\n  FinSi\n  Écrire('Max = ', max)\nFin",
          exampleInput: "12, 25",
          miniExercise: {
            promptAr: "اقرأ المعدل MG، واطبع Admis إذا كان MG >= 10 وإلا اطبع Ajourné (جرّب إدخال 11).",
            starter: "Algorithme Resultat\nVariable MG : Réel\nDébut\n  Lire(MG)\n  Si MG >= 10 Alors\n    Écrire('Admis')\n  Sinon\n    Écrire('Ajourné')\n  FinSi\nFin",
            expectedOutput: "Admis"
          },
          quiz: [
            {
              qFr: "Dans Si...Alors...Sinon...FinSi, combien de blocs sont exécutés à chaque passage ?",
              choices: [
                "Exactement un seul bloc (soit bloc 1, soit bloc 2)",
                "Les deux blocs toujours",
                "Aucun bloc",
                "Trois blocs"
              ],
              correct: 0,
              ar: "يُنفَّذ أحد الكتلتين فقط حسب تحقق الشرط من عدمه (ص 79).",
              source: "PDF p. 79"
            },
            {
              qFr: "Dans l'algorithme Maximum (p. 84), si a = 10 et b = 10, quelle branche s'exécute ?",
              choices: ["La branche Sinon (max ← b)", "La branche Alors", "Aucune", "Les deux"],
              correct: 0,
              ar: "لأن 10 > 10 خاطئة، ينتقل التنفيذ إلى Sinon فتصبح max = 10 (ص 84).",
              source: "PDF p. 84"
            },
            {
              qFr: "Pour afficher 'Admis' si MG >= 10 sinon 'Ajourné', quelle condition écrit-on ?",
              choices: ["MG >= 10", "MG > 10", "MG <= 10", "MG = 10"],
              correct: 0,
              ar: "القبول يبدأ من 10 فما فوق، أي MG >= 10 (ص 82).",
              source: "PDF p. 82"
            }
          ]
        },
        {
          id: "c2-l3",
          titleFr: "Structures imbriquées & Conditions composées",
          titleAr: "الشروط المتداخلة والمركبة",
          duration: "7 دقائق",
          source: "PDF Chap. II, pp. 81, 87–89",
          defFr: "Quand il y a plus de deux choix, on imbrique des structures Si (Sinon Si...). Une condition composée relie plusieurs conditions simples par ET, OU et NON.",
          syntaxFr: "Si cond1 Alors ...\nSinon Si cond2 Alors ...\nSinon ...\nFinSi\nFinSi",
          arExplain: "عندما يكون لدينا أكثر من احتمالين (مثل سالب / منعدم / موجب) نضع Si داخل Sinon (تداخل الشروط)، ونغلق كل Si بـ FinSi الخاصة بها. ويمكن دمج عدة شروط باستخدام ET و OU و NON.",
          exampleCode: "Algorithme Signe\nVariable n : Entier\nDébut\n  Lire(n)\n  Si n < 0 Alors\n    Écrire('négatif')\n  Sinon\n    Si n = 0 Alors\n      Écrire('nul')\n    Sinon\n      Écrire('positif')\n    FinSi\n  FinSi\nFin",
          exampleInput: "0",
          miniExercise: {
            promptAr: "تحقق أن x محصور بين 2 و 6 باستعمال (x >= 2) ET (x <= 6) (جرّب إدخال 4).",
            starter: "Algorithme Intervalle\nVariable x : Entier\nDébut\n  Lire(x)\n  Si (x >= 2) ET (x <= 6) Alors\n    Écrire('Dans [2,6]')\n  Sinon\n    Écrire('Hors')\n  FinSi\nFin",
            expectedOutput: "Dans [2,6]"
          },
          quiz: [
            {
              qFr: "Comment écrire la condition « x compris entre 2 et 6 inclus » ?",
              choices: [
                "(x >= 2) ET (x <= 6)",
                "(x >= 2) OU (x <= 6)",
                "2 <= x <= 6",
                "NON(x = 2)"
              ],
              correct: 0,
              ar: "في الخوارزميات نكتب كل مقارنة على حدة ونربطهما بـ ET (ص 89).",
              source: "PDF p. 89"
            },
            {
              qFr: "Comment écrire « n divisible par 3 ou par 2 » ?",
              choices: [
                "(n Mod 3 = 0) OU (n Mod 2 = 0)",
                "(n Div 3 = 0) ET (n Div 2 = 0)",
                "(n Mod 3 = 1) OU (n Mod 2 = 1)",
                "n = 3 OU n = 2"
              ],
              correct: 0,
              ar: "قابلية القسمة تعني أن باقي القسمة Mod يساوي 0 (ص 89).",
              source: "PDF p. 89"
            },
            {
              qFr: "Si on imbrique deux structures Si, combien de FinSi faut-il ?",
              choices: ["2", "1", "3", "0"],
              correct: 0,
              ar: "كل تعليمة Si تحتاج إلى FinSi لإغلاقها (ص 81).",
              source: "PDF p. 81"
            }
          ]
        },
        {
          id: "c2-l4",
          titleFr: "Structure Selon ... Faire ... FinSelon",
          titleAr: "الاختيار المتعدد (Selon)",
          duration: "6 دقائق",
          source: "PDF Chap. II, pp. 90–97",
          defFr: "Selon permet de comparer une même variable (de type scalaire : entier ou caractère) à plusieurs valeurs ou intervalles, plus simplement qu'une suite de Si.",
          syntaxFr: "Selon variable Faire\n  Cas Val1 : Actions 1\n  Cas Val2, Val3 : Actions 2\n  Cas Val4..Val6 : Actions 3\n  Sinon Actions_defaut\nFinSelon",
          arExplain: "تعليمة Selon تُبسط مقارنة متغير واحد (عدد صحيح أو حرف) مع عدة قيم أو مجالات. إذا لم تطابق قيمة المتغير أي حالة Cas، يُنفَّذ قسم Sinon الافتراضي.",
          exampleCode: "Algorithme Club_Sport\nVariable age, Tarif : Entier\nDébut\n  Lire(age)\n  Selon age Faire\n    Cas 1, 2:\n      Écrire('Non autorisé')\n    Cas 3..5:\n      Tarif ← 0\n      Écrire('Tarif = ', Tarif)\n    Cas 6..11:\n      Tarif ← 1000\n      Écrire('Tarif = ', Tarif)\n    Cas 12..25:\n      Tarif ← 1500\n      Écrire('Tarif = ', Tarif)\n    Sinon\n      Tarif ← 2000\n      Écrire('Tarif = ', Tarif)\n  FinSelon\nFin",
          exampleInput: "8",
          miniExercise: {
            promptAr: "استعمل Selon لعرض 'Mardi' عند إدخال 2 (جرّب إدخال 2).",
            starter: "Algorithme Jour\nVariable j : Entier\nDébut\n  Lire(j)\n  Selon j Faire\n    Cas 1:\n      Écrire('Lundi')\n    Cas 2:\n      Écrire('Mardi')\n    Sinon\n      Écrire('Autre')\n  FinSelon\nFin",
            expectedOutput: "Mardi"
          },
          quiz: [
            {
              qFr: "Quels types de constantes sont acceptés dans les Cas d'un Selon ?",
              choices: [
                "Type scalaire : entier ou caractère",
                "Réel uniquement",
                "Booléen uniquement",
                "N'importe quelle expression complexe"
              ],
              correct: 0,
              ar: "ثوابت Selon يجب أن تكون من نوع سلمي: عدد صحيح (Entier) أو حرف (Caractère) (ص 93).",
              source: "PDF p. 93"
            },
            {
              qFr: "Quand s'exécute la partie Sinon de Selon ?",
              choices: [
                "Si la variable ne correspond à aucune valeur des Cas",
                "Toujours à la fin",
                "Avant le premier Cas",
                "Uniquement si la variable vaut 0"
              ],
              correct: 0,
              ar: "يُنفَّذ Sinon عندما لا تساوي قيمة المتغير أياً من قيم الحالات السابقة (ص 93).",
              source: "PDF p. 93"
            },
            {
              qFr: "Quel mot-clé termine l'instruction Selon ?",
              choices: ["FinSelon", "FinCas", "FinSi", "FinFaire"],
              correct: 0,
              ar: "تنتهي بنية Selon بكلمة FinSelon (ص 93).",
              source: "PDF p. 93"
            }
          ]
        }
      ],
      exercices: [
        {
          id: "td2-ex1",
          tag: "TD 2, Ex 1",
          titleFr: "Signe d'un nombre et signe du produit sans multiplier",
          statementFr: "1) Informer si un nombre est positif ou négatif. 2) Informer si le produit de deux nombres est positif ou négatif sans calculer le produit.",
          solutionCode: "Algorithme SigneProduit\nVariable a, b : Réel\nDébut\n  Lire(a, b)\n  Si (a = 0) OU (b = 0) Alors\n    Écrire('Produit nul')\n  Sinon\n    Si ((a > 0) ET (b > 0)) OU ((a < 0) ET (b < 0)) Alors\n      Écrire('Produit positif')\n    Sinon\n      Écrire('Produit négatif')\n    FinSi\n  FinSi\nFin",
          solutionAr: "يكون الجداء موجباً إذا كان للعددين نفس الإشارة (كلاهما موجب أو كلاهما سالب)، وسالباً إذا اختلفت إشارتاهما، ومنعدماً إذا كان أحدهما 0."
        },
        {
          id: "td2-ex2",
          tag: "TD 2, Ex 2",
          titleFr: "Expressions conditionnelles (impair, intervalles)",
          statementFr: "Écrire les expressions qui testent : x impair ; nb dans [0, 10[ ; nb pas dans ]-5, 8].",
          solutionCode: "Algorithme TD2_Ex2\nVariable x, nb : Entier\nDébut\n  Lire(x, nb)\n  Écrire('x impair: ', (x Mod 2 <> 0))\n  Écrire(' | [0,10[: ', (nb >= 0) ET (nb < 10))\n  Écrire(' | hors ]-5,8]: ', (nb <= -5) OU (nb > 8))\nFin",
          solutionAr: "العدد الفردي باقي قسمته على 2 لا يساوي 0. المجال [0, 10[ يعني nb >= 0 ET nb < 10. وخارج ]-5, 8] يعني nb <= -5 OU nb > 8."
        },
        {
          id: "td2-ex3",
          tag: "TD 2, Ex 3",
          titleFr: "Maximum de deux réels",
          statementFr: "Saisir deux réels a et b et afficher le maximum.",
          solutionCode: "Algorithme MaxReels\nVariable a, b, m : Réel\nDébut\n  Lire(a, b)\n  Si a > b Alors\n    m ← a\n  Sinon\n    m ← b\n  FinSi\n  Écrire('Le maximum est ', m)\nFin",
          solutionAr: "نقارن a و b؛ الأكبر نضعه في m ثم نطبعه."
        },
        {
          id: "td2-ex4",
          tag: "TD 2, Ex 4",
          titleFr: "Parité d'un entier (Pair ou Impair)",
          statementFr: "Demander un entier à l'utilisateur et afficher s'il est pair ou impair.",
          solutionCode: "Algorithme Parite\nVariable n : Entier\nDébut\n  Lire(n)\n  Si n Mod 2 = 0 Alors\n    Écrire('Pair')\n  Sinon\n    Écrire('Impair')\n  FinSi\nFin",
          solutionAr: "العدد الزوجي باقي قسمته على 2 يساوي 0 (n Mod 2 = 0)."
        },
        {
          id: "td2-ex5",
          tag: "TD 2, Ex 5",
          titleFr: "Plus grande de trois valeurs (A, B, C)",
          statementFr: "Lire A, B et C et afficher la plus grande valeur avec une variable MAX puis sans variable d'aide.",
          solutionCode: "Algorithme Max3\nVariable A, B, C, MAX : Entier\nDébut\n  Lire(A, B, C)\n  MAX ← A\n  Si B > MAX Alors\n    MAX ← B\n  FinSi\n  Si C > MAX Alors\n    MAX ← C\n  FinSi\n  Écrire('Max = ', MAX)\nFin",
          solutionAr: "نفترض أن A هو الأكبر (MAX ← A)، ثم نقارنه مع B ثم مع C ونحدّث MAX كلما وجدنا قيمة أكبر."
        },
        {
          id: "td2-ex6",
          tag: "TD 2, Ex 6",
          titleFr: "Appréciation d'une note scolaire",
          statementFr: "Afficher l'appréciation selon la note (non réussi <10, passable [10,12[, assez bien [12,14[, bien [14,16[, très bien [16,18[, très bien avec félicitations >=18).",
          solutionCode: "Algorithme Mention\nVariable note : Réel\nDébut\n  Lire(note)\n  Si note < 10 Alors\n    Écrire('non réussi')\n  Sinon Si note < 12 Alors\n    Écrire('passable')\n  Sinon Si note < 14 Alors\n    Écrire('assez bien')\n  Sinon Si note < 16 Alors\n    Écrire('bien')\n  Sinon Si note < 18 Alors\n    Écrire('très bien')\n  Sinon\n    Écrire('très bien avec félicitations')\n  FinSi\nFin",
          solutionAr: "نرتب الشروط تصاعدياً باستعمال Sinon Si؛ مثلاً عند note = 15 النتيجة هي 'bien'."
        },
        {
          id: "td2-ex7",
          tag: "TD 2, Ex 7",
          titleFr: "Catégorie d'un enfant selon l'âge",
          statementFr: "Poussin (6-7), Pupille (8-9), Minime (10-11), Cadet (12 et plus).",
          solutionCode: "Algorithme Categorie\nVariable age : Entier\nDébut\n  Lire(age)\n  Si age >= 12 Alors\n    Écrire('Cadet')\n  Sinon Si age >= 10 Alors\n    Écrire('Minime')\n  Sinon Si age >= 8 Alors\n    Écrire('Pupille')\n  Sinon Si age >= 6 Alors\n    Écrire('Poussin')\n  Sinon\n    Écrire('Hors catégorie')\n  FinSi\nFin",
          solutionAr: "نتحقق من الأعمار تنازلياً من 12 فما فوق نزولاً حتى 6 سنوات."
        },
        {
          id: "td2-ex8",
          tag: "TD 2, Ex 8",
          titleFr: "Équation du second degré ax² + bx + c = 0",
          statementFr: "Discuter les cas a=0 et le discriminant delta = b*b - 4*a*c.",
          solutionCode: "Algorithme SecondDegre\nVariable a, b, c, delta : Réel\nDébut\n  Lire(a, b, c)\n  Si a = 0 Alors\n    Si b = 0 Alors\n      Écrire('Pas de solution ou infinité')\n    Sinon\n      Écrire('x = ', -c / b)\n    FinSi\n  Sinon\n    delta ← b * b - 4 * a * c\n    Si delta < 0 Alors\n      Écrire('Pas de racine réelle')\n    Sinon Si delta = 0 Alors\n      Écrire('Racine double = ', -b / (2 * a))\n    Sinon\n      Écrire('Deux racines réelles distinctes, delta = ', delta)\n    FinSi\n  FinSi\nFin",
          solutionAr: "نناقش أولاً حالة a=0 (معادلة من الدرجة الأولى)، ثم نحسب المميز delta ونميّز ثلاث حالات: سالب، منعدم، أو موجب."
        },
        {
          id: "td2-ex9",
          tag: "TD 2, Ex 9",
          titleFr: "Calculatrice simple (+, -, *, /)",
          statementFr: "Lire deux nombres et un opérateur (+, -, *, /) puis afficher le résultat.",
          solutionCode: "Algorithme Calc\nVariable a, b : Réel\nVariable op : Caractère\nDébut\n  Lire(a, op, b)\n  Selon op Faire\n    Cas '+': Écrire(a + b)\n    Cas '-': Écrire(a - b)\n    Cas '*': Écrire(a * b)\n    Cas '/':\n      Si b = 0 Alors\n        Écrire('Division par zéro impossible')\n      Sinon\n        Écrire(a / b)\n      FinSi\n    Sinon Écrire('Opérateur invalide')\n  FinSelon\nFin",
          solutionAr: "نستعمل Selon على الحرف op، مع الانتباه لحماية القسمة من المقام 0."
        },
        {
          id: "td2-ex10",
          tag: "TD 2, Ex 10",
          titleFr: "Impôt des habitants de la ville XX",
          statementFr: "Hommes > 20 ans ou femmes entre 18 et 35 ans paient l'impôt.",
          solutionCode: "Algorithme Impot\nVariable sexe : Caractère\nVariable age : Entier\nDébut\n  Lire(sexe, age)\n  Si ((sexe = 'H') ET (age > 20)) OU ((sexe = 'F') ET (age >= 18) ET (age <= 35)) Alors\n    Écrire('Imposable')\n  Sinon\n    Écrire('Non imposable')\n  FinSi\nFin",
          solutionAr: "نجمع الشرطين بـ OU: ذكر فوق 20 سنة، أو أنثى بين 18 و 35 سنة."
        },
        {
          id: "td2-ex11",
          tag: "TD 2, Ex 11",
          titleFr: "Facture de photocopies par tranches",
          statementFr: "1 DH les 10 premières, 0.6 DH les 20 suivantes, 0.4 DH au-delà.",
          solutionCode: "Algorithme Photocopie\nVariable n : Entier\nVariable prix : Réel\nDébut\n  Lire(n)\n  Si n <= 10 Alors\n    prix ← n * 1\n  Sinon Si n <= 30 Alors\n    prix ← 10 * 1 + (n - 10) * 0.6\n  Sinon\n    prix ← 10 * 1 + 20 * 0.6 + (n - 30) * 0.4\n  FinSi\n  Écrire('Facture = ', prix, ' DH')\nFin",
          solutionAr: "نحسب كل شطر على حدة: أول 10 أوراق بـ 1 درهم، ثم ما بين 11 و 30 بـ 0.6 درهم، وما فوق 30 بـ 0.4 درهم."
        },
        {
          id: "td2-ex12",
          tag: "TD 2, Ex 12",
          titleFr: "Calcul de remise en période de solde",
          statementFr: "-30% si prix < 100, -40% si 100 <= prix <= 200, -50% si prix > 200.",
          solutionCode: "Algorithme Solde\nVariable p, rem, pf : Réel\nDébut\n  Lire(p)\n  Si p < 100 Alors\n    rem ← p * 0.30\n  Sinon Si p <= 200 Alors\n    rem ← p * 0.40\n  Sinon\n    rem ← p * 0.50\n  FinSi\n  pf ← p - rem\n  Écrire('Prix initial : ', p, ', Remise : ', rem, ', Prix final : ', pf)\nFin",
          solutionAr: "نحدد نسبة التخفيض حسب السعر الأصلي، ثم نطرح التخفيض للحصول على السعر النهائي."
        },
        {
          id: "td2-ex13",
          tag: "TD 2, Ex 13",
          titleFr: "Indice de masse corporelle (IMC) selon le genre",
          statementFr: "Saisir genre (H/F), taille (cm) et poids (kg) et afficher le message correspondant.",
          solutionCode: "Algorithme IMC_Algo\nVariable g : Caractère\nVariable taille, poids, imc : Réel\nDébut\n  Lire(g, taille, poids)\n  taille ← taille / 100\n  imc ← poids / (taille * taille)\n  Si ((g = 'H') ET (imc >= 25)) OU ((g = 'F') ET (imc >= 23)) Alors\n    Écrire('Vous devriez surveiller votre alimentation')\n  Sinon Si ((g = 'H') ET (imc <= 19)) OU ((g = 'F') ET (imc <= 18)) Alors\n    Écrire('Vous devriez prendre des forces')\n  Sinon\n    Écrire('Vous êtes à votre poids de forme')\n  FinSi\nFin",
          solutionAr: "نحوّل الطول من السنتيمتر إلى المتر (القسمة على 100) ثم نحسب IMC ونقارنه بعتبات كل جنس."
        }
      ],
      qcm: [
        {
          qFr: "Dans Si (A > B) Alors ... Sinon ... FinSi, quand s'exécute la partie Sinon ?",
          choices: ["Quand A <= B", "Quand A > B", "Toujours", "Jamais"],
          correct: 0,
          ar: "تُنفَّذ كتلة Sinon عندما يكون الشرط A > B خاطئاً أي A <= B (ص 79).",
          source: "PDF p. 79"
        },
        {
          qFr: "Quel mot-clé remplace avantageusement une longue suite de Si...Sinon Si sur une même variable ?",
          choices: ["Selon", "TantQue", "Constante", "Lire"],
          correct: 0,
          ar: "بنية Selon تُبسط مقارنة متغير واحد مع عدة قيم (ص 91–92).",
          source: "PDF p. 91–92"
        },
        {
          qFr: "Que vaut (n Mod 3 = 0) OU (n Mod 2 = 0) pour n = 9 ?",
          choices: ["Vrai", "Faux", "3", "0"],
          correct: 0,
          ar: "9 Mod 3 = 0 صحيحة (Vrai)، ومع OU تكون النتيجة Vrai (ص 89).",
          source: "PDF p. 89"
        },
        {
          qFr: "Dans l'exercice du club de sport (p. 97), quel est le tarif pour age = 15 ?",
          choices: ["1500 DHS", "1000 DHS", "2000 DHS", "0 DHS"],
          correct: 0,
          ar: "العمر 15 يقع في المجال Cas 12..25 فيكون Tarif = 1500 (ص 97).",
          source: "PDF p. 97"
        }
      ],
      flashcards: [
        { fr: "Si ... Alors ... FinSi", defFr: "Structure alternative simple : exécute les instructions seulement si la condition est vraie.", ar: "شرط بسيط ينفّذ التعليمات فقط إذا تحقق الشرط (ص 78)." },
        { fr: "Si ... Alors ... Sinon ... FinSi", defFr: "Structure alternative complète : choisit entre deux blocs selon la vérité de la condition.", ar: "شرط كامل يختار بين كتلتين (ص 79)." },
        { fr: "Conditions composées", defFr: "Plusieurs conditions simples reliées par ET, OU et NON.", ar: "ربط شروط بسيطة بالعوامل المنطقية ET و OU و NON (ص 89)." },
        { fr: "Selon ... Faire ... FinSelon", defFr: "Structure alternative comparant une variable scalaire (entier/caractère) à plusieurs cas.", ar: "اختيار متعدد لمتغير واحد مقابل قيم أو مجالات (ص 93)." }
      ],
      fiche: [
        { titleFr: "Si simple & complet", bodyFr: "Si cond Alors ... FinSi\nSi cond Alors ... Sinon ... FinSi", ar: "شرط بفرع واحد أو فرعين." },
        { titleFr: "Conditions composées", bodyFr: "(c1) ET (c2) | (c1) OU (c2) | NON(c1)", ar: "كل مقارنة داخل قوسين ثم نربطها." },
        { titleFr: "Selon", bodyFr: "Selon var Faire\n  Cas v1, v2 : ...\n  Cas a..b : ...\n  Sinon : ...\nFinSelon", ar: "يعمل مع Entier و Caractère فقط." }
      ]
    },

    /* =====================================================================
       CHAPITRE III : Les structures répétitives (Les boucles) (pp. 102-130)
       ===================================================================== */
    {
      id: "algo-chap3",
      num: 3,
      titleFr: "Les structures répétitives (Les boucles)",
      titleAr: "البنيات التكرارية (الحلقات)",
      pdf: "assets/pdf/Resume_Algo_Chap3_Youness_Baou.pdf",
      pdfReady: true,
      lessons: [
        {
          id: "c3-l1",
          titleFr: "La boucle TantQue ... FinTantQue",
          titleAr: "حلقة طالما (TantQue)",
          duration: "6 دقائق",
          source: "PDF Chap. III, pp. 103–111",
          defFr: "La boucle TantQue exécute les instructions tant que la condition est vraie. La condition est testée AVANT chaque itération (donc 0 fois ou plus). Il faut penser à modifier la variable de contrôle pour éviter une boucle infinie.",
          syntaxFr: "<Initialisation>\nTantQue Condition Faire\n  <Instructions>\nFinTantQue",
          arExplain: "حلقة TantQue تفحص الشرط أولاً قبل الدخول؛ فإذا كان صحيحاً تنفذ التعليمات وتعيد الفحص، وإذا كان خاطئاً من البداية لا تنفذها ولا مرة. احذر من نسيان تحديث العداد وإلا ستقع في حلقة لا نهائية (Boucle infinie).",
          exampleCode: "Algorithme Boucle1\nVariable i, y : Entier\nDébut\n  i ← 2\n  y ← 0\n  TantQue (i < 7) Faire\n    i ← i + 1\n    y ← y + i\n    Écrire('Y = ', y)\n  FinTantQue\n  Écrire('I=', i, ' Y=', y)\nFin",
          exampleInput: "",
          miniExercise: {
            promptAr: "اطبع الأعداد 1، 2، 3 باستعمال TantQue.",
            starter: "Algorithme Compte3\nVariable i : Entier\nDébut\n  i ← 1\n  TantQue i <= 3 Faire\n    Écrire(i)\n    i ← i + 1\n  FinTantQue\nFin",
            expectedOutput: "1\n2\n3"
          },
          quiz: [
            {
              qFr: "Combien de fois s'exécute la boucle TantQue dans Boucle1 (i←2 ; TantQue i<7 ; i←i+1) ?",
              choices: ["5 fois", "4 fois", "6 fois", "Infini"],
              correct: 0,
              ar: "تتكرر 5 مرات للقيم i = 2, 3, 4, 5, 6 ثم تتوقف عند i = 7 (ص 108).",
              source: "PDF p. 108"
            },
            {
              qFr: "Pourquoi Boucle2 (n←1 ; TantQue n>0 ; n←n+2) est-elle une boucle infinie ?",
              choices: [
                "Parce que n > 0 reste toujours vrai",
                "Parce que n vaut 0",
                "Parce que TantQue ne s'arrête jamais",
                "Parce que n est réel"
              ],
              correct: 0,
              ar: "بما أن n تبدأ بـ 1 وتزيد بـ 2 دائماً، فالشرط n > 0 يبقى صحيحاً للأبد (ص 109).",
              source: "PDF p. 109"
            },
            {
              qFr: "Quand la condition d'une boucle TantQue est-elle testée ?",
              choices: [
                "Avant d'exécuter les instructions",
                "Après chaque itération uniquement",
                "Une seule fois à la fin",
                "Jamais"
              ],
              correct: 0,
              ar: "تختبر TantQue الشرط قبل تنفيذ جسم الحلقة (ص 105 و 130).",
              source: "PDF p. 105, 130"
            }
          ]
        },
        {
          id: "c3-l2",
          titleFr: "La boucle Répéter ... Jusqu'à",
          titleAr: "حلقة كرّر حتى (Répéter ... Jusqu'à)",
          duration: "6 دقائق",
          source: "PDF Chap. III, pp. 112–118",
          defFr: "On exécute les instructions jusqu'à ce que la condition devienne vraie (on répète tant qu'elle est fausse). Contrairement à TantQue, les instructions sont exécutées au moins une fois.",
          syntaxFr: "<Initialisation>\nRépéter\n  Instructions\nJusqu'à Condition",
          arExplain: "في حلقة Répéter...Jusqu'à تُنفّذ التعليمات أولاً ثم يُفحص الشرط في النهاية، لذا فهي تضمن تنفيذ الحلقة مرة واحدة على الأقل. وتتوقف الحلقة عندما يصبح الشرط صحيحاً (Vrai).",
          exampleCode: "Algorithme Somme_1_N\nVariable N, S, i : Entier\nDébut\n  Lire(N)\n  S ← 0\n  i ← 0\n  Répéter\n    i ← i + 1\n    S ← S + i\n  Jusqu'à (i >= N)\n  Écrire('La somme S = ', S)\nFin",
          exampleInput: "5",
          miniExercise: {
            promptAr: "احسب مجموع أعداد تنتهي بـ 0 باستعمال Répéter...Jusqu'à (جرّب: 4, 6, 0).",
            starter: "Algorithme Somme0\nVariable Som, Nombre : Entier\nDébut\n  Som ← 0\n  Répéter\n    Lire(Nombre)\n    Som ← Som + Nombre\n  Jusqu'à Nombre = 0\n  Écrire(Som)\nFin",
            expectedOutput: "10"
          },
          quiz: [
            {
              qFr: "Quel est le nombre minimal d'exécutions d'une boucle Répéter...Jusqu'à ?",
              choices: ["1 fois (au moins une fois)", "0 fois", "2 fois", "N fois"],
              correct: 0,
              ar: "لأن الشرط يُختبر في النهاية، تُنفّذ التعليمات مرة واحدة على الأقل (ص 112).",
              source: "PDF p. 112"
            },
            {
              qFr: "Quand s'arrête une boucle Répéter ... Jusqu'à Condition ?",
              choices: [
                "Lorsque Condition devient vraie",
                "Lorsque Condition devient fausse",
                "Après exactement 10 tours",
                "Dès la première instruction"
              ],
              correct: 0,
              ar: "تتوقف الحلقة عند تحقق الشرط (يصبح Vrai) (ص 112).",
              source: "PDF p. 112"
            },
            {
              qFr: "Dans i←2 ; y←0 ; Répéter i←i+1 ; y←y+i ; Jusqu'à (i<7), que vaut y ?",
              choices: ["3 (s'arrête car 3<7 est vrai)", "25", "7", "0"],
              correct: 0,
              ar: "بعد أول دورة تصبح i=3 و y=3، والشرط (3<7) صحيح فتتوقف الحلقة فوراً (ص 113).",
              source: "PDF p. 113"
            }
          ]
        },
        {
          id: "c3-l3",
          titleFr: "La boucle Pour ... FinPour",
          titleAr: "حلقة من أجل (Pour)",
          duration: "6 دقائق",
          source: "PDF Chap. III, pp. 119–124",
          defFr: "On utilise la boucle Pour lorsque le nombre d'itérations à exécuter est connu avant. Un compteur évolue d'une valeur initiale à une valeur finale avec un pas (par défaut +1).",
          syntaxFr: "Pour compteur de début à fin [PAS val_pas]\n  Instructions\nFinPour",
          arExplain: "نستعمل حلقة Pour عندما نعرف عدد التكرارات مسبقاً (مثلاً من 1 إلى N). العداد يبدأ من القيمة الأولية ويزداد تلقائياً بمقدار الخطوة (PAS الافتراضي هو +1) حتى يبلغ القيمة النهائية.",
          exampleCode: "Algorithme Factoriel\nVariable N, i, F : Entier\nDébut\n  Lire(N)\n  F ← 1\n  Pour i de 1 à N\n    F ← F * i\n  FinPour\n  Écrire('Le factoriel de ', N, ' est : ', F)\nFin",
          exampleInput: "5",
          miniExercise: {
            promptAr: "اطبع الحروف من 'a' إلى 'c' باستعمال Pour (ص 124).",
            starter: "Algorithme Alpha\nVariable lettre : Caractère\nDébut\n  Pour lettre de 'a' à 'c'\n    Écrire(lettre)\n  FinPour\nFin",
            expectedOutput: "a\nb\nc"
          },
          quiz: [
            {
              qFr: "Quelle est la valeur par défaut du PAS dans une boucle Pour ?",
              choices: ["+1", "0", "+2", "-1"],
              correct: 0,
              ar: "القيمة الافتراضية للخطوة PAS هي +1 (ص 119).",
              source: "PDF p. 119"
            },
            {
              qFr: "Quand choisit-on la boucle Pour ?",
              choices: [
                "Lorsque le nombre d'itérations est connu avant",
                "Lorsque la condition dépend d'une saisie utilisateur imprévisible",
                "Pour tester une seule condition sans répétition",
                "Uniquement pour les booléens"
              ],
              correct: 0,
              ar: "تُستعمل Pour عندما يكون عدد التكرارات معروفاً مسبقاً (ص 119 و 130).",
              source: "PDF p. 119, 130"
            },
            {
              qFr: "Dans Factoriel (p. 121) pour N = 4, quelle valeur finale prend F ?",
              choices: ["24", "10", "4", "1"],
              correct: 0,
              ar: "1 × 2 × 3 × 4 = 24 (ص 121).",
              source: "PDF p. 121"
            }
          ]
        },
        {
          id: "c3-l4",
          titleFr: "Choix de boucle, équivalences & boucles imbriquées",
          titleAr: "اختيار الحلقة المناسبة والحلقات المتداخلة",
          duration: "6 دقائق",
          source: "PDF Chap. III, pp. 125–130",
          defFr: "Pour est un cas particulier de TantQue (tout Pour peut s'écrire avec TantQue, la réciproque est fausse). TantQue et Répéter sont liées par négation de condition : TantQue T faire R ~ Si T alors Répéter R Jusqu'à non(T) FinSi. On peut aussi imbriquer une boucle dans une autre.",
          syntaxFr: "Pour i de 1 à 5\n  Pour j de 1 à i\n    Écrire('O')\n  FinPour\n  Écrire('K')\nFinPour",
          arExplain: "ملخص الاختيار: عدد معروف ← Pour؛ عدد غير معروف وتكرار واحد على الأقل ← Répéter؛ عدد غير معروف وقد لا تتكرر ← TantQue. كما يمكن وضع حلقة داخل أخرى (حلقات متداخلة) لرسم أشكال أو معالجة تراكيب ثنائية.",
          exampleCode: "Algorithme Boucles_Imbriquees\nVariable i, j : Entier\nDébut\n  Pour i de 1 à 3\n    Pour j de 1 à i\n      Écrire('O')\n    FinPour\n    Écrire('K')\n  FinPour\nFin",
          exampleInput: "",
          miniExercise: {
            promptAr: "حوّل حلقة Pour i de 1 à 3 إلى TantQue لطباعة 1، 2، 3.",
            starter: "Algorithme Equiv\nVariable i : Entier\nDébut\n  i ← 1\n  TantQue i <= 3 Faire\n    Écrire(i)\n    i ← i + 1\n  FinTantQue\nFin",
            expectedOutput: "1\n2\n3"
          },
          quiz: [
            {
              qFr: "Laquelle de ces affirmations est vraie selon le cours (p. 127) ?",
              choices: [
                "Tout Pour peut être remplacé par TantQue, la réciproque est fausse",
                "Tout TantQue peut être remplacé par Pour",
                "Pour et TantQue sont incompatibles",
                "Répéter ne s'exécute jamais"
              ],
              correct: 0,
              ar: "كل حلقة Pour يمكن تحويلها إلى TantQue، والعكس غير صحيح (ص 127).",
              source: "PDF p. 127"
            },
            {
              qFr: "Quelle boucle choisir si l'itération doit être exécutée au moins une fois (nombre inconnu) ?",
              choices: ["Répéter jusqu'à", "Pour", "TantQue", "Selon"],
              correct: 0,
              ar: "إذا وجب التنفيذ مرة واحدة على الأقل نختار Répéter jusqu'à (ص 125 و 130).",
              source: "PDF p. 125, 130"
            },
            {
              qFr: "Dans l'exemple p. 129 (Pour i de 1 à 5 ; Pour j de 1 à i), combien de fois 'K' est affiché ?",
              choices: ["5 fois", "15 fois", "1 fois", "25 fois"],
              correct: 0,
              ar: "تُطبع 'K' مرة واحدة في نهاية كل تكرار للحلقة الخارجية i، أي 5 مرات (ص 129).",
              source: "PDF p. 129"
            }
          ]
        }
      ],
      exercices: [
        {
          id: "td3-ex1",
          tag: "TD 3, Ex 1",
          titleFr: "Afficher les entiers de 1 à n (3 boucles)",
          statementFr: "Écrire l'algorithme qui affiche les entiers de 1 à n en utilisant Pour, TantQue et Répéter.",
          solutionCode: "Algorithme Un_a_N\nVariable i, n : Entier\nDébut\n  Lire(n)\n  Pour i de 1 à n\n    Écrire(i)\n  FinPour\nFin",
          solutionAr: "نطبع الأعداد من 1 إلى n بـ Pour، أو بتهيئة i←1 ثم TantQue i<=n، أو بـ Répéter...Jusqu'à i>n (بشرط n>=1)."
        },
        {
          id: "td3-ex2",
          tag: "TD 3, Ex 2",
          titleFr: "Somme 1+2+...+N et Factorielle N!",
          statementFr: "1) Somme des entiers jusqu'à N. 2) Factorielle de N.",
          solutionCode: "Algorithme SommeFact\nVariable N, i, S, F : Entier\nDébut\n  Lire(N)\n  S ← 0\n  F ← 1\n  Pour i de 1 à N\n    S ← S + i\n    F ← F * i\n  FinPour\n  Écrire('Somme=', S, ' Factoriel=', F)\nFin",
          solutionAr: "نهيئ المجموع S بـ 0 والجداء F بـ 1، وفي كل خطوة من 1 إلى N نجمع i إلى S ونضرب F في i."
        },
        {
          id: "td3-ex3",
          tag: "TD 3, Ex 3",
          titleFr: "Les dix nombres suivants",
          statementFr: "Demander un nombre de départ n et afficher les 10 nombres suivants (ex: 17 → 18 à 27).",
          solutionCode: "Algorithme DixSuivants\nVariable n, i : Entier\nDébut\n  Lire(n)\n  Pour i de n + 1 à n + 10\n    Écrire(i)\n  FinPour\nFin",
          solutionAr: "نستعمل حلقة Pour تبدأ من n+1 وتنتهي عند n+10."
        },
        {
          id: "td3-ex4",
          tag: "TD 3, Ex 4",
          titleFr: "Contrôle de saisie entre 10 et 20",
          statementFr: "Demander un nombre entre 10 et 20 jusqu'à ce qu'il convienne (Plus petit ! / Plus grand !).",
          solutionCode: "Algorithme Saisie10_20\nVariable n : Entier\nDébut\n  Répéter\n    Lire(n)\n    Si n > 20 Alors\n      Écrire('Plus petit !')\n    Sinon Si n < 10 Alors\n      Écrire('Plus grand !')\n    FinSi\n  Jusqu'à (n >= 10) ET (n <= 20)\n  Écrire('Bravo: ', n)\nFin",
          solutionAr: "نكرر القراءة بـ Répéter حتى يصبح العدد محصوراً بين 10 و 20."
        },
        {
          id: "td3-ex5",
          tag: "TD 3, Ex 5",
          titleFr: "Plus grand parmi 20 nombres et sa position",
          statementFr: "Demander 20 nombres et afficher le plus grand et sa position de saisie.",
          solutionCode: "Algorithme Max20\nVariable i, x, max, pos : Entier\nDébut\n  Lire(x)\n  max ← x\n  pos ← 1\n  Pour i de 2 à 20\n    Lire(x)\n    Si x > max Alors\n      max ← x\n      pos ← i\n    FinSi\n  FinPour\n  Écrire('Max = ', max, ' position = ', pos)\nFin",
          solutionAr: "نقرأ العدد الأول ونضعه في max وموقعه pos ← 1، ثم نقارن باقي الأعداد الـ 19 ونحدّث max و pos."
        },
        {
          id: "td3-ex6",
          tag: "TD 3, Ex 6",
          titleFr: "Table de 7 sans les multiples de 3",
          statementFr: "Afficher les 20 premiers termes de la table de 7 sauf les multiples de 3.",
          solutionCode: "Algorithme Table7\nVariable i, t : Entier\nDébut\n  Pour i de 1 à 20\n    t ← 7 * i\n    Si t Mod 3 <> 0 Alors\n      Écrire(t)\n    FinSi\n  FinPour\nFin",
          solutionAr: "نحسب t ← 7*i ولا نطبعه إلا إذا كان t Mod 3 <> 0."
        },
        {
          id: "td3-ex7",
          tag: "TD 3, Ex 7",
          titleFr: "Tester si un nombre est premier",
          statementFr: "Lire un entier n et déterminer s'il est premier (divisible uniquement par 1 et par lui-même).",
          solutionCode: "Algorithme Premier\nVariable n, i : Entier\nVariable estPrem : Booléen\nDébut\n  Lire(n)\n  Si n <= 1 Alors\n    estPrem ← Faux\n  Sinon\n    estPrem ← Vrai\n    Pour i de 2 à n - 1\n      Si n Mod i = 0 Alors\n        estPrem ← Faux\n      FinSi\n    FinPour\n  FinSi\n  Écrire('Premier = ', estPrem)\nFin",
          solutionAr: "نفترض أن العدد أولي (Vrai) إذا كان > 1، ثم نفحص القواسم من 2 إلى n-1؛ إذا وجدنا قاسماً يصبح Faux."
        },
        {
          id: "td3-ex8",
          tag: "TD 3, Ex 8",
          titleFr: "Nombres pairs inférieurs à un entier pair",
          statementFr: "Lire un nombre. S'il est pair, afficher tous les nombres pairs inférieurs, sauf zéro.",
          solutionCode: "Algorithme PairsInf\nVariable n, i : Entier\nDébut\n  Lire(n)\n  Si n Mod 2 = 0 Alors\n    Pour i de 2 à n - 2 pas 2\n      Écrire(i)\n    FinPour\n  FinSi\nFin",
          solutionAr: "إذا كان n زوجياً نبدأ من 2 بخطوة 2 إلى n-2."
        },
        {
          id: "td3-ex9",
          tag: "TD 3, Ex 9",
          titleFr: "Carré des nombres pairs (arrêt à 100)",
          statementFr: "Lire une série de nombres jusqu'à 100 ; afficher le carré des pairs, le total d'entrées et le nombre de pairs.",
          solutionCode: "Algorithme CarrePairs\nVariable n, tot, nbPairs : Entier\nDébut\n  tot ← 0\n  nbPairs ← 0\n  Lire(n)\n  TantQue n <> 100 Faire\n    tot ← tot + 1\n    Si n Mod 2 = 0 Alors\n      nbPairs ← nbPairs + 1\n      Écrire(n * n)\n    FinSi\n    Lire(n)\n  FinTantQue\n  Écrire('Total=', tot, ' Pairs=', nbPairs)\nFin",
          solutionAr: "نقرأ قبل الحلقة وفي نهايتها حتى يدخل المستخدم 100."
        },
        {
          id: "td3-ex11",
          tag: "TD 3, Ex 11",
          titleFr: "Statistiques sur une suite terminée par 999",
          statementFr: "Lire une suite terminée par 999 et afficher : nombre total, somme, minimum, somme des positifs stricts, minimum des positifs stricts.",
          solutionCode: "Algorithme Suite999\nVariable n, cpt, som, min, somPos, minPos : Entier\nVariable aPos : Booléen\nDébut\n  cpt ← 0, som ← 0, somPos ← 0, aPos ← Faux\n  Lire(n)\n  Si n <> 999 Alors\n    min ← n\n    TantQue n <> 999 Faire\n      cpt ← cpt + 1\n      som ← som + n\n      Si n < min Alors min ← n FinSi\n      Si n > 0 Alors\n        somPos ← somPos + n\n        Si NON(aPos) Alors\n          minPos ← n\n          aPos ← Vrai\n        Sinon Si n < minPos Alors\n          minPos ← n\n        FinSi\n      FinSi\n      Lire(n)\n    FinTantQue\n    Écrire('Nb=', cpt, ' Som=', som, ' Min=', min, ' SomPos=', somPos)\n    Si aPos Alors Écrire(' MinPos=', minPos) FinSi\n  Sinon\n    Écrire('Suite vide')\n  FinSi\nFin",
          solutionAr: "نتعامل أولاً مع حالة السلسلة الفارغة (أول قيمة 999)، ثم نحدّث العدادات والأصغر عند كل قيمة."
        }
      ],
      qcm: [
        {
          qFr: "Quelle boucle s'exécute au moins une fois même si la condition est fausse au départ ?",
          choices: ["Répéter ... Jusqu'à", "TantQue", "Pour", "Si"],
          correct: 0,
          ar: "تُنفَّذ Répéter أولاً ثم يُفحص الشرط في النهاية (ص 112).",
          source: "PDF p. 112"
        },
        {
          qFr: "Quelle boucle utilise-t-on quand le nombre d'itérations est connu à l'avance ?",
          choices: ["Pour", "TantQue", "Répéter", "Selon"],
          correct: 0,
          ar: "حلقة Pour مخصصة لعدد تكرارات معروف مسبقاً (ص 119).",
          source: "PDF p. 119"
        },
        {
          qFr: "Dans TantQue (T) faire R FinTantQue, quand la boucle s'arrête-t-elle ?",
          choices: ["Quand T devient Faux", "Quand T devient Vrai", "Après 1 tour", "Jamais"],
          correct: 0,
          ar: "تستمر الحلقة طالما T صحيح، وتتوقف بمجرد أن يصبح T خاطئاً (ص 105).",
          source: "PDF p. 105"
        },
        {
          qFr: "Combien de fois s'exécute Pour i de 1 à 10 pas 3 ?",
          choices: ["4 fois (1, 4, 7, 10)", "3 fois", "10 fois", "5 fois"],
          correct: 0,
          ar: "القيم هي 1 ثم 4 ثم 7 ثم 10 (4 مرات) (ص 119 و 131).",
          source: "PDF p. 119, 131"
        }
      ],
      flashcards: [
        { fr: "TantQue ... Faire ... FinTantQue", defFr: "Boucle pré-testée : répète les instructions tant que la condition est vraie.", ar: "حلقة تفحص الشرط قبل التنفيذ (ص 105)." },
        { fr: "Répéter ... Jusqu'à", defFr: "Boucle post-testée : exécute au moins une fois jusqu'à ce que la condition soit vraie.", ar: "حلقة تنفذ مرة على الأقل وتتوقف عند تحقق الشرط (ص 112)." },
        { fr: "Pour ... de ... à ... [PAS]", defFr: "Boucle avec compteur quand le nombre d'itérations est connu d'avance.", ar: "حلقة بعداد لعدد تكرارات معروف مسبقاً (ص 119)." },
        { fr: "Boucle infinie", defFr: "Boucle dont la condition d'arrêt n'est jamais atteinte (ex: compteur non modifié).", ar: "حلقة لا تتوقف أبداً لعدم تحقق شرط التوقف (ص 109)." }
      ],
      fiche: [
        { titleFr: "TantQue", bodyFr: "Init\nTantQue cond Faire\n  Instructions\nFinTantQue", ar: "الاختبار قبل التنفيذ (0 أو أكثر)." },
        { titleFr: "Répéter ... Jusqu'à", bodyFr: "Init\nRépéter\n  Instructions\nJusqu'à cond", ar: "الاختبار بعد التنفيذ (1 أو أكثر)." },
        { titleFr: "Pour", bodyFr: "Pour i de deb à fin [pas p]\n  Instructions\nFinPour", ar: "الخطوة الافتراضية +1." },
        { titleFr: "Choix de boucle", bodyFr: "Connu → Pour | >=1 fois → Répéter | Sinon → TantQue", ar: "قاعدة اختيار الحلقة المناسبة." }
      ]
    }
  ]
};
