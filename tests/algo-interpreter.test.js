"use strict";

const assert = require("assert");
const Algo = require("../js/algo-interpreter.js");

let passed = 0;
let failed = 0;

function test(name, fn){
  try{
    fn();
    passed++;
  }catch(e){
    failed++;
    console.error("FAIL:", name, "\n ", e.message);
  }
}

function runCode(code, inputs){
  const sess = Algo.createSession(code, inputs || []);
  return sess.runAll();
}

function varMap(state){
  const m = {};
  state.vars.forEach(v => { m[v.name] = v.value; });
  return m;
}

/* 1-5: Basic assignment & arithmetic */
test("1. Simple assignment X <- 3", () => {
  const s = runCode("Algorithme T\nVariable X : Entier\nDébut\nX ← 3\nFin");
  assert.strictEqual(s.error, null);
  assert.strictEqual(varMap(s).X, 3);
});

test("2. Sequential overwrite X<-3, X<-2, Y<-X (PDF p.24)", () => {
  const s = runCode("Algorithme T\nVariable X, Y : Entier\nDébut\nX ← 3\nX ← 2\nY ← X\nFin");
  assert.strictEqual(varMap(s).X, 2);
  assert.strictEqual(varMap(s).Y, 2);
});

test("3. Operator precedence 5 + 9 * 3 = 32 (PDF p.32)", () => {
  const s = runCode("Algorithme T\nVariable R : Entier\nDébut\nR ← 5 + 9 * 3\nFin");
  assert.strictEqual(varMap(s).R, 32);
});

test("4. Left associativity 15 / 5 * 3 = 9 (PDF p.32)", () => {
  const s = runCode("Algorithme T\nVariable R : Réel\nDébut\nR ← 15 / 5 * 3\nFin");
  assert.strictEqual(varMap(s).R, 9);
});

test("5. Left associativity 5 - 2 + 4 = 7 (PDF p.32)", () => {
  const s = runCode("Algorithme T\nVariable R : Entier\nDébut\nR ← 5 - 2 + 4\nFin");
  assert.strictEqual(varMap(s).R, 7);
});

/* 6-10: Div, Mod, Boolean, Constants */
test("6. 7 DIV 2 = 3 and 7 MOD 2 = 1 (PDF p.31)", () => {
  const s = runCode("Algorithme T\nVariable Q, R : Entier\nDébut\nQ ← 7 DIV 2\nR ← 7 MOD 2\nFin");
  assert.strictEqual(varMap(s).Q, 3);
  assert.strictEqual(varMap(s).R, 1);
});

test("7. Negative Div/Mod trunc toward zero (-7 Div 2 = -3, -7 Mod 2 = -1)", () => {
  const s = runCode("Algorithme T\nVariable Q, R : Entier\nDébut\nQ ← -7 Div 2\nR ← -7 Mod 2\nFin");
  assert.strictEqual(varMap(s).Q, -3);
  assert.strictEqual(varMap(s).R, -1);
});

test("8. Logical operators ET, OU, NON (PDF p.30)", () => {
  const s = runCode("Algorithme T\nVariable A, B, C : Booléen\nDébut\nA ← (4 < 7) ET (9 > 0)\nB ← (1 < 0) OU (1 <> 1)\nC ← Non(13.4 < 15)\nFin");
  assert.strictEqual(varMap(s).A, "Vrai");
  assert.strictEqual(varMap(s).B, "Faux");
  assert.strictEqual(varMap(s).C, "Faux");
});

test("9. Constants & Surface d'un cercle (PDF p.37)", () => {
  const s = runCode("Algorithme Surface\nConstante Pi ← 3.14\nVariable Rayon : Entier\nVariable Surface : Réel\nDEBUT\nLire(Rayon)\nSurface ← Rayon * Rayon * Pi\nEcrire(Surface)\nFIN", ["10"]);
  assert.strictEqual(s.error, null);
  assert.strictEqual(s.outputs[0], "314");
});

test("10. Algorithme Calcul (PDF p.34-35)", () => {
  const s = runCode("Algorithme Calcul\nVariable A : Entier\nC, B : Réel\nD : caractère\nE : Booléen\nDébut\nA ← 30\nB ← A * 2\nC ← (B + A)/4\nB ← C / 5\nD ← 'A'\nE ← (A > 40) Ou (C < B)\nFin");
  const m = varMap(s);
  assert.strictEqual(m.A, 30);
  assert.strictEqual(m.B, 4.5);
  assert.strictEqual(m.C, 22.5);
  assert.strictEqual(m.D, "A");
  assert.strictEqual(m.E, "Faux");
});

