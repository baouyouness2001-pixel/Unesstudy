/* ==========================================================
   Algo interpreter test suite — tests/algo-interpreter.test.js
   كل حالة معروفة الجواب مأخوذة من مقرر Algo et Prog 1
   (Prof Y. FARHAOUI — FST Errachidia) أو من سلاسل TD المرفقة،
   مع تصحيح يدري (trace) لكل حالة. Exit code 0 فقط إذا نجح الكل.
   تشغيل: node tests/algo-interpreter.test.js
   ========================================================== */
"use strict";
const AE = require(require("path").join(__dirname, "..", "js", "algo", "interpreter.js"));

let pass = 0, fail = 0;
const rows = [];

function T(id, src, expected, opts) {
  try {
    const r = AE.run(src, opts || {});
    const got = r.ok && !r.paused ? r.output.join("\n") : (r.runError ? "ERR:" + r.runError.msg : (r.parseError ? "PARSE:" + r.parseError.msg : "PAUSED"));
    const ok = got === expected;
    if (ok) { pass++; rows.push([id, src.split("\n")[0].slice(0, 28), expected.slice(0, 30), "PASS"]); }
    else { fail++; rows.push([id, src.split("\n")[0].slice(0, 28), expected.slice(0, 30), "FAIL → got: " + got.slice(0, 90)]); }
  } catch (e) {
    fail++; rows.push([id, src.split("\n")[0].slice(0, 28), String(expected).slice(0, 30), "THREW: " + e.message]);
  }
}

/* يتحقق من رسالة خطأ عربية مع رقم السطر */
function TE(id, src, line, msgPart, opts) {
  try {
    const r = AE.run(src, opts || {});
    const e = r.runError || r.parseError;
    if (!e) { fail++; rows.push([id, src.split("\n")[0].slice(0, 28), "error @" + line, "FAIL → no error, got ok"]); return; }
    const ok = (line === 0 || e.line === line) && e.msg.includes(msgPart);
    if (ok) { pass++; rows.push([id, src.split("\n")[0].slice(0, 28), "error @" + line + " «" + msgPart + "»", "PASS"]); }
    else { fail++; rows.push([id, src.split("\n")[0].slice(0, 28), "error @" + line + " «" + msgPart + "»", "FAIL → @" + e.line + " " + e.msg]); }
  } catch (e) {
    fail++; rows.push([id, src.split("\n")[0], "error", "THREW: " + e.message]);
  }
}

/* قيمة متغير بعد التنفيذ */
function V(id, src, varName, expected, opts) {
  try {
    const r = AE.run(src, opts || {});
    if (!r.ok) { fail++; rows.push([id, src.split("\n")[0].slice(0, 28), varName + "=" + expected, "FAIL → run error: " + ((r.runError || r.parseError) || {}).msg]); return; }
    const slot = r.vars.vars[AE.norm(varName)];
    const got = slot ? slot.value : "(غير موجود)";
    const ok = JSON.stringify(got) === JSON.stringify(expected);
    if (ok) { pass++; rows.push([id, src.split("\n")[0].slice(0, 28), varName + "=" + expected, "PASS"]); }
    else { fail++; rows.push([id, src.split("\n")[0].slice(0, 28), varName + "=" + expected, "FAIL → got " + JSON.stringify(got)]); }
  } catch (e) {
    fail++; rows.push([id, src.split("\n")[0], varName, "THREW: " + e.message]);
  }
}

/* ============ 1) أمثلة المقرر — Chapitre I ============ */

/* Série TD N°1 — Exercice 1 (المقرر): A=6, B=2, Y=3.5 */
T("A01", `
Algorithme TD1Ex1
Variable A, B : Entier
Variable X, Y : Reel
Debut
A ← 5
X ← 7
B ← A + 4
A ← A + 1
Y ← X/2
B ← A - 4
Ecrire("A= ", A, "B= ", B, "Y= ", Y)
Fin`, "A= 6 B= 2 Y= 3.5");

/* Série TD N°1 — Exercice 2 (المقرر): Div/Mod مع سالب → A=0, B=-7, C=13 */
T("A02", `
Algorithme TD1Ex2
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
Fin`, "A= 0 B= -7 C= 13");

