/* ==========================================================================
   chess-game.js — لعبة الشطرنج ضد الحاسوب (محلياً بالكامل)
   --------------------------------------------------------------------------
   - محرر القوانين: chess.js 1.4.0 (BSD-2-Clause) من vendor/chess — يتحقق
     من قانونية كل نقلة: التبييت، الأخذ بالتجاوز، الترقية، التعادل بالتكرار
     أو قاعدة الخمسين نقلة أو نقص المواد، والكش والكش مات.
   - ذكاء الحاسوب: خوارزمية Minimax أصلية مع تقليم Alpha-Beta وتقييم
     (قيمة القطع + مركزية + حركة). لم يُستخدم Stockfish (GPL-3.0) لعدم
     توافق رخصته مع ترخيص كود الموقع، ولا يوجد أي استخدام لنموذج لغوي.
   - الواجهة: نقر قطعة ثم مربع الهدف؛ ترقية بنافذة اختيار.
   ========================================================================== */

import { Chess } from "../vendor/chess/chess.esm.min.js";

const PIECES = { w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
                 b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" } };
const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
const VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };

const $ = (id) => document.getElementById(id);
const boardEl = $("chess-board");
const statusEl = $("chess-status");
const movesEl = $("chess-moves");

let game = new Chess();
let selected = null;
let legalTargets = [];
let playerColor = "w";
let aiThinking = false;

/* ---------- تقييم الموقع (أصلي) ---------- */
function evaluate(g) {
  let score = 0;
  const board = g.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const cell = board[r][c];
      if (!cell) continue;
      let v = VALUES[cell.type];
      /* مكافأة مركزية بسيطة للقطع غير الملك */
      if (cell.type !== "k") {
        const center = 3.5 - (Math.abs(3.5 - c) + Math.abs(3.5 - r)) * 0.18;
        v += center * 4;
      }
      score += cell.color === "w" ? v : -v;
    }
  }
  return score;
}

function orderMoves(moves) {
  /* فحص الأخذ أولاً يُحسّن التقليم */
  return moves.slice().sort((a, b) => {
    const capA = a.captured ? VALUES[a.captured] : 0;
    const capB = b.captured ? VALUES[b.captured] : 0;
    return capB - capA;
  });
}

function minimax(g, depth, alpha, beta, color) {
  /* Negamax: القيمة دائماً من منظور الجهة المسموح لها بالحركة في هذه العقدة.
     color = +1 إن كان الأبيض يحرك، -1 إن كان الأسود. */
  if (g.isCheckmate()) return -100000 - depth;
  if (g.isDraw() || g.isStalemate() || g.isThreefoldRepetition() || g.isInsufficientMaterial()) return 0;
  if (depth === 0) return evaluate(g) * color;
  let best = -Infinity;
  const moves = orderMoves(g.moves({ verbose: true }));
  for (const m of moves) {
    g.move(m.san);
    const val = -minimax(g, depth - 1, -beta, -alpha, -color);
    g.undo();
    if (val > best) best = val;
    if (val > alpha) alpha = val;
    if (alpha >= beta) break;
  }
  return best;
}

function aiMove() {
  if (game.isGameOver() || aiThinking) return;
  aiThinking = true;
  statusEl.textContent = "الحاسوب يفكّر...";
  setTimeout(() => {
    const level = $("chess-level").value;
    const depth = level === "hard" ? 3 : (level === "medium" ? 2 : 1);
    const color = game.turn() === "w" ? 1 : -1;
    const moves = orderMoves(game.moves({ verbose: true }));
    if (!moves.length) { aiThinking = false; updateStatus(); return; }
    let best = [];
    let bestScore = -Infinity;
    for (const m of moves) {
      game.move(m.san);
      const score = -minimax(game, depth - 1, -Infinity, Infinity, -color);
      game.undo();
      if (level === "easy") score += (Math.random() * 60) - 30; /* عشوائية للمستوى السهل */
      if (score > bestScore) { bestScore = score; best = [m]; }
      else if (score === bestScore) best.push(m);
    }
    const chosen = best[Math.floor(Math.random() * best.length)];
    game.move(chosen.san);
    aiThinking = false;
    renderBoard();
    updateStatus();
    maybeAiTurn();
  }, 120);
}

function maybeAiTurn() {
  if (!game.isGameOver() && game.turn() !== playerColor) aiMove();
}

