/* ==========================================================================
   chess-engine.js — محرك خصم الشطرنج المحلي (Unesstudy)
   مكتوب خصيصاً لهذا الموقع: minimax مع تقليم ألفا-بيتا، ترتيب النقلات،
   وجداول تقييم المواقع (piece-square tables) فوق قوانين chess.js.
   لا يعتمد على أي LLM ولا على أي اتصال خارجي، ولا يستخدم Stockfish
   (رخصته GPL-3.0 غير متوافقة مع نطاق Apache-2.0 لهذا المستودع).
   يعمل في المتصفح (window.UnessChessEngine) وفي Node (module.exports) للاختبارات.
   ========================================================================== */

"use strict";

(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) {
    module.exports = factory();
  } else {
    root.UnessChessEngine = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {

  /* ---------- تقييم المواد + جداول المواقع ---------- */
  const PIECE_VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };

  /* جداول من منظور الأبيض، مكتوبة من الرتبة 8 نحو الرتبة 1 */
  const PST = {
    p: [
       0,  0,  0,  0,  0,  0,  0,  0,
      50, 50, 50, 50, 50, 50, 50, 50,
      10, 10, 20, 30, 30, 20, 10, 10,
       5,  5, 10, 25, 25, 10,  5,  5,
       0,  0,  0, 20, 20,  0,  0,  0,
       5, -5,-10,  0,  0,-10, -5,  5,
       5, 10, 10,-20,-20, 10, 10,  5,
       0,  0,  0,  0,  0,  0,  0,  0
    ],
    n: [
      -50,-40,-30,-30,-30,-30,-40,-50,
      -40,-20,  0,  0,  0,  0,-20,-40,
      -30,  0, 10, 15, 15, 10,  0,-30,
      -30,  5, 15, 20, 20, 15,  5,-30,
      -30,  0, 15, 20, 20, 15,  0,-30,
      -30,  5, 10, 15, 15, 10,  5,-30,
      -40,-20,  0,  5,  5,  0,-20,-40,
      -50,-40,-30,-30,-30,-30,-40,-50
    ],
    b: [
      -20,-10,-10,-10,-10,-10,-10,-20,
      -10,  0,  0,  0,  0,  0,  0,-10,
      -10,  0,  5, 10, 10,  5,  0,-10,
      -10,  5,  5, 10, 10,  5,  5,-10,
      -10,  0, 10, 10, 10, 10,  0,-10,
      -10, 10, 10, 10, 10, 10, 10,-10,
      -10,  5,  0,  0,  0,  0,  5,-10,
      -20,-10,-10,-10,-10,-10,-10,-20
    ],
    r: [
       0,  0,  0,  0,  0,  0,  0,  0,
       5, 10, 10, 10, 10, 10, 10,  5,
      -5,  0,  0,  0,  0,  0,  0, -5,
      -5,  0,  0,  0,  0,  0,  0, -5,
      -5,  0,  0,  0,  0,  0,  0, -5,
      -5,  0,  0,  0,  0,  0,  0, -5,
      -5,  0,  0,  0,  0,  0,  0, -5,
       0,  0,  0,  5,  5,  0,  0,  0
    ],
    q: [
      -20,-10,-10, -5, -5,-10,-10,-20,
      -10,  0,  0,  0,  0,  0,  0,-10,
      -10,  0,  5,  5,  5,  5,  0,-10,
       -5,  0,  5,  5,  5,  5,  0, -5,
        0,  0,  5,  5,  5,  5,  0, -5,
      -10,  5,  5,  5,  5,  5,  0,-10,
      -10,  0,  5,  0,  0,  0,  0,-10,
      -20,-10,-10, -5, -5,-10,-10,-20
    ],
    k: [
      -30,-40,-40,-50,-50,-40,-40,-30,
      -30,-40,-40,-50,-50,-40,-40,-30,
      -30,-40,-40,-50,-50,-40,-40,-30,
      -30,-40,-40,-50,-50,-40,-40,-30,
      -20,-30,-30,-40,-40,-30,-30,-20,
      -10,-20,-20,-20,-20,-20,-20,-10,
       20, 20,  0,  0,  0,  0, 20, 20,
       20, 30, 10,  0,  0, 10, 30, 20
    ]
  };

  /* تقييم من منظور الأبيض (موجب = أفضل للأبيض) */
  function evaluate(game) {
    let score = 0;
    const board = game.board(); /* [row][file]: row 0 = rank 8 */
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const piece = board[r][f];
        if (!piece) continue;
        const whiteIdx = r * 8 + f;
        const blackIdx = (7 - r) * 8 + f;
        const pst = PST[piece.type][piece.color === "w" ? whiteIdx : blackIdx];
        score += piece.color === "w" ? (PIECE_VALUE[piece.type] + pst)
                                     : -(PIECE_VALUE[piece.type] + pst);
      }
    }
    return score;
  }

  /* ---------- minimax + alpha-beta ---------- */
  const AI_DEADLINE_MS = 1400;

  function moveScoreHint(move) {
    let s = 0;
    if (move.captured) s += 10 * PIECE_VALUE[move.captured] - PIECE_VALUE[move.piece];
    if (move.promotion) s += PIECE_VALUE[move.promotion];
    if (move.san && move.san.indexOf("#") !== -1) s += 100000;
    if (move.san && move.san.indexOf("+") !== -1) s += 50;
    return s;
  }

  function orderedMoves(game) {
    const moves = game.moves({ verbose: true });
    moves.forEach(m => { m._hint = moveScoreHint(m); });
    moves.sort((a, b) => b._hint - a._hint);
    return moves;
  }

  function search(game, depth, alpha, beta, deadline) {
    /* كش مات: من عليه الدور في هذه العقدة هو الذي أُمِت */
    if (game.in_checkmate()) {
      return { score: game.turn() === "w" ? -100000 - (3 - depth) : 100000 + (3 - depth) };
    }
    if (game.in_draw() || game.in_stalemate()) return { score: 0 };
    if (depth === 0) return { score: evaluate(game) };
    if (Date.now() > deadline) return { score: evaluate(game) };

    const maximizing = game.turn() === "w";
    let best = { score: maximizing ? -Infinity : Infinity, move: null };
    const moves = orderedMoves(game);

    for (const m of moves) {
      game.move(m);
      const child = search(game, depth - 1, alpha, beta, deadline);
      game.undo();

      if (maximizing) {
        if (child.score > best.score) best = { score: child.score, move: m };
        alpha = Math.max(alpha, best.score);
      } else {
        if (child.score < best.score) best = { score: child.score, move: m };
        beta = Math.min(beta, best.score);
      }
      if (beta <= alpha) break;
    }
    return best;
  }

  /* ---------- اختيار نقلة الحاسوب حسب المستوى ---------- */
  function chooseAiMove(game, level, deadlineMs) {
    const moves = game.moves({ verbose: true });
    if (!moves.length) return null;

    if (level <= 1) {
      /* مبتدئ: يفضل الأخذ إن وُجد، وإلا نقلة عشوائية قانونية */
      const captures = moves.filter(m => m.captured || m.promotion);
      const pool = captures.length ? captures : moves;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    const depth = (level >= 3) ? 3 : 2;
    const deadline = Date.now() + (deadlineMs || AI_DEADLINE_MS);
    const result = search(game, depth, -Infinity, Infinity, deadline);
    if (result.move) return result.move;
    /* احتياط: أفضل نقلة بسطح واحد */
    let bestMove = null;
    let bestScore = game.turn() === "w" ? -Infinity : Infinity;
    for (const m of moves) {
      game.move(m);
      const s = evaluate(game);
      game.undo();
      if (game.turn() === "w" ? s > bestScore : s < bestScore) {
        bestScore = s;
        bestMove = m;
      }
    }
    return bestMove || moves[0];
  }

  return {
    PIECE_VALUE: PIECE_VALUE,
    PST: PST,
    evaluate: evaluate,
    chooseAiMove: chooseAiMove,
    search: search
  };
});
