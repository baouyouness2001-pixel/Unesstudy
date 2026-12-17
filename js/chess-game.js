/* ==========================================================================
   chess-game.js — لعبة الشطرنج ضد ذكاء اصطناعي محلي (Unesstudy)
   القواعد: chess.js 0.13.4 (BSD-2-Clause) مستضافة محلياً في vendor/chess/.
   الذكاء: minimax + alpha-beta + ترتيب نقلات + جداول تقييم المواقع (PST)
   مع تعميق تدريجي داخل ميزانية عُقد ثابتة — لا يعتمد على أي خدمة خارجية
   ولا على أي نموذج لغوي، ويعمل بالكامل داخل المتصفح.
   ========================================================================== */

"use strict";

(function () {
  const boardEl = document.getElementById("chess-board");
  if (!boardEl) return;

  /* chess.js 0.13.4 (BSD-2-Clause) مبنية بصيغة ESM — تُحمَّل ديناميكياً من vendor محلي */
  let Chess = null;

  /* -------------------- الحالة العامة -------------------- */
  const GLYPHS = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
  const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const RANKS = ["8", "7", "6", "5", "4", "3", "2", "1"];

  let game = null;   /* يُنشأ بعد تحميل المحرك في boot() */
  let playerColor = "w";
  let flipped = false;
  let selectedSquare = null;
  let legalTargets = [];
  let thinking = false;
  let pendingPromotion = null;   /* { from, to } */
  let lastMove = null;           /* { from, to } للتمييز البصري */

  const difficultyDepth = { easy: 0, medium: 1, hard: 2, expert: 3 };
  const NODE_BUDGET = 60000;

  /* -------------------- جداول التقييم (من منظور الأبيض) -------------------- */
  const PAWN_PST = [
     0,  0,  0,  0,  0,  0,  0,  0,
    50, 50, 50, 50, 50, 50, 50, 50,
    10, 10, 20, 30, 30, 20, 10, 10,
     5,  5, 10, 25, 25, 10,  5,  5,
     0,  0,  0, 20, 20,  0,  0,  0,
     5, -5,-10,  0,  0,-10, -5,  5,
     5, 10, 10,-20,-20, 10, 10,  5,
     0,  0,  0,  0,  0,  0,  0,  0
  ];
  const KNIGHT_PST = [
   -50,-40,-30,-30,-30,-30,-40,-50,
   -40,-20,  0,  0,  0,  0,-20,-40,
   -30,  0, 10, 15, 15, 10,  0,-30,
   -30,  5, 15, 20, 20, 15,  5,-30,
   -30,  0, 15, 20, 20, 15,  0,-30,
   -30,  5, 10, 15, 15, 10,  5,-30,
   -40,-20,  0,  5,  5,  0,-20,-40,
   -50,-40,-30,-30,-30,-30,-40,-50
  ];
  const BISHOP_PST = [
   -20,-10,-10,-10,-10,-10,-10,-20,
   -10,  0,  0,  0,  0,  0,  0,-10,
   -10,  0,  5, 10, 10,  5,  0,-10,
   -10,  5,  5, 10, 10,  5,  5,-10,
   -10,  0, 10, 10, 10, 10,  0,-10,
   -10, 10, 10, 10, 10, 10, 10,-10,
   -10,  5,  0,  0,  0,  0,  5,-10,
   -20,-10,-10,-10,-10,-10,-10,-20
  ];
  const ROOK_PST = [
     0,  0,  0,  0,  0,  0,  0,  0,
     5, 10, 10, 10, 10, 10, 10,  5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
     0,  0,  0,  5,  5,  0,  0,  0
  ];
  const QUEEN_PST = [
   -20,-10,-10, -5, -5,-10,-10,-20,
   -10,  0,  0,  0,  0,  0,  0,-10,
   -10,  0,  5,  5,  5,  5,  0,-10,
    -5,  0,  5,  5,  5,  5,  0, -5,
     0,  0,  5,  5,  5,  5,  0, -5,
   -10,  5,  5,  5,  5,  5,  0,-10,
   -10,  0,  5,  0,  0,  0,  0,-10,
   -20,-10,-10, -5, -5,-10,-10,-20
  ];
  const KING_PST = [
   -30,-40,-40,-50,-50,-40,-40,-30,
   -30,-40,-40,-50,-50,-40,-40,-30,
   -30,-40,-40,-50,-50,-40,-40,-30,
   -30,-40,-40,-50,-50,-40,-40,-30,
   -20,-30,-30,-40,-40,-30,-30,-20,
   -10,-20,-20,-20,-20,-20,-20,-10,
    20, 20,  0,  0,  0,  0, 20, 20,
    20, 30, 10,  0,  0, 10, 30, 20
  ];
  const PST = { p: PAWN_PST, n: KNIGHT_PST, b: BISHOP_PST, r: ROOK_PST, q: QUEEN_PST, k: KING_PST };
  const VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };

  function evaluate(gameRef) {
    let score = 0;
    const board = gameRef.board();
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const sq = board[r][c];
        if (!sq) continue;
        const idx = r * 8 + c;
        const pst = PST[sq.type];
        if (sq.color === "w") {
          score += VALUE[sq.type] + pst[idx];
        } else {
          /* الصفوف معكوسة بالنسبة للأسود */
          score -= VALUE[sq.type] + pst[(7 - r) * 8 + c];
        }
      }
    }
    return score; /* موجب = أفضل للأبيض */
  }

  /* -------------------- الذكاء: minimax + alpha-beta -------------------- */
  let nodesSearched = 0;
  let budgetExceeded = false;

  function moveScore(m) {
    let s = 0;
    if (m.captured) s += 10 * VALUE[m.captured] - VALUE[m.piece];
    if (m.promotion) s += VALUE[m.promotion];
    if (m.san && m.san.indexOf("#") !== -1) s += 100000;
    if (m.san && m.san.indexOf("+") !== -1) s += 50;
    return s;
  }

  function moveOrder(moves) {
    return moves.slice().sort((a, b) => moveScore(b) - moveScore(a));
  }

  function quiescence(gameRef, alpha, beta) {
    nodesSearched++;
    const stand = gameRef.turn() === "w" ? evaluate(gameRef) : -evaluate(gameRef);
    if (stand >= beta) return beta;
    if (stand > alpha) alpha = stand;
    if (nodesSearched > NODE_BUDGET) { budgetExceeded = true; return alpha; }
    const caps = gameRef.moves({ verbose: true }).filter(m => Boolean(m.captured) || Boolean(m.promotion));
    for (const move of moveOrder(caps)) {
      gameRef.move(move);
      const score = -quiescence(gameRef, -beta, -alpha);
      gameRef.undo();
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
      if (budgetExceeded) return alpha;
    }
    return alpha;
  }

  function search(gameRef, depth, alpha, beta) {
    nodesSearched++;
    if (gameRef.in_checkmate()) return -100000 - depth; /* الخسارة الأسرع أسوأ */
    if (gameRef.in_draw() || gameRef.in_stalemate()) return 0;
    if (depth <= 0) return quiescence(gameRef, alpha, beta);
    if (nodesSearched > NODE_BUDGET) {
      budgetExceeded = true;
      return gameRef.turn() === "w" ? evaluate(gameRef) : -evaluate(gameRef);
    }
    const moves = moveOrder(gameRef.moves({ verbose: true }));
    let best = -Infinity;
    for (const move of moves) {
      gameRef.move(move);
      const score = -search(gameRef, depth - 1, -beta, -alpha);
      gameRef.undo();
      if (score > best) best = score;
      if (best > alpha) alpha = best;
      if (alpha >= beta) break;
      if (budgetExceeded) break;
    }
    return best;
  }

  function chooseAiMove() {
    const level = document.getElementById("chess-difficulty").value;
    const moves = game.moves({ verbose: true });
    if (!moves.length) return null;

    if (level === "easy") {
      /* عشوائي مع انحياز بسيط نحو الالتقاط إن وُجد */
      const captures = moves.filter(m => Boolean(m.captured));
      const pool = (captures.length && Math.random() < 0.4) ? captures : moves;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    const maxDepth = difficultyDepth[level];
    nodesSearched = 0;
    budgetExceeded = false;
    const ordered = moveOrder(moves);
    let bestMove = ordered[0];

    for (let depth = 1; depth <= maxDepth; depth++) {
      let localAlpha = -Infinity;
      let localBest = bestMove;
      let finished = true;
      for (const move of ordered) {
        game.move(move);
        const betaRoot = (localAlpha === -Infinity) ? Infinity : -localAlpha;
        const score = -search(game, depth - 1, -Infinity, betaRoot);
        game.undo();
        if (score > localAlpha) { localAlpha = score; localBest = move; }
        if (budgetExceeded) { finished = false; break; }
      }
      if (finished && !budgetExceeded) {
        bestMove = localBest;
      } else {
        break;
      }
    }
    return bestMove;
  }

  /* -------------------- عرض الرقعة -------------------- */
  function squareName(r, c) {
    /* r,c من منظور العرض؛ نعيد اسم المربع الحقيقي */
    const viewR = flipped ? 7 - r : r;
    const viewC = flipped ? 7 - c : c;
    return FILES[viewC] + RANKS[viewR];
  }

  function render() {
    const board = game.board();
    boardEl.replaceChildren();
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const name = squareName(r, c);
        const data = board[flipped ? 7 - r : r][flipped ? 7 - c : c];
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "chess-square " + (((r + c) % 2 === 0) ? "is-light" : "is-dark");
        cell.dataset.square = name;
        cell.setAttribute("aria-label", name);
        if (lastMove && (name === lastMove.from || name === lastMove.to)) cell.classList.add("is-last");
        if (selectedSquare === name) cell.classList.add("is-selected");
        if (legalTargets.some(m => m.to === name)) cell.classList.add("is-target");
        if (data) {
          const piece = document.createElement("span");
          piece.className = "chess-piece is-" + data.color;
          piece.textContent = GLYPHS[data.type];
          piece.setAttribute("aria-hidden", "true");
          cell.appendChild(piece);
        }
        boardEl.appendChild(cell);
      }
    }
    renderHistory();
    renderFenLine();
  }

  function renderHistory() {
    const list = document.getElementById("chess-moves");
    if (!list) return;
    const history = game.history();
    list.replaceChildren();
    for (let i = 0; i < history.length; i += 2) {
      const li = document.createElement("li");
      const num = document.createElement("span");
      num.className = "chess-move-num";
      num.textContent = (i / 2 + 1) + ".";
      li.appendChild(num);
      li.appendChild(document.createTextNode(" " + history[i] + (history[i + 1] ? " — " + history[i + 1] : "")));
      list.appendChild(li);
    }
    list.scrollTop = list.scrollHeight;
  }

  function renderFenLine() {
    const node = document.getElementById("chess-fen-line");
    if (node) node.textContent = "FEN: " + game.fen();
  }

  function setStatus(text, kind) {
    const box = document.getElementById("chess-status");
    const node = document.getElementById("chess-status-text");
    if (node) node.textContent = text;
    if (box) {
      box.classList.toggle("is-good", kind === "good");
      box.classList.toggle("is-err", kind === "err");
    }
  }

  function showToastSafe(message) {
    if (typeof showToast === "function") showToast(message);
  }

  /* -------------------- وصف حالة المباراة -------------------- */
  function refreshStatus(thinkingNow) {
    if (thinkingNow) { setStatus("الذكاء الاصطناعي يفكّر...", ""); return; }
    if (game.in_checkmate()) {
      const winnerIsAi = game.turn() !== playerColor;
      setStatus("كش مات! فاز " + (winnerIsAi ? "الذكاء الاصطناعي" : "أنت") + " — ابدأ لعبة جديدة للمحاولة مجدداً.", winnerIsAi ? "err" : "good");
      return;
    }
    if (game.in_stalemate()) { setStatus("تعادل — وضعية زلق (Stalemate).", "good"); return; }
    if (game.in_threefold_repetition()) { setStatus("تعادل — تكرار الوضعية ثلاث مرات.", "good"); return; }
    if (game.insufficient_material()) { setStatus("تعادل — مادة غير كافية للكش مات.", "good"); return; }
    if (game.in_draw()) { setStatus("تعادل — قاعدة الخمسين نقلة.", "good"); return; }
    if (game.in_check()) {
      setStatus(game.turn() === playerColor ? "أنت في وضع كش! احمِ ملكك." : "الذكاء الاصطناعي في وضع كش.", "err");
      return;
    }
    setStatus(game.turn() === playerColor ? "دورك — اللعب بالـ" + (playerColor === "w" ? "أبيض" : "أسود") : "دور الذكاء الاصطناعي...", "");
  }

  /* -------------------- التفاعل -------------------- */
  function playerMovesAllowed() {
    return !thinking && !game.game_over() && game.turn() === playerColor;
  }

  function selectSquare(square) {
    const target = legalTargets.find(m => m.to === square);
    if (target) {
      if (target.flags && target.flags.indexOf("p") !== -1) {
        pendingPromotion = { from: target.from, to: target.to };
        openPromotionModal();
        return;
      }
      applyPlayerMove(target.from, target.to, undefined);
      return;
    }
    const piece = game.get(square);
    if (piece && piece.color === playerColor) {
      selectedSquare = square;
      legalTargets = game.moves({ square, verbose: true });
      render();
      if (!legalTargets.length) setStatus("لا توجد نقلات متاحة لهذه القطعة.", "");
      return;
    }
    selectedSquare = null;
    legalTargets = [];
    render();
  }

  function applyPlayerMove(from, to, promotion) {
    const move = game.move({ from, to, promotion: promotion || "q" });
    if (!move) { showToastSafe("نقلة غير قانونية."); return; }
    selectedSquare = null;
    legalTargets = [];
    lastMove = { from: move.from, to: move.to };
    render();
    maybeAiTurn();
  }

  function maybeAiTurn() {
    if (game.game_over() || game.turn() === playerColor) { refreshStatus(false); return; }
    thinking = true;
    refreshStatus(true);
    /* تأخير قصير حتى يظهر نص «يفكّر» قبل الحساب المتزامن */
    setTimeout(() => {
      let move = null;
      try {
        move = chooseAiMove();
      } catch (error) {
        move = null;
      }
      thinking = false;
      if (!move) { refreshStatus(false); return; }
      const applied = game.move(move);
      lastMove = applied ? { from: applied.from, to: applied.to } : null;
      render();
      refreshStatus(false);
    }, 150);
  }

  /* -------------------- نافذة الترقية -------------------- */
  function openPromotionModal() {
    const backdrop = document.getElementById("chess-promo-backdrop");
    if (backdrop) backdrop.hidden = false;
  }
  function closePromotionModal() {
    const backdrop = document.getElementById("chess-promo-backdrop");
    if (backdrop) backdrop.hidden = true;
  }
  function cancelPromotion() {
    pendingPromotion = null;
    closePromotionModal();
    selectedSquare = null;
    legalTargets = [];
    render();
  }

  /* -------------------- الأزرار -------------------- */
  function newGame() {
    if (!Chess) return;
    game = new Chess();
    playerColor = document.getElementById("chess-side").value;
    flipped = playerColor === "b";
    selectedSquare = null;
    legalTargets = [];
    lastMove = null;
    thinking = false;
    pendingPromotion = null;
    closePromotionModal();
    render();
    maybeAiTurn();
  }

  function undoMove() {
    if (!Chess || thinking || game.history().length === 0) return;
    game.undo();
    if (game.history().length && game.turn() !== playerColor) game.undo();
    selectedSquare = null;
    legalTargets = [];
    lastMove = null;
    render();
    if (!game.game_over() && game.turn() !== playerColor) {
      maybeAiTurn();
    } else {
      refreshStatus(false);
    }
  }

  document.getElementById("chess-new").addEventListener("click", newGame);
  document.getElementById("chess-undo").addEventListener("click", undoMove);
  document.getElementById("chess-flip").addEventListener("click", () => {
    flipped = !flipped;
    render();
  });
  document.getElementById("chess-side").addEventListener("change", newGame);
  document.getElementById("chess-difficulty").addEventListener("change", () => {
    showToastSafe("سيُطبَّق المستوى الجديد على النقلات القادمة.");
  });

  boardEl.addEventListener("click", (event) => {
    const cell = event.target.closest(".chess-square");
    if (!cell || !game) return;
    if (!playerMovesAllowed()) {
      if (!game.game_over() && thinking) setStatus("انتظر — الذكاء الاصطناعي يفكّر...", "");
      return;
    }
    selectSquare(cell.dataset.square);
  });

  document.getElementById("chess-promo-choices").addEventListener("click", (event) => {
    const btn = event.target.closest(".chess-promo-btn");
    if (!btn || !pendingPromotion) return;
    const { from, to } = pendingPromotion;
    pendingPromotion = null;
    closePromotionModal();
    applyPlayerMove(from, to, btn.dataset.promo);
  });
  document.getElementById("chess-promo-cancel").addEventListener("click", cancelPromotion);
  document.getElementById("chess-promo-backdrop").addEventListener("click", (event) => {
    if (event.target.id === "chess-promo-backdrop") cancelPromotion();
  });

  /* -------------------- الإقلاع (السكريبت محمّل بـ defer → الـDOM جاهز) --------------------
     نحمّل محرك القواعد المحلي أولاً ثم نشغّل اللعبة. */
  import("../vendor/chess/chess.mjs")
    .then((module) => {
      Chess = (module && (module.Chess || module.default)) || null;
      if (!Chess) throw new Error("محرك الشطرنج غير متاح.");
      game = new Chess();
      render();
      refreshStatus(false);
      if (game.turn() !== playerColor) maybeAiTurn();
    })
    .catch((error) => {
      console.error("[Chess] فشل تحميل محرك القواعد المحلي:", error);
      setStatus("تعذر تحميل محرك الشطرنج المحلي — أعد تحميل الصفحة.", "err");
    });
})();
