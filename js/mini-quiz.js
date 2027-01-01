/* Self-contained interactive study example. No API, accounts, or persistent storage. */
(function () {
  "use strict";
  const examples = [
    { question: "ما جذرا المعادلة؟", math: "x² − 5x + 6 = 0", choices: ["1, 6", "2, 3", "−2, −3"], correct: 1,
      explanation: "صحيح! (x − 2)(x − 3) = 0، إذن الجذران 2 و3." },
    { question: "ما قيمة الدالة عند x = 3؟", math: "f(x) = 2x + 1", choices: ["5", "6", "7"], correct: 2,
      explanation: "ممتاز! بالتعويض: 2 × 3 + 1 = 7." }
  ];
  for (const quiz of document.querySelectorAll("[data-mini-quiz]")) {
    const question = quiz.querySelector("[data-quiz-question]");
    const math = quiz.querySelector("[data-quiz-math]");
    const feedback = quiz.querySelector("[data-quiz-feedback]");
    const counter = quiz.querySelector(".quiz-kicker span:last-child");
    const next = quiz.querySelector("[data-quiz-next]");
    const buttons = Array.from(quiz.querySelectorAll("[data-quiz-option]"));
    if (!question || !math || !feedback || !counter || !next || buttons.length !== 3) continue;
    let index = 0, answered = false;
    function render() {
      const ex = examples[index];
      answered = false;
      question.textContent = ex.question;
      math.textContent = ex.math;
      counter.textContent = String(index + 1).padStart(2, "0") + " / 02";
      buttons.forEach((b, i) => {
        b.querySelector("b").textContent = ex.choices[i];
        b.classList.remove("is-correct", "is-wrong");
        b.disabled = false;
        b.setAttribute("aria-pressed", "false");
      });
      feedback.textContent = "جرّب تختار الجواب الصحيح.";
      feedback.className = "quiz-feedback";
      next.hidden = true;
    }
    buttons.forEach((button, i) => button.addEventListener("click", () => {
      if (answered) return;
      buttons.forEach(b => { b.classList.remove("is-wrong"); b.setAttribute("aria-pressed", "false"); });
      button.setAttribute("aria-pressed", "true");
      if (i !== examples[index].correct) {
        button.classList.add("is-wrong");
        feedback.textContent = "ماشي مشكل، جرّب مرة أخرى.";
        feedback.className = "quiz-feedback quiz-feedback-wrong";
        return;
      }
      answered = true;
      button.classList.add("is-correct");
      feedback.textContent = examples[index].explanation;
      feedback.className = "quiz-feedback quiz-feedback-correct";
      next.textContent = index === examples.length - 1 ? "إعادة التحدّي ↺" : "السؤال التالي ←";
      next.hidden = false;
    }));
    next.addEventListener("click", () => { index = (index + 1) % examples.length; render(); buttons[0].focus(); });
    render();
  }
})();
