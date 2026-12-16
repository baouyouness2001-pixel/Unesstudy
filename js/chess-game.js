/* ==========================================================================
   chess-game.js — لعبة الشطرنج ضد الحاسوب (Unesstudy)
   القوانين: chess.js (vendored, BSD-2-Clause) — قوانين كاملة:
     نقلات قانونية، تمليك، أخذ بالمرور، ترقية، كش/مات/بات، 50 نقلة، تكرار ثلاثي.
   خصم الحاسوب: المحرك المحلي المشترك js/chess-engine.js
     (minimax + تقليم ألفا-بيتا + جداول تقييم) — بدون اتصال خارجي وبدون LLM.
   واجهة CSP-clean: بدون أي inline event handlers.
   ========================================================================== */

"use strict";

(function(){
  if (typeof window.Chess !== "function") {
    /* chess.js failed to load — show a clear message instead of a dead board */
    document.addEventListener("DOMContentLoaded", () => {
      const el = document.getElementById("chess-status");
      if (el) el.textContent = "تعذر تحميل محرك الشطرنج المحلي (vendor/chess/chess.js).";
    });
    return;
  }

  const GLYPHS = {
    w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
    b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" }
  };

  /* ---------- محرك الحاسوب: وحدة مشتركة قابلة للاختبار ---------- */
  const Engine = window.UnessChessEngine || {};

  function chooseAiMove(game, level){
    if (!Engine || typeof Engine.chooseAiMove !== "function") {
      const moves = game.moves({ verbose: true });
      return moves.length ? moves[Math.floor(Math.random() * moves.length)] : null;
    }
    return Engine.chooseAiMove(game, level);
  }

  /* ---------- واجهة الرقعة ---------- */
  const FILES = "abcdefgh";
  let game = null;
  let playerColor = "w";
  let selectedSquare = null;
  let legalTargets = [];
  let pendingPromotion = null;
  let aiThinking = false;

  const boardEl = document.getElementById("chess-board");
  const statusEl = document.getElementById("chess-status");
  const movesEl = document.getElementById("chess-moves");
  const promoEl = document.getElementById("chess-promo");

  function isPlayerTurn(){
    return !game.game_over() && game.turn() === playerColor && !aiThinking;
  }

  function statusText(){
    if (game.in_checkmate()){
      const loser = game.turn() === "w" ? "الأبيض" : "الأسود";
      return "كش مات! فاز " + (loser === "الأبيض" ? "الأسود" : "الأبيض") + " — Échec et mat.";
    }
    if (game.in_stalemate()) return "بات — تعادل بدون مات (Pat).";
    if (game.in_threefold_repetition()) return "تعادل بالتكرار الثلاثي.";
    if (game.insufficient_material()) return "تعادل — مواد غير كافية للمات.";
    if (game.in_draw()) return "تعادل (قاعدة الخمسين نقلة أو موقف آخر).";
    const turnLabel = game.turn() === "w" ? "الأبيض" : "الأسود";
    const who = game.turn() === playerColor ? "دورك" : "الحاسوب يفكر...";
    return who + " (" + turnLabel + ")" + (game.in_check() ? " — كش!" : "");
  }

  function refreshStatus(){
    statusEl.textContent = statusText();
    statusEl.classList.toggle("is-check", game.in_check() && !game.game_over());
    statusEl.classList.toggle("is-over", game.game_over());
  }

  function renderBoard(){
    const board = game.board();
    let html = "";
    /* من منظور اللاعب: الأبيض يرى الرتبة 8 في الأعلى */
    for (let row = 0; row < 8; row++){
      const rank = playerColor === "w" ? 8 - row : row + 1;
      for (let col = 0; col < 8; col++){
        const fileIdx = playerColor === "w" ? col : 7 - col;
        const square = FILES[fileIdx] + rank;
        const piece = board[8 - rank][fileIdx];
        /* مربع داكن عندما يكون (ملف + رتبة) فردياً: a1 داكن، h1 فاتح */
        const dark = (fileIdx + rank) % 2 === 1;
        const classes = ["chess-square", dark ? "is-dark" : "is-light"];
        if (selectedSquare === square) classes.push("is-selected");
        if (legalTargets.some(t => t.to === square)) classes.push("is-target");
        if (legalTargets.some(t => t.to === square && t.captured)) classes.push("is-capture");
        const glyph = piece ? GLYPHS[piece.color][piece.type] : "";
        html += '<button type="button" class="' + classes.join(" ") + '" data-square="' + square +
                '" aria-label="' + square + (piece ? " " + piece.color + piece.type : " فارغ") + '">' +
                (glyph ? '<span class="chess-glyph' + (piece.color === "w" ? " is-white-piece" : "") + '">' + glyph + "</span>" : "") +
                "</button>";
      }
    }
    boardEl.innerHTML = html;
  }

  function renderHistory(){
    const history = game.history();
    let html = "";
    for (let i = 0; i < history.length; i += 2){
      const num = (i / 2) + 1;
      html += '<li><span class="chess-move-num">' + num + '.</span> ' +
              '<span dir="ltr">' + history[i] + (history[i + 1] ? "  " + history[i + 1] : "") + "</span></li>";
    }
    movesEl.innerHTML = html;
    movesEl.scrollTop = movesEl.scrollHeight;
  }

  function render(){
    renderBoard();
    renderHistory();
    refreshStatus();
    document.getElementById("chess-undo").disabled = game.history().length < 2;
  }

  function clearSelection(){
    selectedSquare = null;
    legalTargets = [];
  }

  function scheduleAiMove(){
    if (game.game_over()) return;
    aiThinking = true;
    refreshStatus();
    /* setTimeout يسمح للواجهة برسم حالة «يفكر...» قبل الحساب */
    setTimeout(() => {
      try{
        const level = parseInt(document.getElementById("chess-difficulty").value, 10) || 2;
        const move = chooseAiMove(game, level);
        if (move) game.move(move);
      }catch(e){
        /* نقلة غير متوقعة لا توقف اللعبة */
      }
      aiThinking = false;
      clearSelection();
      render();
    }, 220);
  }

  function tryPlayerMove(from, to){
    /* الترقية: نفتح نافذة الاختيار بدل فرض ملكة */
    const candidates = game.moves({ square: from, verbose: true }).filter(m => m.to === to);
    if (!candidates.length) return false;
    if (candidates.some(m => m.promotion)){
      pendingPromotion = { from, to };
      promoEl.hidden = false;
      return true;
    }
    const move = game.move({ from, to });
    if (!move) return false;
    clearSelection();
    render();
    if (!game.game_over()) scheduleAiMove();
    return true;
  }

  function onSquareClick(square){
    if (!isPlayerTurn()) return;
    if (selectedSquare){
      if (square === selectedSquare){ clearSelection(); render(); return; }
      const applied = tryPlayerMove(selectedSquare, square);
      if (applied) return;
      /* إعادة تحديد: النقرة على قطعة أخرى صديقة */
      const targets = game.moves({ square, verbose: true });
      if (targets.length){ selectedSquare = square; legalTargets = targets; render(); return; }
      clearSelection(); render(); return;
    }
    const piece = game.get(square);
    if (piece && piece.color === playerColor){
      const targets = game.moves({ square, verbose: true });
      if (targets.length){ selectedSquare = square; legalTargets = targets; render(); return; }
    }
  }

  boardEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".chess-square");
    if (btn) onSquareClick(btn.dataset.square);
  });

  /* ---------- نافذة الترقية ---------- */
  document.querySelectorAll(".chess-promo-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!pendingPromotion) return;
      const { from, to } = pendingPromotion;
      pendingPromotion = null;
      promoEl.hidden = true;
      const move = game.move({ from, to, promotion: btn.dataset.promo });
      if (move){
        clearSelection();
        render();
        if (!game.game_over()) scheduleAiMove();
      }
    });
  });
  document.getElementById("chess-promo-cancel").addEventListener("click", () => {
    pendingPromotion = null;
    promoEl.hidden = true;
    clearSelection();
    render();
  });

  /* ---------- التحكم ---------- */
  document.getElementById("chess-new").addEventListener("click", () => {
    playerColor = document.getElementById("chess-side").value;
    game = new Chess();
    clearSelection();
    render();
    if (playerColor === "b") scheduleAiMove();
    else showToast("لعبة جديدة — تلعب بالأبيض، حظاً موفقاً!");
  });

  document.getElementById("chess-undo").addEventListener("click", () => {
    if (aiThinking) return;
    /* تراجع نقلة اللاعب + نقلة الحاسوب */
    game.undo();
    if (game.turn() !== playerColor && game.history().length) game.undo();
    clearSelection();
    render();
  });

  document.getElementById("chess-side").addEventListener("change", () => {
    /* تغيير الجهة يبدأ لعبة جديدة تلقائياً */
    document.getElementById("chess-new").click();
  });

  /* ---------- الإقلاع ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    game = new Chess();
    render();
  });
})();