/* ---------- الرسم ---------- */
function renderBoard() {
  const flipped = playerColor === "b";
  const board = game.board();
  boardEl.replaceChildren();
  const rows = flipped ? board.slice().reverse().map(r => r.slice().reverse()) : board;
  rows.forEach((row, r) => {
    row.forEach((cell, c) => {
      const squareName = flipped
        ? FILES[7 - c] + (r + 1)
        : FILES[c] + (8 - r);
      const sq = document.createElement("button");
      sq.type = "button";
      sq.className = "chess-sq " + (((r + c) % 2 === 0) ? "light" : "dark");
      sq.dataset.square = squareName;
      if (selected === squareName) sq.classList.add("is-selected");
      if (legalTargets.some(t => t.to === squareName)) {
        sq.classList.add("is-target");
      }
      if (legalTargets.some(t => t.to === squareName && t.captured)) sq.classList.add("is-capture");
      if (cell) {
        const piece = document.createElement("span");
        piece.className = "chess-piece " + (cell.color === "w" ? "white" : "black");
        piece.textContent = PIECES[cell.color][cell.type];
        sq.appendChild(piece);
      }
      sq.addEventListener("click", () => onSquareClick(squareName));
      boardEl.appendChild(sq);
    });
  });
}

function onSquareClick(square) {
  if (game.isGameOver() || aiThinking) return;
  if (game.turn() !== playerColor) return;
  const move = legalTargets.find(t => t.to === square);
  if (move) {
    if (move.promotion) {
      openPromotion(move);
      return;
    }
    game.move({ from: move.from, to: move.to });
    clearSelection();
    renderBoard();
    updateStatus();
    maybeAiTurn();
    return;
  }
  const piece = game.get(square);
  if (piece && piece.color === playerColor) {
    selected = square;
    legalTargets = game.moves({ square, verbose: true });
    renderBoard();
    return;
  }
  clearSelection();
  renderBoard();
}

function clearSelection() {
  selected = null;
  legalTargets = [];
}

/* ---------- الترقية ---------- */
let pendingPromotion = null;
function openPromotion(move) {
  pendingPromotion = move;
  $("chess-promo").hidden = false;
}
$("chess-promo").addEventListener("click", (e) => {
  const btn = e.target.closest(".chess-promo-btn");
  if (!btn || !pendingPromotion) return;
  game.move({ from: pendingPromotion.from, to: pendingPromotion.to, promotion: btn.dataset.promo });
  pendingPromotion = null;
  $("chess-promo").hidden = true;
  clearSelection();
  renderBoard();
  updateStatus();
  maybeAiTurn();
});

/* ---------- الحالة ---------- */
function updateStatus() {
  if (game.isCheckmate()) {
    const winner = game.turn() === "w" ? "الأسود" : "الأبيض";
    statusEl.textContent = "كش مات! الفائز: " + winner + ".";
  } else if (game.isStalemate()) {
    statusEl.textContent = "تعادل — Stalemate (لا نقلات قانونية).";
  } else if (game.isInsufficientMaterial()) {
    statusEl.textContent = "تعادل — مواد غير كافية للكش مات.";
  } else if (game.isThreefoldRepetition()) {
    statusEl.textContent = "تعادل — تكرار الموقف ثلاث مرات.";
  } else if (game.isDraw()) {
    statusEl.textContent = "تعادل — قاعدة الخمسين نقلة أو قاعدة أخرى.";
  } else if (game.inCheck()) {
    statusEl.textContent = (game.turn() === playerColor ? "أنت في وضع كش! احمِ ملكك." : "الحاسوب في وضع كش.");
  } else {
    statusEl.textContent = game.turn() === playerColor ? "دورك — اختر قطعة ثم المربع الهدف." : "دور الحاسوب.";
  }
  const hist = game.history();
  const pairs = [];
  for (let i = 0; i < hist.length; i += 2) {
    pairs.push((i / 2 + 1) + ". " + hist[i] + (hist[i + 1] ? " " + hist[i + 1] : ""));
  }
  movesEl.textContent = pairs.slice(-12).join("  ");
}

/* ---------- التحكم ---------- */
function newGame() {
  playerColor = $("chess-side").value;
  game = new Chess();
  clearSelection();
  aiThinking = false;
  renderBoard();
  updateStatus();
  maybeAiTurn();
}

$("chess-new").addEventListener("click", newGame);
$("chess-undo").addEventListener("click", () => {
  if (aiThinking) return;
  /* تراجع عن نقلة الحاسوب ونقلة اللاعب معاً إن أمكن */
  if (game.history().length >= 2 && game.turn() === playerColor) {
    game.undo(); game.undo();
  } else if (game.history().length) {
    game.undo();
  }
  clearSelection();
  renderBoard();
  updateStatus();
});
$("chess-side").addEventListener("change", newGame);
$("chess-level").addEventListener("change", () => { maybeAiTurn(); });

/* ---------- الإقلاع ---------- */
if (boardEl) {
  renderBoard();
  updateStatus();
}
