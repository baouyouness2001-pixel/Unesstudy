/* ==========================================================================
   algo-data.js — محتوى مسار الخوارزميات والبرمجة بلغة C
   --------------------------------------------------------------------------
   المصدر الوحيد للمحتوى: ملفا الملخص الرسميان للموقع في assets/pdf :
     - Resume_Algo_Chap1_Youness_Baou.pdf  → Chapitre I
     - Resume_Algo_Chap2_Youness_Baou.pdf  → Chapitre II
   كل تعريف وكل كود وكل تمرين هنا منقول حرفياً من هذين الملفين،
   والشرح العربي هو نفس الشرح الموجود داخل الـPDF (أو ترجمته الأمينة).
   لا يوجد أي محتوى خارج هذين الملفين — فضاء Langage C يبقى مقفولاً
   إلى أن يُرفع ملخصه الرسمي.
   البنية: lessons (فقرات الدرس) + fiche + exercices + qcm لكل شابتر.
   ========================================================================== */

"use strict";

const ALGO_COURSE = {
  id: "algorithmique",
  titleFr: "Algorithmique & Programmation en C",
  titleAr: "الخوارزميات والبرمجة بلغة C",
  module: "Module : Algo et Prog 1",
  school: "FST Errachidia — Université Moulay Ismaïl (2026/2027)",
  sourceNoteAr: "محتوى المسار مأخوذ حصراً من ملخصات الشوابتر الرسمية للموقع (Youness Baou) المتوفرة للتحميل داخل كل شابتر.",

  chapters: [
    /* =====================================================================
       CHAPITRE I — Resume_Algo_Chap1_Youness_Baou.pdf
       ===================================================================== */
    {
      id: "algo-chap1",
      num: 1,
      titleFr: "Les éléments de base d'un algorithme",
      titleAr: "العناصر الأساسية للخوارزمية",
      subtitleAr: "الملخص الشامل: العناصر الأساسية للخوارزمية",
      pdf: "assets/pdf/Resume_Algo_Chap1_Youness_Baou.pdf",
      pdfReady: true,

      lessons: [
        {
          id: "c1-notions",
          titleFr: "Notions de base & Structure générale",
          titleAr: "المفاهيم الأساسية والبنية العامة",
          blocks: [
            { t: "p", fr: "Définition : Un algorithme est une suite d'instructions, qui une fois exécutée correctement, conduit à un résultat donné. Un compilateur transforme un programme source en programme Objet exécutable." },
            { t: "note", ar: "الخوارزمية هي سلسلة من التعليمات التي تؤدي، عند تنفيذها بشكل صحيح، إلى نتيجة محددة. أما المترجم (Compilateur) فيحوّل البرنامج المصدري إلى برنامج قابل للتنفيذ يُسمى Programme Objet." },
            { t: "code", title: "Structure générale", code: "Algorithme Titre_du_probleme\nConstante Pi ← 3.14\nVariable r, s : Réel\nDébut\n    Lire(r)\n    s ← r * r * Pi\n    Écrire('Surface = ', s)\nFin" },
            { t: "note", ar: "الشرح بالعربية: تتكون كل خوارزمية من ثلاثة أجزاء: العنوان، ثم التصريح بالثوابت والمتغيرات، ثم جزء المعالجة بين Début و Fin." }
          ]
        },
        {
          id: "c1-objets",
          titleFr: "Objets : Constantes, Variables et Types",
          titleAr: "الكائنات: الثوابت والمتغيرات والأنواع",
          blocks: [
            { t: "p", fr: "Types du cours : Entier (nombres entiers), Réel (décimaux), Caractère (lettres/chiffres/symboles), Booléen (Vrai ou Faux)." },
            { t: "warn", ar: "انتبه! المتغير يحتفظ بقيمة واحدة فقط في كل لحظة؛ عند إسناد قيمة جديدة تُمحى القيمة القديمة تلقائياً (ص 24)." },
            { t: "mem", title: "Affectation et état mémoire", steps: [
              { op: "X ← 3", state: "Case X = [ 3 ]" },
              { op: "X ← 2", state: "Case X = [ 2 ]  (plus de 3 !)" },
              { op: "Y ← X", state: "X = [ 2 ] , Y = [ 2 ]" }
            ] },
            { t: "warn", title: "Erreurs fréquentes — أخطاء شائعة", ar: "الخلط بين ← (إسناد قيمة) و = (مقارنة)، أو استعمال متغير قبل إعطائه قيمة بـ ← أو Lire." },
            { t: "note", title: "Astuces — نصائح", ar: "لتتبع أي خوارزمية، ارسم جدول تتبع المتغيرات (Tableau de suivi) وسجّل قيمة كل متغير سطراً بسطر كما في المثال ص 35." }
          ]
        },
        {
          id: "c1-operateurs",
          titleFr: "Opérateurs, DIV/MOD et Priorités",
          titleAr: "العمليات وخارج وباقي القسمة والأولويات",
          blocks: [
            { t: "table", head: ["Symbole / Mot-clé", "Signification (FR)", "المعنى بالعربية"], rows: [
              ["Algorithme", "En-tête nommant l'algorithme", "عنوان الخوارزمية"],
              ["Constante", "Déclare une valeur invariante", "التصريح بثابت لا تتغير قيمته"],
              ["Variable", "Déclare un espace mémoire typé", "التصريح بمتغير ونوعه"],
              ["Début / Fin", "Délimite la partie manipulation", "بداية ونهاية جسم الخوارزمية"],
              ["←", "Affectation d'une valeur", "إسناد قيمة لمتغير"],
              ["Lire(v)", "Saisie d'une donnée au clavier", "قراءة قيمة من المستخدم"],
              ["Écrire(...)", "Affichage à l'écran", "طباعة نص أو قيمة على الشاشة"],
              ["DIV / MOD", "Quotient / Reste de division entière", "خارج وباقي القسمة الصحيحة"],
              ["ET / OU / NON", "Opérateurs logiques", "و / أو / نفي منطقي"]
            ] },
            { t: "p", fr: "Priorités : 1) ( )   2) *, /, DIV, MOD   3) +, -   4) =, <>, <, >, <=, >=   5) NON, ET, OU" },
            { t: "p", fr: "Exemples clés : 7 DIV 2 = 3  ;  7 MOD 2 = 1  ;  5 + 9 * 3 = 32  ;  15 / 5 * 3 = 9" }
          ]
        }
      ],

      fiche: {
        titleFr: "Fiche de révision — Chapitre I",
        titleAr: "فشيت المراجعة — الشابتر الأول",
        items: [
          { fr: "Priorités : 1) ( ) | 2) *, /, DIV, MOD | 3) +, - | 4) =, <>, <, >, <=, >= | 5) NON, ET, OU", ar: "ترتيب الأولويات: الأقواس، ثم الضرب والقسمة وDIV وMOD، ثم الجمع والطرح، ثم المقارنات، ثم العمليات المنطقية." },
          { fr: "Exemples clés : 7 DIV 2 = 3 ; 7 MOD 2 = 1 ; 5 + 9 * 3 = 32 ; 15 / 5 * 3 = 9", ar: "أمثلة أساسية من الملخص." }
        ]
      },

      exercices: [
        {
          id: "c1-ex1",
          tag: "TD1 Ex1",
          titleFr: "Trace des affectations",
          statementFr: "Trace de A ← 5 ; X ← 7 ; B ← A + 4 ; A ← A + 1 ; Y ← X/2 ; B ← A - 4.",
          code: "",
          solutionCode: "A = 6 , B = 2 , Y = 3.5",
          explainAr: "الحل: A=6، B=2، Y=3.5 — تتبع القيم سطراً بسطر في جدول المتغيرات."
        },
        {
          id: "c1-ex2",
          tag: "Cours p. 39",
          titleFr: "Salaire mensuel avec commission",
          statementFr: "Salaire mensuel = fixe 4000 DHS + 10% du chiffre d'affaire CA.",
          code: "Algorithme Commission\nConstante M ← 4000\nVariable CA : Entier\nVariable Com, Sal : Réel\nDébut\n    Lire(CA)\n    Com ← CA * 10 / 100\n    Sal ← Com + M\n    Écrire('Salaire = ', Sal)\nFin",
          solutionCode: "",
          explainAr: "الشرح: نقرأ رقم المعاملات CA، نحسب العمولة 10% ثم نضيف المبلغ الثابت M=4000."
        },
        {
          id: "c1-ex3",
          tag: "TD1 Ex7",
          titleFr: "Échanger deux variables A et B",
          statementFr: "Échanger deux variables A et B avec 2 variables uniquement.",
          code: "A ← A + B\nB ← A - B\nA ← A - B",
          solutionCode: "",
          explainAr: "الشرح: نجمع القيمتين في A ثم نطرح القديمة والجديدة لاتمام التبديل دون متغير ثالث."
        }
      ],

      qcm: [
        {
          qFr: "Qu'est-ce qu'un algorithme ?",
          choices: ["Une suite d'instructions qui conduit à un résultat donné", "Un programme exécutable", "Un composant du processeur", "Un langage de programmation"],
          correct: 0,
          ar: "الخوارزمية سلسلة تعليمات تؤدي عند تنفيذها بشكل صحيح إلى نتيجة محددة."
        },
        {
          qFr: "Que produit le compilateur à partir d'un programme source ?",
          choices: ["Un programme Objet exécutable", "Un algorithme", "Un tableau de suivi", "Une constante"],
          correct: 0,
          ar: "المترجم يحوّل البرنامج المصدري إلى Programme Objet قابل للتنفيذ."
        },
        {
          qFr: "Combien vaut 7 MOD 2 ?",
          choices: ["1", "3", "2", "0"],
          correct: 0,
          ar: "MOD يعطي باقي القسمة الصحيحة: 7 MOD 2 = 1."
        },
        {
          qFr: "Quelle expression a la priorité la plus élevée ?",
          choices: ["Les parenthèses ( )", "ET / OU / NON", "+ et -", "Les comparaisons = , < , >"],
          correct: 0,
          ar: "الأولوية الأولى للأقواس، والعمليات المنطقية تأتي في الأخير."
        },
        {
          qFr: "Après « X ← 3 » puis « X ← 2 », que contient la case X ?",
          choices: ["2 (l'ancienne valeur 3 est effacée)", "3 et 2 en même temps", "5", "Rien"],
          correct: 0,
          ar: "المتغير يحتفظ بقيمة واحدة: القيمة الجديدة تمحى القديمة (ص 24)."
        }
      ]
    },

    /* =====================================================================
       CHAPITRE II — Resume_Algo_Chap2_Youness_Baou.pdf
       ===================================================================== */
    {
      id: "algo-chap2",
      num: 2,
      titleFr: "Les Structures Alternatives",
      titleAr: "البنيات الشرطية (الاختيارية)",
      subtitleAr: "الملخص الشامل: البنيات الشرطية (الاختيارية)",
      pdf: "assets/pdf/Resume_Algo_Chap2_Youness_Baou.pdf",
      pdfReady: true,

      lessons: [
        {
          id: "c2-mots-cles",
          titleFr: "Tableau des mots-clés — Chapitre II",
          titleAr: "جدول الكلمات المفتاحية — الشابتر الثاني",
          blocks: [
            { t: "table", head: ["Mot-clé", "Rôle (FR)", "الدور بالعربية"], rows: [
              ["Si ... Alors ... FinSi", "Exécute si condition vraie", "تنفيذ كتلة عند تحقق الشرط"],
              ["Sinon", "Branche alternative si faux", "الفرع البديل إذا لم يتحقق الشرط"],
              ["Selon ... Faire ... FinSelon", "Choix multiple sur variable scalaire", "اختيار متعدد لقيم متغير"],
              ["Cas v1, v2 : / Cas a..b :", "Valeurs ou intervalles du Selon", "حالات أو مجالات التطابق"]
            ] }
          ]
        },
        {
          id: "c2-si-simple-complet",
          titleFr: "Organigrammes : Si simple et Si complet",
          titleAr: "المخططات الانسيابية: Si البسيط وSi الكامل",
          blocks: [
            { t: "p", fr: "Organigramme Si simple : Condition → Vrai → Instructions 1. Organigramme Si complet : Condition → Vrai → Instructions 1 / Faux → Instructions 2." },
            { t: "code", title: "Exemple — Si complet", code: "Si (a > b) Alors\n    max ← a\nSinon\n    max ← b\nFinSi" },
            { t: "note", ar: "الشرح بالعربية: في Si...Sinon يُنفّذ أحد الفرعين فقط ولا يمكن تنفيذهما معاً. وعند تعدد الشروط نستعمل الشروط المتداخلة أو Selon." }
          ]
        },
        {
          id: "c2-conditions-selon",
          titleFr: "Conditions composées & Selon",
          titleAr: "الشروط المركبة والاختيار المتعدد Selon",
          blocks: [
            { t: "p", fr: "Conditions composées : (x >= 2) ET (x <= 6)  |  (n Mod 3 = 0) OU (n Mod 2 = 0)" },
            { t: "code", title: "Exemple — Selon", code: "Selon age Faire\n    Cas 1, 2  : Écrire('Non autorisé')\n    Cas 3..5  : Tarif ← 0\n    Cas 6..11 : Tarif ← 1000\n    Sinon     : Tarif ← 2000\nFinSelon" },
            { t: "warn", title: "Erreurs fréquentes", ar: "نسيان إغلاق كل Si بـ FinSi، أو كتابة 2 =< x <= 6 بدل (x >= 2) ET (x <= 6)." }
          ]
        }
      ],

      fiche: {
        titleFr: "Fiche de révision — Chapitre II",
        titleAr: "فشيت المراجعة — الشابتر الثاني",
        items: [
          { fr: "Si simple : Si cond Alors ... FinSi  |  Si complet : Si cond Alors ... Sinon ... FinSi", ar: "Si البسيط ينفذ كتلة عند تحقق الشرط فقط، وSi الكامل يضيف الفرع البديل Sinon." },
          { fr: "Selon : Variable scalaire (Entier ou Caractère), Cas v1, v2 : ou Cas a..b : et Sinon par défaut.", ar: "Selon تعمل على متغير عددي أو حرفي، مع حالات مفردة أو مجالات، وSinon كحالة افتراضية." }
        ]
      },

      exercices: [
        {
          id: "c2-ex1",
          tag: "TD2 Ex4",
          titleFr: "Pair ou impair",
          statementFr: "Tester si un entier n est pair ou impair.",
          code: "Si n Mod 2 = 0 Alors\n    Écrire('Pair')\nSinon\n    Écrire('Impair')\nFinSi",
          solutionCode: "",
          explainAr: "الشرح: العدد الزوجي باقي قسمته على 2 يساوي 0."
        },
        {
          id: "c2-ex2",
          tag: "Cours p. 81",
          titleFr: "Négatif, nul ou positif",
          statementFr: "Déterminer si un nombre n est négatif, nul ou positif.",
          code: "Si n < 0 Alors\n    Écrire('négatif')\nSinon\n    Si n = 0 Alors\n        Écrire('nul')\n    Sinon\n        Écrire('positif')\n    FinSi\nFinSi",
          solutionCode: "",
          explainAr: "الشرح: نفحص أولاً إشارة العدد: سالب، ثم صفر، وإلا فهو موجب — بنيات Si متداخلة."
        },
        {
          id: "c2-ex3",
          tag: "TD2 Ex12",
          titleFr: "Remise par tranche de prix",
          statementFr: "Remise -30% (<100), -40% (100..200), -50% (>200).",
          code: "Si p < 100 Alors\n    rem ← p * 0.30\nSinon Si p <= 200 Alors\n    rem ← p * 0.40\nSinon\n    rem ← p * 0.50\nFinSi",
          solutionCode: "",
          explainAr: "الشرح: نسبة التخفيض تزيد مع الثمن p : 30% تحت 100، 40% من 100 إلى 200، و50% فوق 200."
        }
      ],

      qcm: [
        {
          qFr: "Dans « Si ... Alors ... Sinon ... FinSi », combien de branches sont exécutées ?",
          choices: ["Une seule branche", "Les deux branches", "Aucune branche", "Cela dépend du compilateur"],
          correct: 0,
          ar: "يُنفّذ أحد الفرعين فقط ولا يمكن تنفيذهما معاً."
        },
        {
          qFr: "Quelle condition teste « x est entre 2 et 6 » ?",
          choices: ["(x >= 2) ET (x <= 6)", "2 =< x <= 6", "(x > 2) OU (x < 6)", "x ET 6"],
          correct: 0,
          ar: "الشرط المركب الصحيح هو (x >= 2) ET (x <= 6) — الكتابة المختصرة خطأ شائع."
        },
        {
          qFr: "Dans « Selon », que fait « Cas a..b : » ?",
          choices: ["Il traite un intervalle de valeurs", "Il compare deux variables", "Il remplace Sinon", "Il crée une boucle"],
          correct: 0,
          ar: "Cas a..b يغطي مجالاً من القيم، مثل Cas 3..5."
        },
        {
          qFr: "Par quoi doit toujours se terminer une structure Si ?",
          choices: ["FinSi", "Sinon", "FinSelon", "Fin"],
          correct: 0,
          ar: "نسيان إغلاق كل Si بـ FinSi من الأخطاء الشائعة المذكورة في الملخص."
        },
        {
          qFr: "Dans « Cas 6..11 : Tarif ← 1000 », quel âge donne ce tarif ?",
          choices: ["De 6 à 11 inclus", "6 et 11 seulement", "Moins de 6", "Plus de 11"],
          correct: 0,
          ar: "المجال Cas 6..11 يشمل الأعمار من 6 إلى 11 حسب مثال الملخص."
        }
      ]
    }
  ]
};

/* ملاحظة: قائمة ALGO_CHAPTERS_CFG (للقائمة الجانبية) تُعرَّف في js/data.js
   فقط — شابتران، ولا يُعاد تعريفها هنا لتفادي تكرار الثابت. */