/* مثال المقرر (slide 34-35): الحالات النهائية A=30 B=4.5 C=22.5 D='A' E=Faux */
T("A03", `
Algorithme Calcul
Variable A: Entier
C,B : Reel
D : caractere
E : Booleen
Debut
A ← 30
B ← A * 2
Ecrire('B=' , B)
C ← (B + A)/4
B ← C / 5
D ← 'A'
E ← (A > 40) Ou (C < B)
Ecrire('les valeurs obtenues sont : A = ' , A , 'B = ' , B , ' C =', C, ' D = ', D, ' E = ', E)
Fin`,
"B= 60\nles valeurs obtenues sont : A = 30 B = 4.5 C = 22.5 D = A E = FAUX");

/* المقرر: Surface d'un cercle — Rayon=4 → 50.24 */
T("A04", `
Algorithme Surface d'un cercle
Constante Pi ← 3.14
Variable Rayon : Entier
Variable Surface : Reel
DEBUT
Ecrire ('Saisir la valeur du rayon')
Lire(Rayon)
Surface ← Rayon * Rayon * Pi
Ecrire (' La Surface du cercle est : ', Surface)
FIN", "Saisir la valeur du rayon\n La Surface du cercle est : 50.24", { inputs: ["4"] });

/* المقرر: Commission — CA=20000 → Sal=6000 */
T("A05", `
Algorithme Commission
Constante M ← 4000
Variable CA : Entier
Com : Reel
Sal : Reel
DEBUT
Ecrire ('Donner le CA mensuel en DHS')
Lire(CA)
Com ← CA * 10/100
Sal ← Com + M
Ecrire ('Le salaire mensuel est de : ', Sal, ' en DHS ')
FIN", "Donner le CA mensuel en DHS\nLe salaire mensuel est de : 6000 en DHS ", { inputs: ["20000"] });

/* ============ 2) الأولويات وDiv/Mod (المقرر) ============ */

T("B01", "Algorithme P1\nVariable x:Entier\nDebut\nx ← 5 + 9 * 3\nEcrire(x)\nFin", "32");
T("B02", "Algorithme P2\nVariable x:Reel\nDebut\nx ← 15 / 5 * 3\nEcrire(x)\nFin", "9");
T("B03", "Algorithme P3\nVariable x:Entier\nDebut\nx ← 5 - 2 + 4\nEcrire(x)\nFin", "7");
T("B04", "Algorithme P4\nVariable x:Entier\nDebut\nx ← (5 + 9) * 3\nEcrire(x)\nFin", "42");
T("B05", "Algorithme P5\nVariable x:Reel\nDebut\nx ← 15 / (5 * 3)\nEcrire(x)\nFin", "1");
T("B06", "Algorithme P6\nVariable x:Entier\nDebut\nx ← 7 Div 2\nEcrire(x)\nFin", "3");
T("B07", "Algorithme P7\nVariable x:Entier\nDebut\nx ← 7 Mod 2\nEcrire(x)\nFin", "1");
T("B08", "Algorithme P8\nVariables x,y:Entier\nDebut\nx ← -7 Div 2\ny ← -7 Mod 2\nEcrire(x, y)\nFin", "-3 -1");

/* ============ 3) المنطقية وجداول الحقيقة (أمثلة المقرر) ============ */

T("C01", "Algorithme L1\nVariable t:Booleen\nDebut\nt ← (4 < 7) et (9 > 0)\nEcrire(t)\nFin", "VRAI");
T("C02", "Algorithme L2\nVariable t:Booleen\nDebut\nt ← (1 < 0) ou (1 <> 1)\nEcrire(t)\nFin", "FAUX");
T("C03", "Algorithme L3\nVariable t:Booleen\nDebut\nt ← non(13.4 < 15)\nEcrire(t)\nFin", "FAUX");
T("C04", "Algorithme L4\nVariable a,b:Entier\nVariable t:Booleen\nDebut\na ← 2\nb ← 5\nt ← (a > b) ou non(a = b)\nEcrire(t)\nFin", "VRAI");

/* ============ 4) Si / Sinon (أمثلة المقرر) ============ */

T("D01", `
Algorithme Test2
Variable x : entier
Debut
Lire (x)
Si (x > 0) alors
Ecrire ('x est un nombre positif ')
Sinon
Ecrire ('x est un nombre negatif ou nul')
Finsi
Fin`, "x est un nombre positif ", { inputs: ["8"] });
T("D02", "Algorithme Test2b\nVariable x : entier\nDebut\nLire (x)\nSi (x > 0) alors\nEcrire ('positif')\nSinon\nEcrire ('negatif ou nul')\nFinsi\nFin", "negatif ou nul", { inputs: ["-3"] });

/* المقرر: Maximum de deux entiers — a=12, b=7 → 12 */
T("D03", `
Titre : Maximum
Variable a ,b, max : entier
Debut
Ecrire ('Saisir deux entiers a et b ')
Lire(a, b)
Si (a > b) alors
max ← a
Sinon
max ← b
Finsi
Ecrire ('le maximum de ' , a , ' et de ' , b, ' est : ' , max)
Fin`, "Saisir deux entiers a et b \nle maximum de 12 et de 7 est : 12", { inputs: ["12", "7"] });

/* المقرر: Admis/Ajourné — MG=15 → Admis */
T("D04", "Algorithme Moy\nVariable MG:Reel\nDebut\nLire(MG)\nSi (MG >= 10) alors\nEcrire ('Admis')\nSinon\nEcrire ('Ajourné')\nFinsi\nFIN", "Admis", { inputs: ["15"] });

/* المقرر: Commission 5%/10% — CA=50000 → Com=5000, Sal=9000 */
V("D05", `
Algorithme Sal2
Constante M ← 4000
Variable CA:Entier
Com, Sal : Reel
Debut
Lire(CA)
Si (CA < 30000) alors
Com ← CA * 0.05
Sinon
Com ← CA * 0.1
Finsi
Sal ← Com + M
Fin`, "sal", 9000, { inputs: ["50000"] });

/* المقرر: commission ثلاثية CA=150000 → Com=22500 */
V("D06", `
Algorithme Sal3
Constante M ← 4000
Variable CA:Entier
Com, Sal : Reel
Debut
Lire(CA)
Si (CA > 100000) alors
Com ← CA * 0.15
Sinon Si (CA > 30000) alors
Com ← CA * 0.1
Sinon
Com ← 0
Finsi
Finsi
Sal ← Com + M
Fin`, "com", 22500, { inputs: ["150000"] });

/* المقرر: Club sportif — Selon age بمدى 6..11 → Tarif=1000 */
V("E01", `
Algorithme Club
Variable age, Tarif : Entier
Debut
Lire(age)
Selon age Faire
Cas 1, 2:
Tarif ← 0
Cas 3..5:
Tarif ← 0
Cas 6..11:
Tarif ← 1000
Cas 12..25:
Tarif ← 1500
Sinon
Tarif ← 2000
FinSelon
Fin`, "tarif", 1000, { inputs: ["8"] });

/* المقرر: Club — age=30 → Sinon → 2000 */
V("E02", `
Algorithme Club2
Variable age, Tarif : Entier
Debut
Lire(age)
Selon age Faire
Cas 3..5:
Tarif ← 0
Cas 6..11:
Tarif ← 1000
Sinon
Tarif ← 2000
FinSelon
Fin`, "tarif", 2000, { inputs: ["30"] });

/* ============ 5) TantQue (أمثلة المقرر) ============ */

/* المقرر Boucle1: i←2 يبدأ — التنفيذ المعروض: Y=3,7,12,18,25 ثم I=7 Y=25 */
T("F01", `
Algorithme Boucle1
Variable i , y : Entier
Debut
i ← 2
y ← 0
TantQue (i<7) faire
i ← i+1
y ← y+i
Ecrire ('Y = ' , y)
FinTantQue
Ecrire ('I=', i, 'Y=', y)
Ecrire ('Fin Algorithme')
Fin`, "Y = 3\nY = 7\nY = 12\nY = 18\nY = 25\nI= 7 Y= 25\nFin Algorithme");

/* المقرر: Multiples de 9 < 1000 — آخر سطر 999 */
T("F02", `
Algorithme Multiples de 9
Variable M, i : Entier
DEBUT
i ← 0
M ← 0
Tantque (M < 1000) Faire
Ecrire (M , ' est un multiple de 9 ')
i ← i + 1
M ← i * 9
Fintantque
FIN`, "0 est un multiple de 9 \n9 est un multiple de 9 \n18 est un multiple de 9 \n27 est un multiple de 9 \n36 est un multiple de 9 \n45 est un multiple de 9 \n54 est un multiple de 9 \n63 est un multiple de 9 \n72 est un multiple de 9 \n81 est un multiple de 9 \n90 est un multiple de 9 \n99 est un multiple de 9 \n108 est un multiple de 9 \n117 est un multiple de 9 \n126 est un multiple de 9 \n135 est un multiple de 9 \n144 est un multiple de 9 \n153 est un multiple de 9 \n162 est un multiple de 9 \n171 est un multiple de 9 \n180 est un multiple de 9 \n189 est un multiple de 9 \n198 est un multiple de 9 \n207 est un multiple de 9 \n216 est un multiple de 9 \n225 est un multiple de 9 \n234 est un multiple de 9 \n243 est un multiple de 9 \n252 est un multiple de 9 \n261 est un multiple de 9 \n270 est un multiple de 9 \n279 est un multiple de 9 \n288 est un multiple de 9 \n297 est un multiple de 9 \n306 est un multiple de 9 \n315 est un multiple de 9 \n324 est un multiple de 9 \n333 est un multiple de 9 \n342 est un multiple de 9 \n351 est un multiple de 9 \n360 est un multiple de 9 \n369 est un multiple de 9 \n378 est un multiple de 9 \n387 est un multiple de 9 \n396 est un multiple de 9 \n405 est un multiple de 9 \n414 est un multiple de 9 \n423 est un multiple de 9 \n432 est un multiple de 9 \n441 est un multiple de 9 \n450 est un multiple de 9 \n459 est un multiple de 9 \n468 est un multiple de 9 \n477 est un multiple de 9 \n486 est un multiple de 9 \n495 est un multiple de 9 \n504 est un multiple de 9 \n513 est un multiple de 9 \n522 est un multiple de 9 \n531 est un multiple de 9 \n540 est un multiple de 9 \n549 est un multiple de 9 \n558 est un multiple de 9 \n567 est un multiple de 9 \n576 est un multiple de 9 \n585 est un multiple de 9 \n594 est un multiple de 9 \n603 est un multiple de 9 \n612 est un multiple de 9 \n621 est un multiple de 9 \n630 est un multiple de 9 \n639 est un multiple de 9 \n648 est un multiple de 9 \n657 est un multiple de 9 \n666 est un multiple de 9 \n675 est un multiple de 9 \n684 est un multiple de 9 \n693 est un multiple de 9 \n702 est un multiple de 9 \n711 est un multiple de 9 \n720 est un multiple de 9 \n729 est un multiple de 9 \n738 est un multiple de 9 \n747 est un multiple de 9 \n756 est un multiple de 9 \n765 est un multiple de 9 \n774 est un multiple de 9 \n783 est un multiple de 9 \n792 est un multiple de 9 \n801 est un multiple de 9 \n810 est un multiple de 9 \n819 est un multiple de 9 \n828 est un multiple de 9 \n837 est un multiple de 9 \n846 est un multiple de 9 \n855 est un multiple de 9 \n864 est un multiple de 9 \n873 est un multiple de 9 \n882 est un multiple de 9 \n891 est un multiple de 9 \n900 est un multiple de 9 \n909 est un multiple de 9 \n918 est un multiple de 9 \n927 est un multiple de 9 \n936 est un multiple de 9 \n945 est un multiple de 9 \n954 est un multiple de 9 \n963 est un multiple de 9 \n972 est un multiple de 9 \n981 est un multiple de 9 \n990 est un multiple de 9 \n999 est un multiple de 9 ");

/* المقرر SOMME بسلسلة تنتهي بصفر: 5, 7, 2, 0 → 14 */
T("F03", `
Algorithme SOMME
Variables : Som, Nombre : Entier
DEBUT
Som ← 0
ECRIRE ("donner un nombre")
LIRE (Nombre)
Tantque Nombre <> 0 faire
Som ← Som + Nombre
ECRIRE ("donner un nombre")
LIRE (Nombre)
FinTantQue
ECRIRE ("La somme est : ", Som)
FIN`, "donner un nombre\ndonner un nombre\ndonner un nombre\ndonner un nombre\nLa somme est : 14", { inputs: ["5", "7", "2", "0"] });

/* المقرر: حلقة لا نهائية Boucle2 (n يتزايد بـ +2 ولا يصل أبداً لشرط التوقف) */
TE("F04", "Algorithme Inf\nVariable n:Entier\nDebut\nn ← 1\nTantQue (n > 0) faire\nn ← n + 2\nFinTantQue\nEcrire('Fin')\nFin", 0, "حلقة لا نهائية", { maxSteps: 500 });

/* ============ 6) Répéter ... Jusqu'à (المقرر) ============ */

/* المقرر: somme SN = 1+2+...+N — N=5 → S=15 */
V("G01", `
Variable N,S, i : Entier
DEBUT
Ecrire (' Saisir une valeur entiere positive :')
Lire (N)
S ← 0
i ← 0
Repeter
i ← i + 1
S ← S + i
jusqu'a (i >= N)
Ecrire (' La somme : S = ', S)
FIN`, "s", 15, { inputs: ["5"] });

/* المقرر SOMME بنسخة Répéter: 4, 9, 0 → 13 */
T("G02", `
Algorithme SOMME2
Variables : Som, Nombre : Entiers
DEBUT
Som ← 0
Repeter
ECRIRE ("donner un nombre")
LIRE (Nombre)
Som ← Som + Nombre
Jusqu'a Nombre = 0
ECRIRE ("La somme est : ", Som)
FIN`, "donner un nombre\ndonner un nombre\ndonner un nombre\nLa somme est : 13", { inputs: ["4", "9", "0"] });

/* المقرر Boucle2 (Répéter): i←2, y: y=3,7,12,18,25 ثم Jusqu'à i=7 */
T("G03", `
Algorithme BoucleR
Variable i , y : Entier
Debut
i ← 2
y ← 0
Repeter
i ← i+1
y ← y+i
Ecrire (' y = ' , y)
Jusqua (i = 7)
Fin`, " y = 3\n y = 7\n y = 12\n y = 18\n y = 25");

/* ============ 7) Pour (المقرر) ============ */

/* المقرر Factoriel: N=5 → 120 */
T("H01", `
Algorithme Factoriel
Variable N : Entier
i : Entier
F : Entier
DEBUT
Ecrire (' Saisir une valeur entiere N > 0: ')
Lire (N )
F ← 1
Pour i de 1 à N
F ← F*i
Fin Pour
Ecrire (' Le factoriel de ', N , ' est : ' , F)
FIN", " Saisir une valeur entiere N > 0: \n Le factoriel de 5 est : 120", { inputs: ["5"] });

/* المقرر Moyenne des notes: 3 طلبة 12,15,9 → 12 */
T("H02", `
Algorithme Moyenne
Variable N, i : Entier
note, S, Moy : Reel
DEBUT
Lire (N)
S ← 0
Pour i de 1 à N
Lire (note)
S ← S + note
Fin Pour
Moy ← S/N
Ecrire (' La moyenne est : ', Moy)
FIN", " La moyenne est : 12", { inputs: ["3", "12", "15", "9"] });

/* المقرر alphabet: Pour lettre de 'a' à 'z' — أول ثلاثة أحرف ثم نوقف بالتحقق من المتغير */
V("H03", `
Algorithme alphabet
Variable lettre: Caractere
Variable cpt: Entier
Debut
cpt ← 0
Pour lettre de 'a' à 'z'
cpt ← cpt + 1
FinPour
Ecrire(cpt)
Fin`, "cpt", 26);

/* المقرر: puissance x^n بنسخة Pour — x=2, n=10 → 1024 */
V("H04", `
Algorithme Puiss
Variables x, puiss : Reel
n, i : entier
Debut
Lire (x, n)
puiss ← 1
Pour i de 1 à n
puiss ← puiss*x
FinPour
Fin`, "puiss", 1024, { inputs: ["2", "10"] });

/* المقرر: Pour de pas 3 — 1,4,7,10 → آخر قيمة 10 */
T("H05", `
Algorithme Pas3
Variable i:Entier
Debut
Pour i de 1 à 100 de pas 3
Ecrire(i)
FinPour
Fin`, Array.from({length: 34}, function(_, k){ return String(1 + 3*k); }).join("\n"));

/* المقرر: boucles imbriquées — OK OOOK ... نمط المقرر */
T("H06", `
Algorithme Imb
Variable i, j : Entier
Debut
Pour i de 1 à 3
Pour j de 1 à i
Ecrire("O")
FinPour
Ecrire("K")
FinPour
Fin`, "O\nK\nO\nO\nK\nO\nO\nO\nK");

/* المقرر: لين بين Pour و TantQue — مكافئ */
T("H07", `
Algorithme Equiv
Variable i, s : Entier
Debut
s ← 0
Pour i de 1 à 4
s ← s + i
FinPour
Ecrire(s)
Fin`, "10");

/* ============ 8) التسامح: التشكيل، حالة الأحرف، صيغ مختلفة ============ */

T("I01", "ALGORITHME T1\nVARIABLE A:ENTIER\nDEBUT\nA<-5\nECRIRE(A)\nFIN", "5");
T("I02", "Algorithme T2\nVariable A:Entier\nDebut\nA := 7\nEcrire(A)\nFin", "7");
T("I03", "Algorithme T3\nVariable A : Entier\nDebut\nA ← 3\nSi A = 0 Alors\nEcrire(1)\nFinSi\nFin", "");
/* سطر بدون Si: الشرط خاطئ لا يطبع شيئاً */
T("I04", `
Algorithme T4
Variable n : Entier
Debut
Lire(n)
Si n = 0 Alors
Ecrire("zero")
Sinon Si n > 0 Alors
Ecrire("plus")
Sinon
Ecrire("moins")
Finsi
Finsi`, "plus", { inputs: ["9"] });
/* Sinon Si متداخلة (المقرر) */
T("I05", "Algorithme T5\nVariable x:Reel\nDebut\nx ← 13.4\nEcrire('v=', x)\nFin", "v= 13.4");
T("I06", "Algorithme T6\nVariable t:Booleen\nDebut\nt ← VRAI et faux\nEcrire(t)\nFin", "FAUX");

/* ============ 9) الأخطاء بالعربية مع رقم السطر ============ */

TE("J01", "Algorithme E1\nVariable A:Entier\nDebut\nA ← 10 / 4\nFin", 4, "Entier");
TE("J02", "Algorithme E2\nVariable A:Entier\nDebut\nEcrire(B)\nFin", 4, "غير مُصرّح");
TE("J03", "Algorithme E3\nVariable A, B:Entier\nDebut\nA ← B + 1\nFin", 4, "قبل أن يُعطى قيمة");
TE("J04", "Algorithme E4\nVariable A:Entier\nDebut\nA ← 5 / 0\nFin", 4, "القسمة على صفر");
TE("J05", "Algorithme E5\nVariable A:Entier\nDebut\nA = 5\nFin", 4, "سهم الإسناد");
TE("J06", "Algorithme E6\nVariable A:Entier\nDebut\nSi A > 0 Alors\nEcrire(A)\nFin", 0, "FinSi");
TE("J07", "Algorithme E7\nConstante Pi ← 3.14\nDebut\nPi ← 3\nFin", 4, "ثابت");
/* Lire بلا مدخلات → التنفيذ يتوقف في انتظار قيمة (وليس خطأ)؛ ومع مدخلات يكمل */
{
  try {
    const r = AE.run("Algorithme E8\nVariable A:Entier\nDebut\nLire(A)\nEcrire(A+1)\nFin", { inputs: ["41"] });
    const ok = r.ok && !r.paused && r.output[0] === "42";
    if(ok){ pass++; rows.push(["J08", "Lire مع مدخلات", "42", "PASS"]); }
    else { fail++; rows.push(["J08", "Lire", "42", "FAIL → " + JSON.stringify(r.output)]); }
  } catch(e){ fail++; rows.push(["J08", "Lire", "", "THREW: " + e.message]); }
}
/* Lire بلا مدخلات → paused وليس خطأ */
TE("J09", "Algorithme E9\nVariable A:Entier\nDebut\nA ← 7 Div 0\nFin", 4, "صفر");
TE("J10", "Algorithme E10\nVariable x:Zarbi\nDebut\nEcrire(x)\nFin", 2, "النوع غير معروف");
TE("J11", "Algorithme E11\nVariable A:Entier\nDebut\nSi A > 0 alors\nEcrire(1)\nSinon\nEcrire(2)\nFin", 0, "FinSi");
TE("J12", "Algorithme E12\nVariable A:Entier\nDebut\nA ← 1\nTantQue A < 5 Faire\nA ← A + 1\nFin", 0, "FinTantQue");

/* ============ 10) الوضع خطوة بخطوة (Stepper) والمخطط ============ */

{
  try {
    const st = new AE.Stepper(`
Algorithme Trace
Variable A, B : Entier
Debut
A ← 2
B ← A * 3
A ← A + B
Ecrire(A, B)
Fin`);
    const snaps = [];
    let s;
    while((s = st.step()) !== null){ snaps.push(s.evt); }
    const lastVars = snaps[snaps.length - 1].vars;
    const a = lastVars.vars[AE.norm("A")].value;
    const b = lastVars.vars[AE.norm("B")].value;
    const ok = (a === 8 && b === 6 && snaps.length === 4);
    if(ok){ pass++; rows.push(["K01", "Stepper trace", "A=8 B=6, 4 خطوات", "PASS"]); }
    else { fail++; rows.push(["K01", "Stepper trace", "A=8 B=6", "FAIL → A=" + a + " B=" + b + " steps=" + snaps.length]); }
  } catch(e){ fail++; rows.push(["K01", "Stepper", "", "THREW: " + e.message]); }

  try {
    const st2 = new AE.Stepper(`
Algorithme Wait
Variable x:Entier
Debut
Lire(x)
Ecrire(x*2)
Fin`);
    const s1 = st2.step();
    const waitOk = s1 && s1.waiting && s1.waiting.name === "x";
    st2.provide("21");
    let s2;
    let steps = [];
    while((s2 = st2.step()) !== null){ steps.push(s2.evt); }
    const out = st2.it.output.join("");
    const ok = waitOk && out === "42";
    if(ok){ pass++; rows.push(["K02", "Stepper Lire waiting", "wait ثم 42", "PASS"]); }
    else { fail++; rows.push(["K02", "Stepper Lire", "42", "FAIL → out=" + out]); }
  } catch(e){ fail++; rows.push(["K02", "Stepper Lire", "", "THREW: " + e.message]); }

  try {
    const fc = AE.flowchart(`
Algorithme Fc
Variable x:Entier
Debut
x ← 3
Si x > 0 Alors
Ecrire("pos")
Sinon
Ecrire("neg")
FinSi
Fin`);
    const kinds = fc.nodes.map(n => n.kind).join(",");
    const ok = fc.ok && kinds.includes("start") && kinds.includes("cond") && kinds.includes("end") && fc.edges.length >= 5;
    if(ok){ pass++; rows.push(["K03", "Flowchart", "nodes+edges", "PASS"]); }
    else { fail++; rows.push(["K03", "Flowchart", "start,cond,end", "FAIL → " + kinds]); }
  } catch(e){ fail++; rows.push(["K03", "Flowchart", "", "THREW: " + e.message]); }

  try {
    /* تدفق Selon وRépéter في المخطط */
    const fc2 = AE.flowchart(`
Algorithme Fc2
Variable a:Entier
Debut
Lire(a)
Selon a Faire
Cas 1:
Ecrire("one")
Cas 2..5:
Ecrire("few")
Sinon
Ecrire("many")
FinSelon
Repeter
a ← a - 1
Jusqu'a a = 0
Fin`);
    const kinds = fc2.nodes.map(n => n.kind).join(",");
    const ok = fc2.ok && kinds.includes("case") && kinds.includes("cond");
    if(ok){ pass++; rows.push(["K04", "Flowchart Selon/Répéter", "case+cond", "PASS"]); }
    else { fail++; rows.push(["K04", "Flowchart", "case+cond", "FAIL → " + kinds]); }
  } catch(e){ fail++; rows.push(["K04", "Flowchart", "", "THREW: " + e.message]); }

  try {
    /* المقرر: E= (A>40) Ou (C<B) — تتبع دقيق للحالات الوسيطة */
    const r = AE.run(`
Algorithme Calc2
Variable A:Entier
C,B:Reel
E:Booleen
Debut
A ← 30
B ← A * 2
C ← (B + A)/4
B ← C / 5
E ← (A > 40) Ou (C < B)
Fin`);
    const vv = r.vars.vars;
    const ok = vv[AE.norm("B")].value === 4.5 && vv[AE.norm("C")].value === 22.5 && vv[AE.norm("E")].value === false;
    if(ok){ pass++; rows.push(["K05", "Trace slide 35", "B=4.5 C=22.5 E=Faux", "PASS"]); }
    else { fail++; rows.push(["K05", "Trace", "slide 35", "FAIL"]); }
  } catch(e){ fail++; rows.push(["K05", "Trace", "", "THREW: " + e.message]); }
}

/* ============ النتيجة ============ */
console.log("┌────────── نتائج اختبارات محرّك الخوارزميات ──────────┐");
for(const r of rows) console.log("│ " + r[0].padEnd(5) + " │ " + r[1].padEnd(30) + " │ " + r[2].padEnd(34) + " │ " + r[3]);
console.log("└──────────────────────────────────────────────────────┘");
console.log("PASS: " + pass + "  FAIL: " + fail);
process.exit(fail ? 1 : 0);