/* 11-16: TD Série 1 exercises */
test("11. TD1 Ex1 trace", () => {
  const s = runCode("Algorithme Ex1\nVariables A, B : Entier\nX, Y : Reel\nDébut\nA ← 5\nX ← 7\nB ← A + 4\nA ← A + 1\nY ← X/2\nB ← A - 4\nFin");
  const m = varMap(s);
  assert.strictEqual(m.A, 6);
  assert.strictEqual(m.B, 2);
  assert.strictEqual(m.Y, 3.5);
});

test("12. TD1 Ex2 Div & Mod trace", () => {
  const s = runCode("Algorithme Ex2\nVariables A, B, C : Entier\nDébut\nA ← 3\nB ← 10\nC ← A + B\nB ← A - B\nA ← C\nA ← C Div B\nA ← C Mod A\nFin");
  const m = varMap(s);
  assert.strictEqual(m.B, -7);
  assert.strictEqual(m.C, 13);
  assert.strictEqual(m.A, 0); /* 13 Div -7 = -1; 13 Mod -1 = 0 */
});

test("13. TD1 Ex3 TVA", () => {
  const s = runCode("Algorithme ParExemple\nConstante TVA ← 20.6\nVariable prixHT, prixTTC : réel\nDébut\nlire(prixHT)\nprixTTC ← prixHT * (1 + TVA/100)\nEcrire(prixTTC)\nFin", ["100"]);
  assert.ok(Math.abs(Number(s.outputs[0]) - 120.6) < 1e-6);
});

test("14. TD1 Ex4.1 Boolean", () => {
  const s = runCode("Algorithme Ex4\nVariable b1, b : Booléen\nDébut\nb1 ← 3 < 7\nb ← b1 et VRAI\nFin");
  assert.strictEqual(varMap(s).b, "Vrai");
});

test("15. TD1 Ex4.2 Boolean", () => {
  const s = runCode("Algorithme Ex4b\nVariable e, r : Entier\nb : Booléen\nDébut\ne ← 5\nr ← 4\nb ← (5 = e) ou non(r = 3.3)\nFin");
  assert.strictEqual(varMap(s).b, "Vrai");
});

test("16. TD1 Ex7 Swap 2 variables", () => {
  const s = runCode("Algorithme Echange\nVariable A, B : Entier\nDébut\nA ← 12\nB ← 5\nA ← A + B\nB ← A - B\nA ← A - B\nFin");
  assert.strictEqual(varMap(s).A, 5);
  assert.strictEqual(varMap(s).B, 12);
});

/* 17-24: Si / Sinon / Imbriqué / Selon */
test("17. Si simple (PDF p.78)", () => {
  const s = runCode("Algorithme Abs\nVariable X, Y : Entier\nDébut\nX ← -8\nY ← X\nSi X < 0 alors\nY ← -X\nFinSi\nFin");
  assert.strictEqual(varMap(s).Y, 8);
});

test("18. Si / Sinon (PDF p.80)", () => {
  const s = runCode("Algorithme Test2\nVariable x : entier\nDébut\nLire(x)\nSi (x > 0) alors\nEcrire('positif')\nSinon\nEcrire('negatif ou nul')\nFinsi\nFin", ["0"]);
  assert.strictEqual(s.outputs[0], "negatif ou nul");
});

test("19. Si imbriqué (PDF p.81)", () => {
  const s = runCode("Algorithme Signe\nVariable n : Entier\nDébut\nLire(n)\nsi(n<0) alors\nEcrire('negatif')\nsinon\nsi(n=0) alors\nEcrire('nul')\nsinon\nEcrire('positif')\nfinsi\nfinsi\nFin", ["0"]);
  assert.strictEqual(s.outputs[0], "nul");
});

test("20. Sinon Si chain (PDF p.88)", () => {
  const s = runCode("Algorithme Comm\nVariable CA, Com : Réel\nDébut\nLire(CA)\nSi (CA > 100000) alors\nCom ← CA * 0.15\nSinon Si (CA > 30000) alors\nCom ← CA * 0.1\nSinon\nCom ← 0\nFinsi\nFinsi\nFin", ["50000"]);
  assert.strictEqual(varMap(s).Com, 5000);
});

test("21. Maximum de deux entiers (PDF p.84)", () => {
  const s = runCode("Algorithme Maximum\nVariable a, b, max : entier\nDébut\nLire(a, b)\nSi (a > b) alors\nmax ← a\nSinon\nmax ← b\nFinsi\nEcrire(max)\nFin", ["14", "29"]);
  assert.strictEqual(s.outputs[0], "29");
});

