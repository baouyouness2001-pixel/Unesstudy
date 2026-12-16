/* ==========================================================================
   algo-content-alternatives.js — محتوى قسم «Les Structures Alternatives»
   المصدر الوحيد: ملخص PDF الرسمي + مقرر Prof Y. FARHAOUI (FST Errachidia).
   يُجمَّع في ALGO_COURSE.chapters[0] بواسطة js/algo-data.js — لا يُستعمل هنا وحده.
   لإضافة درس أو تمرين أو سؤال QCM أو بطاقة، يكفي نسخ أحد القوالب هنا.
   ========================================================================== */

"use strict";

window.ALGO_CONTENT_ALTS = {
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
          choices: [
            "FinSi",
            "FinSelon",
            "Fin",
            "FinPour"
          ],
          correct: 0,
          ar: "تُغلق البنية الشرطية بكلمة FinSi (ص 78).",
          source: "PDF p. 78"
        },
        {
          qFr: "Si X = 5 dans Y ← X ; Si X < 0 Alors Y ← -X ; FinSi, que vaut Y ?",
          choices: [
            "5",
            "-5",
            "0",
            "Erreur"
          ],
          correct: 0,
          ar: "الشرط 5 < 0 خاطئ، فتبقى Y مساوية لـ 5 (ص 78).",
          source: "PDF p. 78"
        }
      ],
      sectionId: "algo-alternatives"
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
          ar: "يُنفَّذ أحد الكتلتين فقط حسب تحقق الشرط من عدمه (ص 79).",
          source: "PDF p. 79"
        },
        {
          qFr: "Dans l'algorithme Maximum (p. 84), si a = 10 et b = 10, quelle branche s'exécute ?",
          choices: [
            "La branche Sinon (max ← b)",
            "La branche Alors",
            "Aucune",
            "Les deux"
          ],
          correct: 0,
          ar: "لأن 10 > 10 خاطئة، ينتقل التنفيذ إلى Sinon فتصبح max = 10 (ص 84).",
          source: "PDF p. 84"
        },
        {
          qFr: "Pour afficher 'Admis' si MG >= 10 sinon 'Ajourné', quelle condition écrit-on ?",
          choices: [
            "MG >= 10",
            "MG > 10",
            "MG <= 10",
            "MG = 10"
          ],
          correct: 0,
          ar: "القبول يبدأ من 10 فما فوق، أي MG >= 10 (ص 82).",
          source: "PDF p. 82"
        }
      ],
      sectionId: "algo-alternatives"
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
          choices: [
            "2",
            "1",
            "3",
            "0"
          ],
          correct: 0,
          ar: "كل تعليمة Si تحتاج إلى FinSi لإغلاقها (ص 81).",
          source: "PDF p. 81"
        }
      ],
      sectionId: "algo-alternatives"
    },
    {
      id: "c2-l4",
      titleFr: "Structure Selon ... Faire ... FinSelon",
      titleAr: "الاختيار المتعدد (Selon)",
      duration: "6 دقائق",
      source: "PDF Chap. II, pp. 90–97",
      defFr: "Selon permet de comparer une même variable (de type scalaire : entier ou caractère) à plusieurs valeurs ou intervalles, plus simplement qu'une suite de Si.",
      syntaxFr: "Selon variable Faire\n  Cas Val1 : Actions 1\n  Cas Val2, Val3 : Actions 2\n  Cas Val4..Val6 : Actions 3\n  Sinon Actions_defaut\nFinSelon",
      arExplain: "تعليمة Selon تُبسط مقارنة متغير واحد (عدد صحيح أو حرف) مع عدة قيم أو مجالات. إذا لم تطابق قيمة المتغير أي حالة Cas، يُنفَّذ قسم Sinon الافتراضي.",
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
          ar: "يُنفَّذ Sinon عندما لا تساوي قيمة المتغير أياً من قيم الحالات السابقة (ص 93).",
          source: "PDF p. 93"
        },
        {
          qFr: "Quel mot-clé termine l'instruction Selon ?",
          choices: [
            "FinSelon",
            "FinCas",
            "FinSi",
            "FinFaire"
          ],
          correct: 0,
          ar: "تنتهي بنية Selon بكلمة FinSelon (ص 93).",
          source: "PDF p. 93"
        }
      ],
      sectionId: "algo-alternatives"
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
      choices: [
        "Quand A <= B",
        "Quand A > B",
        "Toujours",
        "Jamais"
      ],
      correct: 0,
      ar: "تُنفَّذ كتلة Sinon عندما يكون الشرط A > B خاطئاً أي A <= B (ص 79).",
      source: "PDF p. 79"
    },
    {
      qFr: "Quel mot-clé remplace avantageusement une longue suite de Si...Sinon Si sur une même variable ?",
      choices: [
        "Selon",
        "TantQue",
        "Constante",
        "Lire"
      ],
      correct: 0,
      ar: "بنية Selon تُبسط مقارنة متغير واحد مع عدة قيم (ص 91–92).",
      source: "PDF p. 91–92"
    },
    {
      qFr: "Que vaut (n Mod 3 = 0) OU (n Mod 2 = 0) pour n = 9 ?",
      choices: [
        "Vrai",
        "Faux",
        "3",
        "0"
      ],
      correct: 0,
      ar: "9 Mod 3 = 0 صحيحة (Vrai)، ومع OU تكون النتيجة Vrai (ص 89).",
      source: "PDF p. 89"
    },
    {
      qFr: "Dans l'exercice du club de sport (p. 97), quel est le tarif pour age = 15 ?",
      choices: [
        "1500 DHS",
        "1000 DHS",
        "2000 DHS",
        "0 DHS"
      ],
      correct: 0,
      ar: "العمر 15 يقع في المجال Cas 12..25 فيكون Tarif = 1500 (ص 97).",
      source: "PDF p. 97"
    }
  ],
  flashcards: [
    {
      fr: "Si ... Alors ... FinSi",
      defFr: "Structure alternative simple : exécute les instructions seulement si la condition est vraie.",
      ar: "شرط بسيط ينفّذ التعليمات فقط إذا تحقق الشرط (ص 78)."
    },
    {
      fr: "Si ... Alors ... Sinon ... FinSi",
      defFr: "Structure alternative complète : choisit entre deux blocs selon la vérité de la condition.",
      ar: "شرط كامل يختار بين كتلتين (ص 79)."
    },
    {
      fr: "Conditions composées",
      defFr: "Plusieurs conditions simples reliées par ET, OU et NON.",
      ar: "ربط شروط بسيطة بالعوامل المنطقية ET و OU و NON (ص 89)."
    },
    {
      fr: "Selon ... Faire ... FinSelon",
      defFr: "Structure alternative comparant une variable scalaire (entier/caractère) à plusieurs cas.",
      ar: "اختيار متعدد لمتغير واحد مقابل قيم أو مجالات (ص 93)."
    }
  ],
  fiche: [
    {
      titleFr: "Si simple & complet",
      bodyFr: "Si cond Alors ... FinSi\nSi cond Alors ... Sinon ... FinSi",
      ar: "شرط بفرع واحد أو فرعين."
    },
    {
      titleFr: "Conditions composées",
      bodyFr: "(c1) ET (c2) | (c1) OU (c2) | NON(c1)",
      ar: "كل مقارنة داخل قوسين ثم نربطها."
    },
    {
      titleFr: "Selon",
      bodyFr: "Selon var Faire\n  Cas v1, v2 : ...\n  Cas a..b : ...\n  Sinon : ...\nFinSelon",
      ar: "يعمل مع Entier و Caractère فقط."
    }
  ]
};
