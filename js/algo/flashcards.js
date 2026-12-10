/* ==========================================================================
   algo/flashcards.js — بطاقات المراجعة (مصطلح/سؤال بالفرنسية + تعريف + شرح عربي)
   المصدر: تعريفات وقواعد المقرر حرفياً. التكرار المتباعد يُديره app.js.
   ========================================================================== */

"use strict";

window.ALGO_FLASHCARDS = [

  /* ---------- Chapitre 1 ---------- */
  { chap: "algo1", front: "Algorithme", back: "Une suite d'instructions qui, une fois exécutée correctement, conduit à un résultat donné.",
    ar: "سلسلة تعليمات مرتّبة تؤدي عند تنفيذها الصحيح إلى نتيجة معطاة." },
  { chap: "algo1", front: "Langage de programmation", back: "Ensemble fini de mots réservés permettant de traduire les instructions de l'algorithme.",
    ar: "مجموعة محدودة من الكلمات المحجوزة لترجمة تعليمات الخوارزمية." },
  { chap: "algo1", front: "Programme source", back: "Le premier résultat de la traduction d'un algorithme en un langage évolué — non exécutable directement.",
    ar: "أول نتيجة لترجمة الخوارزمية — لا ينفّذه الحاسوب مباشرة." },
  { chap: "algo1", front: "Compilateur", back: "Programme spécial qui produit un programme exécutable (programme objet) à partir du programme source.",
    ar: "برنامج يحوّل المصدر إلى برنامج تنفيذي (objet)." },
  { chap: "algo1", front: "Objet", back: "Toute partie identifiable de l'information : caractérisé par son nom, son type et sa valeur.",
    ar: "كل معلومة قابلة للتمييز: اسم + نوع + قيمة." },
  { chap: "algo1", front: "Constante", back: "Référence à une valeur invariante dans le programme. Ex : Constante Pi ← 3.14",
    ar: "قيمة ثابتة لا تتغير أثناء التنفيذ." },
  { chap: "algo1", front: "Variable", back: "Référence (adresse mémoire) où sont stockées des valeurs variables — une seule valeur à un instant donné.",
    ar: "صندوق في الذاكرة يحمل قيمة واحدة في كل لحظة ويمكن تغييرها." },
  { chap: "algo1", front: "Type Entier", back: "Ensemble des nombres entiers positifs ou négatifs (sans virgule).",
    ar: "الأعداد الصحيحة بدون فاصلة، موجبة أو سالبة." },
  { chap: "algo1", front: "Type Réel", back: "Ensemble des nombres réels — les nombres décimaux sans limitation.",
    ar: "الأعداد العشرية (بفاصلة) مثل 3.14." },
  { chap: "algo1", front: "Type Booléen", back: "Objets qui ne peuvent prendre que deux valeurs : vrai ou faux.",
    ar: "قيمتان فقط: VRAI أو FAUX." },
  { chap: "algo1", front: "Affectation ←", back: "Stockage d'une valeur à un endroit spécifique (variable) : Variable ← Valeur.",
    ar: "تخزين قيمة في متغير — القيمة الجديدة تحل محل القديمة." },
  { chap: "algo1", front: "Lire(Variable)", back: "Instruction qui indique que la donnée doit être lue (saisie) par le système.",
    ar: "قراءة قيمة من المستخدم وتخزينها في المتغير." },
  { chap: "algo1", front: "Écrire (…)", back: "Instruction qui affiche des informations à l'écran : variable ou 'message'.",
    ar: "عرض رسالة أو قيمة على الشاشة." },
  { chap: "algo1", front: "DIV", back: "Donne le résultat de la division entière : 7 DIV 2 = 3.",
    ar: "خارج القسمة الصحيحة بدون الفاصلة." },
  { chap: "algo1", front: "MOD (Modulo)", back: "Donne le reste de la division entière : 7 MOD 2 = 1.",
    ar: "باقي القسمة الصحيحة — مفيد لاكتشاف الزوجية (Mod 2 = 0)." },
  { chap: "algo1", front: "Priorité des opérateurs", back: "* / div mod avant + et - ; même priorité → de gauche à droite ; parenthèses d'abord.",
    ar: "الضرب والقسمة قبل الجمع والطرح، والمتساوي من اليسار، والأقواس أولاً." },

  /* ---------- Chapitre 2 ---------- */
  { chap: "algo2", front: "Si … Alors … FinSi", back: "Structure alternative simple : le bloc s'exécute si la condition est vérifiée, sinon il est ignoré.",
    ar: "إذا تحقق الشرط تُنفّذ الكتلة وإلا تُتجاهل." },
  { chap: "algo2", front: "Si … Sinon … FinSi", back: "Structure complète : un des deux blocs s'exécute — jamais les deux.",
    ar: "احتمالان حصريان: إما الأولى أو الثانية." },
  { chap: "algo2", front: "Si imbriqués", back: "Un Si à l'intérieur d'un autre Si — pour plus de deux choix.",
    ar: "Si داخل Si لحالات متعددة — كل مستوى له FinSi." },
  { chap: "algo2", front: "Condition composée", back: "Plusieurs conditions simples reliées par ET, OU, NON. Ex : (x >= 2) ET (x <= 6).",
    ar: "شروط بسيطة مربوطة بعمليات منطقية." },
  { chap: "algo2", front: "Selon … Faire … FinSelon", back: "Compare une même variable à plusieurs valeurs constantes (entier ou caractère) ; Sinon pour les autres cas.",
    ar: "اختيار أنظف من سلسلة Si — قيم Cas ثوابت مع مدى a..b وSinon لما تبقى." },

  /* ---------- Chapitre 3 ---------- */
  { chap: "algo3", front: "TantQue … Faire … FinTantque", back: "Répète les instructions tant que la condition est vraie — test avant chaque tour (0 exécution possible).",
    ar: "تكرار ما دام الشرط صحيحاً — الفحص قبل الدورة، وقد لا تنفّذ إطلاقاً." },
  { chap: "algo3", front: "Répéter … Jusqu'à", back: "Exécute les instructions jusqu'à ce que la condition soit vraie — au moins une exécution.",
    ar: "الفحص في الأخير — الكتلة تنفّذ مرة واحدة على الأقل." },
  { chap: "algo3", front: "Pour … FinPour", back: "Répète en faisant évoluer un compteur entre une valeur initiale et une valeur finale ; PAS par défaut = +1.",
    ar: "عدّاد من قيمة إلى أخرى — للعدد المعروف مسبقاً، والخطوة الافتراضية +1." },
  { chap: "algo3", front: "Boucle infinie", back: "Boucle dont la condition reste toujours vraie (compteur mal mis à jour) — le programme ne s'arrête jamais.",
    ar: "شرط لا يتحقق أبداً لأن المتغير لا يقترب من التوقف — الموقع يوقفها برسالة عربية." },
  { chap: "algo3", front: "Valeur sentinelle", back: "Valeur particulière (ex : 0) qui arrête une saisie : Tantque Nombre <> 0 faire …",
    ar: "قيمة اتفاقية توقف القراءة — نسيان إعادة Lire داخل الحلقة يسبب حلقة لا نهائية." },
  { chap: "algo3", front: "Boucles imbriquées", back: "Une boucle dans une autre : la boucle intérieure s'exécute entièrement à chaque tour de l'extérieure.",
    ar: "الداخلية تكتمل كلها في كل دورة خارجية." },
  { chap: "algo3", front: "Équivalence des boucles", back: "Répéter R Jusqu'à T ≡ R puis TantQue non(T) R ; Pour ⊂ TantQue (la réciproque est fausse).",
    ar: "الحلقات تتكافأ بعكس الشرط، وPour حالة خاصة من TantQue." },
];
