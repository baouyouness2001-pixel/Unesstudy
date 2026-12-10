/* ==========================================================================
   algo/fiche.js — فشيت المراجعة (Algorithmique) — قابلة للطباعة
   القواعد الأساسية فقط، مأخوذة من المقرر. تُعرض في التبويب « Fiche »
   وتُطبع مباشرة من المتصفح (زر الطباعة).
   ========================================================================== */

"use strict";

window.ALGO_FICHE = {
  titleFr: "Algorithmique — Fiche de révision",
  titleAr: "فشيت مراجعة الخوارزميات",
  sections: [

    {
      hFr: "Chapitre 1 — Les éléments de base",
      hAr: "عناصر الخوارزمية الأساسية",
      items: [
        { code: "Algorithme Nom\nConstante Pi ← 3.14\nVariable a, b : Entier\nDébut\n   Actions\nFin",
          fr: "Structure générale : déclarations puis manipulation.",
          ar: "الهيكل العام: تصريحات ثم معالجة بين Début و Fin." },
        { fr: "Types : Entier (5, -12) · Réel (3.14) · Caractère ('A') · Booléen (VRAI/FAUX).",
          ar: "الأنواع الأربعة الأساسية." },
        { fr: "Affectation : Variable ← Valeur (une seule valeur à un instant donné).",
          ar: "الإسناد ← يخزّن قيمة واحدة في المتغير." },
        { fr: "Dialogue : Écrire('message', x) pour afficher, Lire(x) pour saisir.",
          ar: "Écrire للعرض وLire للقراءة." },
        { fr: "Opérateurs : + - * / et comparaisons = <> < > <= >= et logiques et/ou/non.",
          ar: "الحسابية والمقارنة والمنطقية." },
        { fr: "Div / Mod : 7 Div 2 = 3 ; 7 Mod 2 = 1 (reste). Mod 2 = 0 → nombre pair.",
          ar: "Div خارج القسمة الصحيحة وMod الباقي." },
        { fr: "Priorités : * / div mod avant + - ; même priorité → gauche ; parenthèses d'abord.",
          ar: "الأولويات: الضرب والقسمة أولاً، المتساوي من اليسار، الأقواس أولاً." },
      ],
    },

    {
      hFr: "Chapitre 2 — Structures alternatives",
      hAr: "التراكيب البديلة",
      items: [
        { code: "Si condition Alors\n   …\nSinon\n   …\nFinSi",
          fr: "Choix entre deux blocs exclusifs.",
          ar: "اختيار بين كتلتين حصريتين." },
        { code: "Si c1 Alors\n   …\nSinon Si c2 Alors\n   …\nSinon\n   …\nFinSi",
          fr: "Cas multiples (comme l'exemple Commission du cours).",
          ar: "حالات متعددة — مثل مثال Commission بالمقرر." },
        { code: "Selon x Faire\n   Cas 1, 2: …\n   Cas 3..5: …\n   Sinon: …\nFinSelon",
          fr: "Compare une variable à des constantes (entier/caractère) ; valeurs multiples ou intervalle.",
          ar: "مقارنة متغير بقيم: قيم مفصولة أو مدى 3..5 وSinon للباقي." },
        { fr: "Conditions composées : (x >= 2) ET (x <= 6) — jamais 2 <= x <= 6.",
          ar: "الشروط المركّبة بـ ET/OU/NON وليس بالشكل الرياضي." },
      ],
    },

    {
      hFr: "Chapitre 3 — Structures répétitives",
      hAr: "التراكيب التكرارية",
      items: [
        { code: "i ← 0\nTantQue (i < 300) Faire\n   …\n   i ← i + 1\nFinTantque",
          fr: "Test avant chaque tour (peut tourner 0 fois) — initialisation + incrémentation obligatoires.",
          ar: "فحص قبل الدورة — التهيئة قبلها والزيادة داخلها إجبارية." },
        { code: "Répéter\n   …\nJusqu'à condition",
          fr: "Test après le corps : au moins une exécution ; on s'arrête quand la condition devient vraie.",
          ar: "الفحص في الأخير — تنفيذ مرة واحدة على الأقل والتوقف عند تحقق الشرط." },
        { code: "Pour i de 1 à N [pas p]\n   …\nFinPour",
          fr: "Nombre d'itérations connu ; PAS par défaut = +1.",
          ar: "لعدد تكرارات معلوم — الخطوة الافتراضية +1." },
        { fr: "Choisir : connu → Pour ; au moins une fois → Répéter ; sinon → TantQue.",
          ar: "شجرة اختيار الحلقة من المقرر." },
        { fr: "Équivalences : Répéter R Jusqu'à T ≡ R puis TantQue non(T) R ; Pour ⊂ TantQue.",
          ar: "التكافؤ بعكس الشرط، وPour حالة خاصة من TantQue." },
        { fr: "Boucle infinie : condition jamais fausse (compteur mal mis à jour) — l'outil du site la détecte et s'arrête.",
          ar: "الحلقة اللانهائية — أداة الموقع توقفها برسالة عربية." },
      ],
    },
  ],
};
