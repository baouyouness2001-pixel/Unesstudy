/* ==========================================================================
   qcm.js — محرك الاختبار السريع QCM (الخطوة 4)
   يقرأ ?chap=chapX ثم يحمّل ملف الأسئلة من js/content/chapX-qcm.js
   ويجعل window.QCM_CONTENT متاحاً بهذا الشكل:
     { chap, questions: [
         { sec, q, choices:[...], correct: فهرس الجواب الصحيح, why: الشرح } ] }
   الميزات:
     - سؤال واحد في الشاشة، اختيار واحد، تصحيح فوري (أخضر/أحمر + شرح)
     - عداد وشريط تقدم، نتيجة نهائية بحلقة نسبة نجاح
     - حفظ أفضل نتيجة في localStorage (yb-qcm:chapX)
     - خلط ترتيب الأسئلة في كل جولة
   ========================================================================== */

"use strict";

(function(){

  /* ---------- 1) قراءة الشابتر من الرابط ---------- */
  const params = new URLSearchParams(location.search);
  const chapId = params.get("chap") || "chap1";
  const chapter = getChapter(chapId);

  const bestKey = "yb-qcm:" + chapId;   /* أفضل نسبة: 0..100 */
  const RING_C = 339.3;                 /* محيط دائرة نصف قطرها 54 */

  let questions = [];
  let cur = 0;
  let score = 0;

  const LETTERS = ["A", "B", "C", "D"];

  /* ---------- i18n (moteur de l'accueil ; repli FR si absent) ---------- */
  const L = (k, fb) => {
    try {
      const v = window.UnesI18N && window.UnesI18N.t(k);
      return (v && v !== k) ? v : fb;
    } catch (e) { return fb; }
  };
  const Lf = (k, vars, fb) => {
    let s = fb;
    try {
      if (window.UnesI18N && window.UnesI18N.tf) {
        const v = window.UnesI18N.tf(k, vars);
        if (v && v !== k) return v;
      }
    } catch (e) { /* repli */ }
    if (vars) Object.keys(vars).forEach(k2 => { s = s.split("{" + k2 + "}").join(String(vars[k2])); });
    return s;
  };

  /* ---------- 2) شاشة النتيجة النهائية ---------- */
  function resultHTML(){
    const pct = Math.round(score / questions.length * 100);
    const best = lsGet(bestKey, null);
    const isBest = (best === null) || (pct > best);
    if(isBest) lsSet(bestKey, pct);

    let msg;
    if(pct === 100)      msg = L("qcm.msg.100", "Score parfait ! Excellente maîtrise du chapitre.");
    else if(pct >= 70)   msg = L("qcm.msg.70", "Très bon résultat — révisez uniquement les questions incorrectes.");
    else if(pct >= 40)   msg = L("qcm.msg.40", "Bon début — relisez les parties indiquées dans les explications en arabe.");
    else                 msg = L("qcm.msg.0", "Continuez vos efforts : relisez le cours, puis refaites le QCM.");

    return `
      <div class="qcm-card qcm-result">
        ${(!isBest && best !== null) ? `<span class="qcm-best">${Lf("qcm.best.prev", { n: best }, "Meilleur score précédent : " + best + "%")}</span>` : (isBest ? `<span class="qcm-best">${L("qcm.best.new", "Nouveau record ✓")}</span>` : "")}
        <div class="qcm-score-ring">
          <svg viewBox="0 0 130 130" aria-hidden="true">
            <circle class="ring-bg"  cx="65" cy="65" r="54"></circle>
            <circle class="ring-val" cx="65" cy="65" r="54"
                    data-target="${RING_C * (1 - pct / 100)}"
                    style="stroke-dashoffset:${RING_C}"></circle>
          </svg>
          <span class="score-txt">${pct}%</span>
        </div>
        <h2 class="hand">${Lf("qcm.result.title", { a: score, b: questions.length }, "Résultat : " + score + " / " + questions.length)}</h2>
        <p>${msg}</p>
        <div class="qr-actions">
          <button id="qr-retry" class="btn btn-primary btn-big">${L("tools.restart", "Recommencer")}</button>
          <a class="btn btn-ghost btn-big" href="index.html">${L("tools.back.home", "Retour à l’accueil")}</a>
        </div>
      </div>`;
  }

  /* ---------- 3) رسم السؤال الحالي ---------- */
  function render(){
    const stage = $("#qcm-stage");

    if(cur >= questions.length){
      stage.innerHTML = resultHTML();
      $("#t-fill").style.width = "100%";
      $("#q-counter").textContent = L("qcm.done.counter", "Terminé");
      /* حركة حلقة النتيجة */
      requestAnimationFrame(() => {
        const rv = stage.querySelector(".ring-val");
        if(rv) rv.style.strokeDashoffset = rv.dataset.target;
      });
      $("#qr-retry").addEventListener("click", startQuiz);
      ybRenderMath(stage);
      return;
    }

    const Q = questions[cur];
    stage.innerHTML = `
      <div class="qcm-card">
        <div class="qcm-q">${ybSanitizeHTML(Q.q)}</div>
        <div class="qcm-choices">
          ${Q.choices.map((c, i) => `
            <button type="button" class="qcm-choice" data-i="${i}">
              <span class="q-letter">${LETTERS[i] || (i + 1)}</span>
              <span class="q-choice-txt">${ybSanitizeHTML(c)}</span>
            </button>`).join("")}
        </div>
        <div class="qcm-explain" id="qcm-explain" hidden></div>
        <button id="qcm-next" class="btn btn-primary qcm-next" hidden>
          ${cur === questions.length - 1 ? L("qcm.see.result", "Voir le résultat") : L("qcm.next.q", "Question suivante")}
        </button>
      </div>`;

    $("#t-fill").style.width = ((cur) / questions.length * 100) + "%";
    $("#q-counter").textContent = (cur + 1) + " / " + questions.length;

    /* التصحيح الفوري عند الاختيار */
    $all(".qcm-choice", stage).forEach(btn => {
      btn.addEventListener("click", () => {
        const chosen = parseInt(btn.dataset.i, 10);
        const ok = (chosen === Q.correct);
        if(ok) score++;

        /* تعطيل كل الاختيارات وتلوين الصحيح والخطأ */
        $all(".qcm-choice", stage).forEach(b => {
          b.disabled = true;
          const i = parseInt(b.dataset.i, 10);
          if(i === Q.correct) b.classList.add("correct");
        });
        if(!ok) btn.classList.add("wrong");

        /* الشرح */
        const ex = $("#qcm-explain");
        ex.innerHTML = (ok ? "<b>" + L("qcm.explain.ok", "Bonne réponse !") + "</b> " : "<b>" + L("qcm.explain.bad", "Mauvaise réponse.") + "</b> ") + `<div class="qcm-explain-label" dir="rtl">${L("qcm.explain.label", "Explication en arabe :")}</div><div dir="rtl" class="qcm-explain-ar">${ybSanitizeHTML(Q.why || "")}</div>`;
        ex.hidden = false;
        $("#qcm-next").hidden = false;
        $("#t-fill").style.width = ((cur + 1) / questions.length * 100) + "%";
        ybRenderMath(ex);
      });
    });

    $("#qcm-next").addEventListener("click", () => { cur++; render(); });
    ybRenderMath(stage);
  }

  /* ---------- 4) بدء جولة جديدة (خلط + تصفير) ---------- */
  function startQuiz(){
    cur = 0;
    score = 0;
    questions = questions.sort(() => Math.random() - 0.5);
    render();
  }

  /* ---------- 5) التشغيل ---------- */
  document.addEventListener("DOMContentLoaded", () => {

    if(!chapter){
      $("#qcm-stage").innerHTML = `
        <div class="card ph-card">
          <span class="ph-badge">رابط غير صحيح</span>
          <h2 class="hand">Ce chapitre n’existe pas</h2>
          <a class="btn btn-primary" href="index.html">Retour à l’accueil</a>
        </div>`;
      return;
    }

    document.title = "QCM — " + chapter.titleFr + " — " + CONFIG.siteName;
    ybSetHeaderTitle("QCM — Chapitre " + chapter.num, "Test à choix multiples");
    $("#t-title").textContent = "QCM — Chapitre " + chapter.num;
    $("#t-title-ar").textContent = "Test à choix multiples";

    /* الشابتر المقفول */
    if((typeof LockSys !== "undefined") && LockSys.isLocked(chapId)){
      $("#qcm-stage").innerHTML = `
        <div class="card ph-card">
          <span class="ph-badge">Accès verrouillé</span>
          <h2 class="hand">Chapitre ${chapter.num} verrouillé</h2>
          <p>Déverrouillez d’abord le chapitre depuis la page d’accueil avec le code d’accès.</p>
          <a class="btn btn-primary" href="index.html">Retour à l’accueil</a>
        </div>`;
      $("#q-restart").style.display = "none";
      return;
    }

    /* ملف الأسئلة */
    const src = (typeof SECTION_FILES !== "undefined") && SECTION_FILES[chapId + "/qcm"];
    if(!src){
      $("#qcm-stage").innerHTML = `
        <div class="card ph-card">
          <span class="ph-badge">Bientôt disponible</span>
          <h2 class="hand">Le QCM de ce chapitre n’est pas encore disponible</h2>
          <p>Le QCM sera ajouté lorsque le contenu du chapitre sera terminé.</p>
          <a class="btn btn-primary" href="index.html">Retour à l’accueil</a>
        </div>`;
      $("#q-restart").style.display = "none";
      return;
    }

    const s = document.createElement("script");
    s.src = src;
    s.onload = () => {
      const data = window.QCM_CONTENT;
      if(!data || !data.questions || !data.questions.length){
        $("#qcm-stage").innerHTML = `<div class="card ph-card"><span class="ph-badge">Vide</span><h2>Le fichier de questions est vide</h2></div>`;
        return;
      }
      questions = data.questions.slice();
      const best = lsGet(bestKey, null);
      startQuiz();
      if(best !== null) showToast(Lf("qcm.best.prev", { n: best }, "Votre meilleur score précédent : " + best + "% — À vous de battre ce record !"));
    };
    s.onerror = () => {
      $("#qcm-stage").innerHTML = `<div class="card ph-card"><span class="ph-badge">Erreur</span><h2>Impossible de charger les questions</h2></div>`;
    };
    document.head.appendChild(s);

    $("#q-restart").addEventListener("click", startQuiz);
  });

})();