test("22. Selon avec liste de valeurs (PDF p.95)", () => {
  const s = runCode("Algorithme Mois\nVariable M, J : Entier\nDébut\nLire(M)\nSelon M Faire\nCas 2:\nJ ← 28\nCas 1, 3, 5, 7, 8, 10, 12:\nJ ← 31\nCas 4, 6, 9, 11:\nJ ← 30\nSinon\nJ ← -1\nFinSelon\nFin", ["8"]);
  assert.strictEqual(varMap(s).J, 31);
});

test("23. Selon avec intervalles 3..5 (PDF p.97)", () => {
  const s = runCode("Algorithme Club\nVariable age, Tarif : Entier\nDébut\nLire(age)\nSelon age Faire\nCas 1, 2:\nTarif ← -1\nCas 3..5:\nTarif ← 0\nCas 6..11:\nTarif ← 1000\nCas 12..25:\nTarif ← 1500\nSinon\nTarif ← 2000\nFinSelon\nFin", ["9"]);
  assert.strictEqual(varMap(s).Tarif, 1000);
});

test("24. Selon Sinon default", () => {
  const s = runCode("Algorithme Club\nVariable age, Tarif : Entier\nDébut\nage ← 30\nSelon age Faire\nCas 3 à 5:\nTarif ← 0\nSinon\nTarif ← 2000\nFinSelon\nFin");
  assert.strictEqual(varMap(s).Tarif, 2000);
});

/* 25-34: Loops (TantQue, Répéter, Pour, Nested) */
test("25. TantQue Boucle1 (PDF p.108)", () => {
  const s = runCode("Algorithme Boucle1\nVariable i, y : Entier\nDébut\ni ← 2\ny ← 0\nTantQue (i < 7) faire\ni ← i + 1\ny ← y + i\nEcrire(y)\nFinTantque\nEcrire(i, ',', y)\nFin");
  assert.deepStrictEqual(s.outputs, ["3", "7", "12", "18", "25", "7,25"]);
});

test("26. TantQue Somme terminée par 0 (PDF p.111)", () => {
  const s = runCode("Algorithme SOMME\nVariables : Som, Nombre : Entier\nDEBUT\nSom ← 0\nLIRE(Nombre)\nTantque Nombre <> 0 faire\nSom ← Som + Nombre\nLIRE(Nombre)\nFinTantQue\nECRIRE(Som)\nFIN", ["4", "7", "-1", "0"]);
  assert.strictEqual(s.outputs[0], "10");
});

test("27. Répéter exécute au moins une fois (PDF p.112-113)", () => {
  const s = runCode("Algorithme Boucle2\nVariable i, y : Entier\nDébut\ni ← 2\ny ← 0\nRépéter\ni ← i + 1\ny ← y + i\nEcrire(y)\nJusqu'à (i < 7)\nFin");
  assert.deepStrictEqual(s.outputs, ["3"]);
});

test("28. Répéter somme 1..N (PDF p.116)", () => {
  const s = runCode("Algorithme S\nVariable N, S, i : Entier\nDEBUT\nLire(N)\nS ← 0\ni ← 0\nRépéter\ni ← i + 1\nS ← S + i\njusqu'à (i >= N)\nEcrire(S)\nFIN", ["5"]);
  assert.strictEqual(s.outputs[0], "15");
});

test("29. Pour Factoriel (PDF p.121)", () => {
  const s = runCode("Algorithme Factoriel\nVariable N, i, F : Entier\nDEBUT\nLire(N)\nF ← 1\nPour i de 1 à N\nF ← F * i\nFin Pour\nEcrire(F)\nFIN", ["5"]);
  assert.strictEqual(s.outputs[0], "120");
});

test("30. Pour avec pas positif (PDF p.119)", () => {
  const s = runCode("Algorithme P\nVariable i, s : Entier\nDébut\ns ← 0\nPour i de 1 à 10 pas 3\ns ← s + i\nFinPour\nFin");
  assert.strictEqual(varMap(s).s, 22); /* 1+4+7+10 */
});

test("31. Pour avec pas négatif", () => {
  const s = runCode("Algorithme P\nVariable i, s : Entier\nDébut\ns ← 0\nPour i de 5 à 1 pas -2\ns ← s + i\nFinPour\nFin");
  assert.strictEqual(varMap(s).s, 9); /* 5+3+1 */
});

test("32. Pour sur caractères 'a' à 'd' (PDF p.124)", () => {
  const s = runCode("Algorithme Alpha\nVariable lettre : Caractère\nDébut\nPour lettre de 'a' à 'd'\nEcrire(lettre)\nFinPour\nFin");
  assert.deepStrictEqual(s.outputs, ["a", "b", "c", "d"]);
});

