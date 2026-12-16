/* ==========================================================================
   chess-game.js — لعبة الشطرنج ضد الحاسوب (Unesstudy)
   --------------------------------------------------------------------------
   القواعد الكاملة (الترقية، التبييت، الأخذ بالمرور، التعادل بثلاث مرات
   أو بقاعدة الخمسين نقلة) يضمنها محرك chess.js المُستضاف محلياً
   (vendor/chess/chess.min.js — رخصة BSD-2-Clause).
   خصم الحاسوب: بحث Minimax مع تقليم Alpha-Beta وتقييم مادة + مواقع —
   خوارزمية محلية بحتة داخل المتصفح، لا اعتماد على أي خدمة أو مساعد لغوي.
   ثلاثة مستويات: سهل (عمق 1) — متوسط (عمق 2) — صعب (عمق 3).
   --------------------------------------------------------------------------
   عمل الصفحة بالكامل دون inline event handlers التزاماً بسياسة CSP.
   ========================================================================== */

"use strict";

(function () {

  if (typeof Chess === "undefined") {
    /* محرك chess.js غير متاح: نعرض رسالة واضحة بدل صفحة معطلة */
    document.addEventListener("DOMContentLoaded", () => {
      const statusEl = document.getElementById("chess-status");
      if (statusEl) {
        statusEl.textContent = "تعذر تحميل محرك الشطرنج المحلي — أعد تحميل الصفحة.";
        statusEl.classList.add("is-bad");
      }
    });
    return;
  }

  /* ---------- عناصر الصفحة ---------- */
  const boardEl = document.getElementById("chess-board");
  const statusEl = document.getElementById("chess-status");
  const movesEl = document.getElementById("chess-moves");
  const capturedEl = document.getElementById("chess-captured");
  const levelEl = document.getElementById("chess-level");
  const restartBtn = document.getElementById("chess-restart");
  const promoEl = document.getElementById("chess-promo");
  const promoCancelBtn = document.getElementById("chess-promo-cancel");

  /* ---------- رموز القطع (Unicode) ---------- */
  const GLYPHS = {
    w: { k: "\u2654", q: "\u2655", r: "\u2656", b: "\u2657", n: "\u2658", p: "\u2659" },
    b: { k: "\u265A", q: "\u265B", r: "\u265C", b: "\u265D", n: "\u265E", p: "\u265F" }
  };

  const PIECE_AR = { p: "البيدق", n: "الحصان", b: "الفيل", r: "الرخ", q: "الملكة", k: "الملك" };

  /* ---------- قيم القطع وجداول المواقع للتقييم ---------- */
  const VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };

  const PAWN_PST = [
     0,  0,  0,  0,  0,  0,  0,  0,
     5, 10, 10,-20,-20, 10, 10,  5,
     5, -5,-10,  0,  0,-10, -5,  5,
     0,  0,  0, 20, 20,  0,  0,  0,
     5,  5, 10, 25, 25, 10,  5,  5,
    10, 10, 20, 30, 30, 20, 10, 10,
    50, 50, 50, 50, 50, 50, 50, 50,
     0,  0,  0,  0,  0,  0,  0,  0
  ];

  const KNIGHT_PST = [
    -50,-40,-30,-30,-30,-30,-40,-50,
    -40,-20,  0,  5,  5,  0,-20,-40,
    -30,  5, 10, 15, 15, 10,  5,-30,
    -30,  0, 15, 20, 20, 15,  0,-30,
    -30,  5, 15, 20, 20, 15,  5,-30,
    -30,  0, 10, 15, 15, 10,  0,-30,
    -40,-20,  0,  0,  0,  0,-20,-40,
    -50,-40,-30,-30,-30,-30,-40,-50
  ];

  /* ---------- حالة اللعبة ---------- */
  const game = new Chess();
  let selectedSquare = null;
  let legalTargets = [];
  let lastMove = null;
  let playerTurn = true;
  let pendingPromotion = null;   /* { from, to } في انتظار اختيار القطعة */

  const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const RANKS = ["8", "7", "6", "5", "4", "3", "2", "1"];

  function squareAt(fileIdx, rankIdx) {
    return FILES[fileIdx] + RANKS[rankIdx];
  }

  /* ---------- بناء اللوح ---------- */
  function buildBoard() {
    boardEl.replaceChildren();
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const square = squareAt(f, r);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chess-square " + ((r + f) % 2 === 0 ? "light" : "dark");
        btn.dataset.square = square;
        btn.setAttribute("aria-label", square);
        btn.addEventListener("click", () => onSquareClick(square));
        boardEl.appendChild(btn);
      }
    }
  }

  function pieceAt(square) {
    /* board() يرجع الصفوف من الرتبة 8 إلى 1 */
    const board = game.board();
    const f = FILES.indexOf(square[0]);
    const r = 8 - Number(square[1]);
    return board[r][f];
  }

  function render() {
    const selectedSet = new Set(legalTargets.map(m => m.to));
    const captureSet = new Set(legalTargets.filter(m => m.captured).map(m => m.to));

    boardEl.querySelectorAll(".chess-square").forEach(el => {
      const square = el.dataset.square;
      const piece = pieceAt(square);
      let glyph = "";
      if (piece) {
        glyph = GLYPHS[piece.color][piece.type];
        el.classList.toggle("chess-piece-w", piece.color === "w");
        el.classList.toggle("chess-piece-b", piece.color === "b");
        el.setAttribute("aria-label", square + " — " + PIECE_AR[piece.type] + " (" + (piece.color === "w" ? "أبيض" : "أسود") + ")");
      } else {
        el.setAttribute("aria-label", square);
      }
      el.textContent = glyph;

      el.classList.toggle("is-selected", selectedSquare === square);
      el.classList.toggle("is-target", selectedSet.has(square) && !captureSet.has(square));
      el.classList.toggle("is-capture", captureSet.has(square));
      el.classList.toggle("is-lastmove", !!lastMove && (lastMove.from === square || lastMove.to === square));
      el.classList.toggle("is-ai-thinking", !playerTurn && piece && piece.color === "b");
    });

    renderMoves();
    renderCaptured();
    renderStatus();
  }

  function renderMoves() {
    const history = game.history({ verbose: true });
    movesEl.replaceChildren();
    for (let i = 0; i < history.length; i += 2) {
      const li = document.createElement("li");
      const whiteMove = history[i].san;
      const blackMove = history[i + 1] ? history[i + 1].san : "";
      li.textContent = whiteMove + (blackMove ? "  ·  " + blackMove : "");
      movesEl.appendChild(li);
    }
  }

  function renderCaptured() {
    /* القطع المأخوذة = الفرق بين المجموعة الكاملة والموجود على اللوح */
    const full = { w: { p: 8, n: 2, b: 2, r: 2, q: 1 }, b: { p: 8, n: 2, b: 2, r: 2, q: 1 } };
    const onBoard = { w: {}, b: {} };
    game.board().forEach(row => row.forEach(cell => {
      if (cell) onBoard[cell.color][cell.type] = (onBoard[cell.color][cell.type] || 0) + 1;
    }));

    capturedEl.replaceChildren();
    /* الأبيض يأخذ القطع السوداء والعكس */
    [["b", "cap-w", "أبيض"], ["w", "cap-b", "أسود"]].forEach(([victimColor, cls]) => {
      Object.keys(full[victimColor]).forEach(type => {
        const taken = full[victimColor][type] - (onBoard[victimColor][type] || 0);
        for (let i = 0; i < taken; i++) {
          const span = document.createElement("span");
          span.className = cls;
          span.textContent = GLYPHS[victimColor][type];
          span.title = "أُخذت من " + (victimColor === "b" ? "الأسود" : "الأبيض");
          capturedEl.appendChild(span);
        }
      });
    });
  }

  function renderStatus() {
    statusEl.classList.remove("is-ok", "is-bad");
    if (game.in_checkmate()) {
      const loser = game.turn() === "w" ? "الأبيض" : "الأسود";
      const youWon = game.turn() === "b";
      statusEl.textContent = youWon
        ? "كش مات! فزتَ على الحاسوب — مباراة جميلة."
        : "كش مات! فاز الحاسوب — أعد المحاولة بـ«مباراة جديدة».";
      statusEl.classList.add(youWon ? "is-ok" : "is-bad");
      return;
    }
    if (game.in_stalemate()) {
      statusEl.textContent = "طريق مسدود (Stalemate) — تعادل.";
      return;
    }
    if (game.in_threefold_repetition()) {
      statusEl.textContent = "تعادل — تكرار الوضع ثلاث مرات.";
      return;
    }
    if (game.insufficient_material()) {
      statusEl.textContent = "تعادل — مواد غير كافية للمات.";
      return;
    }
    if (game.in_draw()) {
      statusEl.textContent = "تعادل — قاعدة الخمسين نقلة.";
      return;
    }
    if (game.in_check()) {
      const who = game.turn() === "w" ? "ملكك (الأبيض)" : "ملك الحاسوب (الأسود)";
      statusEl.textContent = "كش على " + who + "!";
      statusEl.classList.add("is-bad");
      return;
    }
    if (!playerTurn) {
      statusEl.textContent = "الحاسوب يفكر...";
      return;
    }
    statusEl.textContent = selectedSquare
      ? "اختَر مربع الوجهة، أو اضغط القطعة نفسها للإلغاء."
      : "أنت تلعب بالأبيض — اختر قطعة ثم مربع الوجهة.";
  }

  /* ---------- التفاعل ---------- */
  function clearSelection() {
    selectedSquare = null;
    legalTargets = [];
  }

  function onSquareClick(square) {
    if (!playerTurn) return;
    if (pendingPromotion) return;

    const piece = pieceAt(square);

    /* ضغط على وجهة قانونية: نفّذ النقلة */
    if (selectedSquare && selectedSquare !== square && legalTargets.some(m => m.to === square)) {
      const promoMoves = legalTargets.filter(m => m.to === square && m.promotion);
      if (promoMoves.length) {
        pendingPromotion = { from: selectedSquare, to: square };
        openPromotionDialog();
        return;
      }
      const move = game.move({ from: selectedSquare, to: square });
      if (move) {
        lastMove = move;
        afterPlayerMove();
      }
      return;
    }

    /* اختيار/تغيير قطعة الأبيض */
    if (piece && piece.color === "w") {
      if (selectedSquare === square) {
        clearSelection();
      } else {
        selectedSquare = square;
        legalTargets = game.moves({ square: square, verbose: true });
        if (!legalTargets.length) {
          /* قطعة محاصرة: لا نقلات قانونية */
        }
      }
      render();
      return;
    }

    /* ضغط خارجي: إلغاء التحديد */
    clearSelection();
    render();
  }

  function openPromotionDialog() {
    promoEl.hidden = false;
    promoEl.querySelectorAll(".chess-promo-btn").forEach(btn => {
      btn.onclick = () => {
        const kind = btn.dataset.promo;
        promoEl.hidden = true;
        const pending = pendingPromotion;
        pendingPromotion = null;
        if (!pending) return;
        const move = game.move({ from: pending.from, to: pending.to, promotion: kind });
        if (move) {
          lastMove = move;
          afterPlayerMove();
        }
      };
    });
  }

  if (promoCancelBtn) {
    promoCancelBtn.addEventListener("click", () => {
      promoEl.hidden = true;
      pendingPromotion = null;
      clearSelection();
      render();
    });
  }

  function afterPlayerMove() {
    clearSelection();
    render();
    if (game.game_over()) return;
    playerTurn = false;
    render();
    scheduleAiMove();
  }

  /* ---------- ذكاء الحاسوب: Minimax + Alpha-Beta (محلي بالكامل) ---------- */
  const DEPTH_BY_LEVEL = { easy: 1, medium: 2, hard: 3 };

  function evaluateBoard(chess, forColor) {
    /* تقييم من منظور forColor: مادة + مواقع (جداول PST) + حركية صغيرة */
    let score = 0;
    const board = chess.board();
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const cell = board[r][f];
        if (!cell) continue;
        let value = VALUE[cell.type];
        if (cell.type === "p") {
          value += PAWN_PST[cell.color === "w" ? r * 8 + f : (7 - r) * 8 + f];
        } else if (cell.type === "n") {
          value += KNIGHT_PST[cell.color === "w" ? r * 8 + f : (7 - r) * 8 + f];
        }
        score += (cell.color === "w" ? 1 : -1) * value;
      }
    }
    /* الحركية: تُحسب مرة واحدة رخيصة */
    const mobility = (chess.turn() === "w" ? 1 : -1) * chess.moves().length * 2;
    /* النتيجة موجبة لمصلحة الأبيض؛ نحوّلها لمنظور forColor */
    const whiteScore = score + mobility;
    return (forColor === "w") ? whiteScore : -whiteScore;
  }

  function minimax(chess, depth, alpha, beta, forColor) {
    if (depth === 0 || chess.game_over()) {
      if (chess.in_checkmate()) {
        /* من فقد الملك هنا هو صاحب الدور */
        return (chess.turn() === forColor) ? -100000 + (3 - depth) : 100000 - (3 - depth);
      }
      if (chess.in_draw() || chess.in_stalemate()) return 0;
      return evaluateBoard(chess, forColor);
    }

    const maximizing = chess.turn() === forColor;
    const moves = chess.moves({ verbose: true });
    /* ترتيب النقلات: الأشطام والترقية أولاً يحسّن التقليم */
    moves.sort((a, b) => ((b.captured ? VALUE[b.captured] : 0) + (b.promotion ? 800 : 0)) -
                         ((a.captured ? VALUE[a.captured] : 0) + (a.promotion ? 800 : 0)));

    if (maximizing) {
      let best = -Infinity;
      for (const m of moves) {
        chess.move({ from: m.from, to: m.to, promotion: m.promotion });
        const value = minimax(chess, depth - 1, alpha, beta, forColor);
        chess.undo();
        if (value > best) best = value;
        if (best > alpha) alpha = best;
        if (alpha >= beta) break;
      }
      return best;
    }
    let best = Infinity;
    for (const m of moves) {
      chess.move({ from: m.from, to: m.to, promotion: m.promotion });
      const value = minimax(chess, depth - 1, alpha, beta, forColor);
      chess.undo();
      if (value < best) best = value;
      if (best < beta) beta = best;
      if (alpha >= beta) break;
    }
    return best;
  }

  function aiChooseMove() {
    const depth = DEPTH_BY_LEVEL[levelEl.value] || 2;
    const moves = game.moves({ verbose: true });
    if (!moves.length) return null;

    const scored = [];
    for (const m of moves) {
      game.move({ from: m.from, to: m.to, promotion: m.promotion });
      const value = minimax(game, depth - 1, -Infinity, Infinity, "b");
      game.undo();
      scored.push({ move: m, value: value });
    }
    scored.sort((a, b) => b.value - a.value);

    /* سهل: نختار عشوائياً من أفضل ثلاث نقلات — خطأ بشري بسيط */
    if (levelEl.value === "easy") {
      const pool = scored.slice(0, Math.min(3, scored.length));
      return pool[Math.floor(Math.random() * pool.length)].move;
    }
    return scored[0].move;
  }

  function scheduleAiMove() {
    /* مهلة قصيرة حتى تظهر حالة «يفكر» وتنتهي حركة اللاعب بصرياً */
    setTimeout(() => {
      const chosen = aiChooseMove();
      if (chosen) {
        const move = game.move({ from: chosen.from, to: chosen.to, promotion: chosen.promotion });
        if (move) lastMove = move;
      }
      playerTurn = true;
      clearSelection();
      render();
    }, 300);
  }

  /* ---------- مباراة جديدة ---------- */
  function restart() {
    game.reset();
    selectedSquare = null;
    legalTargets = [];
    lastMove = null;
    playerTurn = true;
    pendingPromotion = null;
    render();
  }

  if (restartBtn) restartBtn.addEventListener("click", restart);

  /* ---------- إقلاع الصفحة ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    buildBoard();
    render();
  });

})();
