/* ==========================================================
   Algo solutions verification — tests/algo-solutions.test.js
   يشغّل كل حل تمرين في exercices.js على المحرّك نفسه ويقارن
   الناتج بالقيمة المتوقعة المسجّلة. أي فشل = فشل الاختبار.
   تشغيل: node tests/algo-solutions.test.js
   ========================================================== */
"use strict";
const AE = require(require("path").join(__dirname, "..", "js", "algo", "interpreter.js"));
global.window = global;
require(require("path").join(__dirname, "..", "js", "algo", "exercices.js"));
const EXOS = global.window.ALGO_EXOS || [];

let pass = 0, fail = 0;
console.log("== Vérification des solutions TD (" + EXOS.length + " exercices) ==");
for(const ex of EXOS){
  const r = AE.run(ex.solutionCode, { inputs: (ex.demoInputs || []).slice() });
  const got = r.ok && !r.paused ? r.output.join("\n") : ("ERROR: " + JSON.stringify(r.runError || r.parseError));
  const ok = got === ex.expectedOutput;
  if(ok){ pass++; console.log("  OK   " + ex.id + " (" + ex.src + ")"); }
  else {
    fail++;
    console.log("  FAIL " + ex.id + " (" + ex.src + ")");
    console.log("    attendu: " + JSON.stringify(ex.expectedOutput));
    console.log("    obtenu : " + JSON.stringify(got));
  }
}
console.log("PASS: " + pass + "  FAIL: " + fail);
process.exit(fail ? 1 : 0);