test("33. Puissance x^n avec multiple assign (PDF p.128)", () => {
  const s = runCode("Algorithme Puiss\nVariables x, puiss : réel\nn, i : entier\nDébut\nLire(x, n)\npuiss ← 1, i ← 1\nTantQue (i <= n) faire\npuiss ← puiss * x\ni ← i + 1\nFinTantQue\nEcrire(puiss)\nfin", ["2", "5"]);
  assert.strictEqual(s.outputs[0], "32");
});

test("34. Boucles imbriquées OK/OOK (PDF p.129)", () => {
  const s = runCode("Algorithme Imb\nVariable i, j : Entier\nDébut\nPour i de 1 à 3\nPour j de 1 à i\nEcrire('O')\nFinPour\nEcrire('K')\nFinPour\nFin");
  assert.deepStrictEqual(s.outputs, ["O", "K", "O", "O", "K", "O", "O", "O", "K"]);
});

/* 35-45: Edge cases, step-by-step, errors, unaccented, comments, flowchart */
test("35. Unaccented keywords (Debut, Ecrire, Repeter, Jusqu'a, Reel)", () => {
  const s = runCode("Algorithme U\nVariable x : Reel\nDebut\nx <- 0\nRepeter\nx <- x + 1\nJusqu'a x = 3\nEcrire(x)\nFin");
  assert.strictEqual(s.error, null);
  assert.strictEqual(s.outputs[0], "3");
});

test("36. Comments { ... }, * ... *, // ...", () => {
  const s = runCode("Algorithme C\nVariable a : Entier {comment}\nDébut *body*\n// line comment\na ← 7\nFin");
  assert.strictEqual(varMap(s).a, 7);
});

test("37. Infinite loop protection (PDF p.109 Boucle2)", () => {
  const s = runCode("Algorithme Boucle2\nVariable n : Entier\nDébut\nn ← 1\nTantQue (n > 0) faire\nn ← n + 2\nFinTantque\nFin");
  assert.ok(s.error && s.error.includes("الحد الأقصى"));
});

test("38. Step-by-step execution tracks line & variable states", () => {
  const sess = Algo.createSession("Algorithme S\nVariable a, b : Entier\nDébut\na ← 4\nb ← a * 2\nFin", []);
  const s1 = sess.step();
  assert.strictEqual(s1.currentLine, 4);
  assert.strictEqual(varMap(s1).a, 4);
  assert.strictEqual(varMap(s1).b, "•");
  const s2 = sess.step();
  assert.strictEqual(s2.currentLine, 5);
  assert.strictEqual(varMap(s2).b, 8);
});

test("39. Syntax error reports exact line number", () => {
  assert.throws(() => Algo.parseProgram("Algorithme E\nVariable a : Entier\nDébut\nSi a > 0\nFin"), /السطر 4/);
});

test("40. Unclosed Si reports line number", () => {
  assert.throws(() => Algo.parseProgram("Algorithme E\nVariable a : Entier\nDébut\nSi a > 0 Alors\na ← 1\nFin"), /FinSi/);
});

test("41. Undeclared variable error", () => {
  const s = runCode("Algorithme E\nDébut\nx ← 5\nFin");
  assert.ok(s.error && s.error.includes("غير مصرّح"));
});

test("42. Uninitialized variable error", () => {
  const s = runCode("Algorithme E\nVariable x, y : Entier\nDébut\ny ← x + 1\nFin");
  assert.ok(s.error && s.error.includes("قبل إعطائه قيمة"));
});

test("43. Division by zero error", () => {
  const s = runCode("Algorithme E\nVariable x : Réel\nDébut\nx ← 5 / 0\nFin");
  assert.ok(s.error && s.error.includes("صفر"));
});

test("44. Constant cannot be reassigned", () => {
  const s = runCode("Algorithme E\nConstante P ← 3\nDébut\nP ← 4\nFin");
  assert.ok(s.error && s.error.includes("الثابت"));
});

test("45. SVG flowchart generation highlights active node", () => {
  const ast = Algo.parseProgram("Algorithme F\nVariable a : Entier\nDébut\na ← 1\nSi a > 0 Alors\nEcrire(a)\nFinSi\nFin");
  const firstId = ast.body[0].id;
  const svg = Algo.generateFlowchartSVG(ast, firstId);
  assert.ok(svg.includes("<svg") && svg.includes("fc-svg-node is-active") && svg.includes("Début") && svg.includes("Fin"));
});

console.log(`AlgoInterpreter tests: ${passed} passed, ${failed} failed (total ${passed + failed})`);
if(failed > 0) process.exit(1);
