/* ==========================================================================
   algo/exercices.js — تمارين TD (النص مكتوب بالفرنسية كما في السلاسل)
   كل تمرين: نص التمرين + تسمية المصدر (TD n, Ex k) + حل مُصادَق عليه
   (خوارزمية بالفرنسية + شرح عربي) + مدخلات تجريبية وناتج متوقع
   تم التحقق منها بتشغيل الحل على محرّك الموقع نفسه
   (tests/algo-solutions.test.js — انظر جدول التحقق في README).
   ========================================================================== */

"use strict";

window.ALGO_EXOS = [

  /* ================= TD 1 ================= */
  {
    id: "td1e1", chap: "algo1", src: "TD 1 — Ex 1",
    statementFr: "Quelles seront les valeurs des variables A et B après exécution des instructions suivantes ?\nVariables A, B : Entier ; X, Y : Reel\nA ← 5 ; X ← 7 ; B ← A + 4 ; A ← A + 1 ; Y ← X/2 ; B ← A – 4",
    solutionCode: `Algorithme TD1Ex1
Variables A, B : Entier
Variables X, Y : Reel
Debut
   A ← 5
   X ← 7
   B ← A + 4
   A ← A + 1
   Y ← X/2
   B ← A - 4
   Ecrire("A= ", A, "B= ", B, "Y= ", Y)
Fin`,
    solutionAr: "نتتبع سطراً سطراً: A=5 ثم X=7 ثم B=5+4=9 ثم A تصبح 6 ثم Y=7/2=3.5 (قسمة عادية) وأخيراً B=6-4=2. الناتج النهائي: A=6 وB=2 وY=3.5. الفكرة: الإسناد يقرأ القيم الحالية في لحظته.",
    demoInputs: [],
    expectedOutput: "A= 6 B= 2 Y= 3.5",
  },
  {
    id: "td1e2", chap: "algo1", src: "TD 1 — Ex 2",
    statementFr: "Quelles seront les valeurs des variables A, B et C après exécution des instructions suivantes ?\nVariables A, B, C : Entier\nA ← 3 ; B ← 10 ; C ← A + B ; B ← A - B ; A ← C ; A ← C Div B ; A ← C Mod A",
    solutionCode: `Algorithme TD1Ex2
Variables A, B, C : Entier
Debut
   A ← 3
   B ← 10
   C ← A + B
   B ← A - B
   A ← C
   A ← C Div B
   A ← C Mod A
   Ecrire("A= ", A, "B= ", B, "C= ", C)
Fin`,
    solutionAr: "التتبع: C=3+10=13 ثم B=3-10=-7 ثم A=C=13 ثم A=13 Div (-7): القسمة الصحيحة بالاقتطاع نحو الصفر تعطي -1، وأخيراً A=13 Mod (-1) = 0. الناتج: A=0 وB=-7 وC=13. لاحظ قاعدة Div/Mod مع السالب (اقتطاع نحو الصفر والباقي بإشارة المقسوم).",
    demoInputs: [],
    expectedOutput: "A= 0 B= -7 C= 13",
  },
  {
    id: "td1e5a", chap: "algo1", src: "TD 1 — Ex 5.1",
    statementFr: "Écrire un algorithme permettant de calculer le périmètre d'un cercle.",
    solutionCode: `Algorithme Perimetre
Constante Pi ← 3.14
Variable Rayon : Entier
Variable Perimetre : Reel
Debut
   Ecrire('Saisir la valeur du rayon : ')
   Lire(Rayon)
   Perimetre ← 2 * Pi * Rayon
   Ecrire('Le perimetre du cercle est : ', Perimetre)
Fin`,
    solutionAr: "محيط الدائرة = 2 × π × نصف القطر. نصرّح Pi ثابتاً كما في مثال المقرر (Surface d'un cercle) وRayon مدخلاً وPerimetre مخرجاً من نوع Réel. جرّب Rayon=5: الناتج 31.4.",
    demoInputs: ["5"],
    expectedOutput: "Saisir la valeur du rayon : \nLe perimetre du cercle est : 31.4",
  },
  {
    id: "td1e5b", chap: "algo1", src: "TD 1 — Ex 5.2",
    statementFr: "Écrire un algorithme qui demande un nombre à l'utilisateur, puis qui calcule et affiche le carré de ce nombre.",
    solutionCode: `Algorithme Carre
Variable n, c : Reel
Debut
   Ecrire('Donner un nombre : ')
   Lire(n)
   c ← n * n
   Ecrire('Le carre de ', n, ' est : ', c)
Fin`,
    solutionAr: "المربع = العدد مضروباً بنفسه. نوع Réel يقبل الأعداد العشرية أيضاً. جرّب 4.5: الناتج 20.25.",
    demoInputs: ["4.5"],
    expectedOutput: "Donner un nombre : \nLe carre de 4.5 est : 20.25",
  },
  {
    id: "td1e7a", chap: "algo1", src: "TD 1 — Ex 7.1",
    statementFr: "Écrire un algorithme permettant d'échanger les valeurs de deux variables A et B, et ce quel que soit leur contenu préalable.",
    solutionCode: `Algorithme Echange
Variables A, B, C : Entier
Debut
   Ecrire('Donner A : ')
   Lire(A)
   Ecrire('Donner B : ')
   Lire(B)
   C ← A
   A ← B
   B ← C
   Ecrire('A = ', A, ' et B = ', B)
Fin`,
    solutionAr: "حيلة المتغير المساعد C (نفس منطق مثال المقرر « Avant échange / Après échange »): نحفظ A في C قبل أن نفقد قيمتها، ثم A ← B ثم B ← C. بترتيب آخر ستُفقد القيمة القديمة لـ A.",
    demoInputs: ["3", "8"],
    expectedOutput: "Donner A : \nDonner B : \nA = 8 et B = 3",
  },

  /* ================= TD 2 ================= */
  {
    id: "td2e1", chap: "algo2", src: "TD 2 — Ex 1.1",
    statementFr: "Écrire un algorithme qui demande un nombre à l'utilisateur, et l'informe ensuite si ce nombre est positif ou négatif.",
    solutionCode: `Algorithme Signe
Variable n : Reel
Debut
   Ecrire('Donner un nombre : ')
   Lire(n)
   Si (n >= 0) alors
      Ecrire('ce nombre est positif ou nul')
   Sinon
      Ecrire('ce nombre est negatif')
   Finsi
Fin`,
    solutionAr: "شرطان حصريان بالـ Si…Sinon: لاحظ استخدام >= لتضمين الصفر في الحالة الموجبة (مثال Test 2 في المقرر يستعمل x > 0 ويسمّي الحالة الثانية « négatif ou nul » — كلا الاختيارين صحيح بشرط أن تُسمّي الحالتين بدقة).",
    demoInputs: ["-7.2"],
    expectedOutput: "Donner un nombre : \nce nombre est negatif",
  },
  {
    id: "td2e3", chap: "algo2", src: "TD 2 — Ex 3",
    statementFr: "Écrire un algorithme qui saisit au clavier deux réels a et b, et calcule et affiche la valeur du maximum de ces deux nombres.",
    solutionCode: `Algorithme MaxDeux
Variables a, b, max : Reel
Debut
   Ecrire('Saisir a : ')
   Lire(a)
   Ecrire('Saisir b : ')
   Lire(b)
   Si (a > b) alors
      max ← a
   Sinon
      max ← b
   Finsi
   Ecrire('Le maximum de ', a, ' et de ', b, ' est ', max)
Fin`,
    solutionAr: "نفس بنية مثال المقرر « Maximum de deux entiers » لكن بنوع Réel يقبل الأعداد العشرية مثل 34.8 و134.9 كما في نص التمرين.",
    demoInputs: ["34.8", "134.9"],
    expectedOutput: "Saisir a : \nSaisir b : \nLe maximum de 34.8 et de 134.9 est 134.9",
  },
  {
    id: "td2e4", chap: "algo2", src: "TD 2 — Ex 4",
    statementFr: "Écrire un algorithme qui demande un nombre entier à l'utilisateur et qui lui répond si le nombre est pair ou impair.",
    solutionCode: `Algorithme Parite
Variable n : Entier
Debut
   Ecrire('Donner un entier : ')
   Lire(n)
   Si (n Mod 2 = 0) alors
      Ecrire(n, ' est pair')
   Sinon
      Ecrire(n, ' est impair')
   Finsi
Fin`,
    solutionAr: "فكرة Mod من المقرر: الباقي على 2 يساوي 0 → زوجي، وإلا فردي. جرّب 7 → impair و 10 → pair. للأعداد السالبة: Mod تعطي الباقي بإشارة المقسوم لكن 0 تبقى 0 لذا يعمل الشرط صح.",
    demoInputs: ["7"],
    expectedOutput: "Donner un entier : \n7 est impair",
  },
  {
    id: "td2e6", chap: "algo2", src: "TD 2 — Ex 6.2",
    statementFr: "Écrire un algorithme qui affiche les appréciations suivantes suivant l'intervalle de notes (0..20) : < 10 : non réussi ; [10, 12[ : passable ; [12, 14[ : assez bien ; [14, 16[ : bien ; [16, 18[ : très bien ; >= 18 : très bien avec félicitations.",
    solutionCode: `Algorithme Appreciation
Variable note : Reel
Debut
   Ecrire('Donner la note (0 a 20) : ')
   Lire(note)
   Si (note < 10) alors
      Ecrire('non reussi')
   Sinon Si (note < 12) alors
      Ecrire('passable')
   Sinon Si (note < 14) alors
      Ecrire('assez bien')
   Sinon Si (note < 16) alors
      Ecrire('bien')
   Sinon Si (note < 18) alors
      Ecrire('tres bien')
   Sinon
      Ecrire('tres bien avec felicitations')
   Finsi
Fin`,
    solutionAr: "سلسلة Sinon Si كما في مثال Commission بالمقرر: نتفحص الحدود تصاعدياً، فأول شرط يتحقق يحدد الفئة — بفضل ترتيب الشروط لا نحتاج كتابة الحد الأدنى في كل مقارنة. جرّب note=15 (طلب التمرين): « bien ».",
    demoInputs: ["15"],
    expectedOutput: "Donner la note (0 a 20) : \nbien",
  },

  /* ================= TD 3 ================= */
  {
    id: "td3e2a", chap: "algo3", src: "TD 3 — Ex 2.1",
    statementFr: "Écrire un algorithme qui demande un nombre de départ, et qui calcule la somme des entiers jusqu'à ce nombre. Exemple : si l'on entre 5, le programme doit calculer : 1 + 2 + 3 + 4 + 5 = 15.",
    solutionCode: `Algorithme SommeEntiers
Variables N, S, i : Entier
Debut
   Ecrire('Donner N : ')
   Lire(N)
   S ← 0
   Pour i de 1 à N
      S ← S + i
   FinPour
   Ecrire('La somme de 1 a ', N, ' est : ', S)
Fin`,
    solutionAr: "عدد الدورات معلوم (من 1 إلى N) → حلقة Pour كما يوصي المقرر. نمط المُراكم: S ← 0 قبل الحلقة ثم S ← S + i داخلها. جرّب N=5 → 15.",
    demoInputs: ["5"],
    expectedOutput: "Donner N : \nLa somme de 1 a 5 est : 15",
  },
  {
    id: "td3e2b", chap: "algo3", src: "TD 3 — Ex 2.2",
    statementFr: "Écrire un algorithme qui demande un nombre de départ, et qui calcule sa factorielle. La factorielle de 8, notée 8 !, vaut 1 x 2 x 3 x 4 x 5 x 6 x 7 x 8.",
    solutionCode: `Algorithme Factoriel2
Variables N, i, F : Entier
Debut
   Ecrire('Donner N : ')
   Lire(N)
   F ← 1
   Pour i de 1 à N
      F ← F * i
   FinPour
   Ecrire('Le factoriel de ', N, ' est : ', F)
Fin`,
    solutionAr: "نفس حل المقرر حرفياً (Algorithme Factoriel): نابض الضرب F يبدأ بـ 1 — لو بدأ بـ 0 لتبدّد النتيجة كلها. جرّب N=8 → 40320.",
    demoInputs: ["8"],
    expectedOutput: "Donner N : \nLe factoriel de 8 est : 40320",
  },
  {
    id: "td3e7", chap: "algo3", src: "TD 3 — Ex 7",
    statementFr: "Un nombre différent de 1 est premier lorsqu'il n'est divisible que par 1 et par lui-même. Écrire un algorithme qui lit un nombre et détermine s'il est premier ou non.",
    solutionCode: `Algorithme Premier
Variables n, i : Entier
Variable prem : Booleen
Debut
   Ecrire('Donner un entier n >= 2 : ')
   Lire(n)
   prem ← VRAI
   i ← 2
   TantQue (prem) ET (i * i <= n) Faire
      Si (n Mod i = 0) alors
         prem ← FAUX
      Sinon
         i ← i + 1
      Finsi
   FinTantQue
   Si prem alors
      Ecrire(n, ' est premier')
   Sinon
      Ecrire(n, " n'est pas premier")
   Finsi
Fin`,
    solutionAr: "نفحص القسمة على 2، 3، 4… حتى جذر n (الشرط i*i <= n يكفي رياضياً ويوفر دورات). عند أول قاسم نضع prem ← FAUX فتتوقف الحلقة بشرط prem. جرّب 13 → premier و 15 → divisible par 3.",
    demoInputs: ["13"],
    expectedOutput: "Donner un entier n >= 2 : \n13 est premier",
  },
  {
    id: "td3e4", chap: "algo3", src: "TD 3 — Ex 4",
    statementFr: "Écrire un algorithme qui demande un nombre compris entre 10 et 20, jusqu'à ce que la réponse convienne. En cas de réponse supérieure à 20, on fera apparaître un message « Plus petit ! », et inversement « Plus grand ! » si le nombre est inférieur à 10.",
    solutionCode: `Algorithme Devine
Variable n : Entier
Debut
   Repeter
      Ecrire('Donner un nombre entre 10 et 20 : ')
      Lire(n)
      Si (n > 20) alors
         Ecrire('Plus petit !')
      Sinon Si (n < 10) alors
         Ecrire('Plus grand !')
      Finsi
   Jusqua (n >= 10) ET (n <= 20)
   Ecrire('Merci ! ', n, ' convient')
Fin`,
    solutionAr: "القراءة يجب أن تحدث مرة على الأقل قبل الفحص → Répéter…Jusqu'à حسب قاعدة اختيار الحلقة في المقرر. الشرط النهائي مركّب بـ ET (كما في درس الشروط المركّبة): يتوقف فقط عند 10..20.",
    demoInputs: ["25", "3", "14"],
    expectedOutput: "Donner un nombre entre 10 et 20 : \nPlus petit !\nDonner un nombre entre 10 et 20 : \nPlus grand !\nDonner un nombre entre 10 et 20 : \nMerci ! 14 convient",
  },
  {
    id: "td3e5", chap: "algo3", src: "TD 3 — Ex 5",
    statementFr: "Écrire un algorithme qui demande successivement 20 nombres à l'utilisateur, et qui lui dise ensuite quel était le plus grand parmi ces 20 nombres.",
    solutionCode: `Algorithme PlusGrand
Variables n, i, max : Entier
Debut
   Ecrire('Entrez le nombre numero 1 : ')
   Lire(max)
   Pour i de 2 à 20
      Ecrire('Entrez le nombre numero ', i, ' : ')
      Lire(n)
      Si (n > max) alors
         max ← n
      Finsi
   FinPour
   Ecrire('Le plus grand de ces nombres est : ', max)
Fin`,
    solutionAr: "نقرأ العدد الأول مباشرة في max ثم نقارن كل جديد به ونستبدله عند الأكبر — نمط « maximum جارٍ » يقابل مثال Maximum بالمقرر لكن داخل حلقة لأن العدد معلوم (20) → Pour. جرّب بقائمة قيم شاملة أكبر رقم 94.",
    demoInputs: ["12", "94", "45", "8", "67", "1", "3", "9", "27", "55", "71", "13", "4", "88", "6", "17", "29", "5", "31", "41"],
    expectedOutput: "Entrez le nombre numero 1 : \nEntrez le nombre numero 2 : \nEntrez le nombre numero 3 : \nEntrez le nombre numero 4 : \nEntrez le nombre numero 5 : \nEntrez le nombre numero 6 : \nEntrez le nombre numero 7 : \nEntrez le nombre numero 8 : \nEntrez le nombre numero 9 : \nEntrez le nombre numero 10 : \nEntrez le nombre numero 11 : \nEntrez le nombre numero 12 : \nEntrez le nombre numero 13 : \nEntrez le nombre numero 14 : \nEntrez le nombre numero 15 : \nEntrez le nombre numero 16 : \nEntrez le nombre numero 17 : \nEntrez le nombre numero 18 : \nEntrez le nombre numero 19 : \nEntrez le nombre numero 20 : \nLe plus grand de ces nombres est : 94",
  },
];
