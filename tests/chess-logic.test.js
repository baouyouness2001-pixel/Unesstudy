/* ==========================================================================
   chess-logic.test.js — اختبارات محرك الشطرنج المحلي (Node, بدون متصفح)
   يشغّل: node tests/chess-logic.test.js
   يغطي: قوانين chess.js، شرعية نقلات المحرك عبر مستويات اللعب،
         اكتشاف كش مات وبات، الترقية، ومباراة آلية كاملة بدون انهيار.
   ========================================================================== */

"use strict";

const assert = require("assert");
const { Chess } = require("../vendor/chess/chess.js");
const Engine = require("../js/chess-engine.js");

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log("  ✓ " + name);
  } catch (error) {
    failed++;
    console.error("  ✗ " + name);
    console.error("    " + (error && error.message ? error.message : error));
  }
}

console.log("== chess-logic tests ==");

/* ---------- 1) قوانين chess.js الأساسية ---------- */
test("chess.js loads and the start position has 20 legal moves", () => {
  const game = new Chess();
  assert.strictEqual(game.moves().length, 20);
});

test("fool's mate is detected as checkmate", () => {
  const game = new Chess("rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3");
  assert.strictEqual(game.in_checkmate(), true, "white to move must be checkmated");
  assert.strictEqual(game.game_over(), true);
});

test("stalemate position is detected as a draw without mate", () => {
  const game = new Chess("7k/5Q2/6K1/8/8/8/8/8 b - - 0 1");
  assert.strictEqual(game.in_stalemate(), true);
  assert.strictEqual(game.in_checkmate(), false);
  assert.strictEqual(game.game_over(), true);
});

test("promotion produces a new piece via chess.js", () => {
  const game = new Chess("8/P6k/8/8/8/8/8/K7 w - - 0 1");
  const move = game.move({ from: "a7", to: "a8", promotion: "q" });
  assert.ok(move, "promotion move must be legal");
  assert.strictEqual(move.san, "a8=Q");
});

/* ---------- 2) محرك Unesstudy ---------- */
test("engine exposes evaluate and chooseAiMove", () => {
  assert.strictEqual(typeof Engine.evaluate, "function");
  assert.strictEqual(typeof Engine.chooseAiMove, "function");
});

test("evaluation of the start position is balanced (0)", () => {
  const game = new Chess();
  assert.strictEqual(Engine.evaluate(game), 0);
});

test("evaluation favors a big material advantage (missing black queen)", () => {
  const withQueen = new Chess();
  const withoutBlackQueen = new Chess("rnb1kbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
  const delta = Engine.evaluate(withoutBlackQueen) - Engine.evaluate(withQueen);
  /* القيمة المتوقعة = قيمة الملكة + جدول موقعها في d8 (العمود 3 من الرتبة 8) */
  const expected = Engine.PIECE_VALUE.q + Engine.PST.q[3];
  assert.strictEqual(delta, expected, "missing black queen must be worth exactly value + PST");
});

for (const level of [1, 2, 3]) {
  test("AI returns a legal move at level " + level, () => {
    const game = new Chess();
    const move = Engine.chooseAiMove(game, level, level >= 3 ? 800 : 4000);
    assert.ok(move, "AI must produce a move");
    const legal = game.moves({ verbose: true }).some(m => m.from === move.from && m.to === move.to);
    assert.strictEqual(legal, true, "AI move must be legal");
    assert.strictEqual(game.move(move) !== null, true);
  });
}

test("AI finds the mating move when it is available (level 2)", () => {
  /* وضع رتبة خلفية: Re8# مات بنقلة واحدة */
  const game = new Chess("6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1");
  const move = Engine.chooseAiMove(game, 2, 4000);
  assert.ok(move, "AI must produce a move");
  game.move(move);
  assert.strictEqual(game.in_checkmate(), true, "AI must play Re8# (mate in one)");
  assert.strictEqual(move.san, "Re8#");
});

test("AI never returns a move when the game is already over", () => {
  const game = new Chess("rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3");
  const move = Engine.chooseAiMove(game, 2, 4000);
  assert.strictEqual(move, null, "no legal moves in a finished game");
});

test("AI prefers winning material: knight takes the undefended queen (level 2)", () => {
  /* ملكة الأسود في h4 بلا حماية، وفرس الأبيض في f3 يمكن أخذها */
  const game = new Chess("rnb1kbnr/pppp1ppp/8/4p3/7q/5N2/PPPPP1PP/RNBQKB1R w KQkq - 2 3");
  const move = Engine.chooseAiMove(game, 2, 4000);
  assert.ok(move);
  assert.strictEqual(move.from, "f3", "knight should take the hanging queen");
  assert.strictEqual(move.to, "h4");
  assert.strictEqual(move.captured, "q");
  game.move(move);
  assert.ok(Engine.evaluate(game) > 300, "after Nfh4 white must be clearly ahead, got " + Engine.evaluate(game));
});

/* ---------- 3) مباراة آلية كاملة ---------- */
test("automated level-2 vs level-2 game runs 60 plies without an illegal move", () => {
  const game = new Chess();
  let plies = 0;
  while (plies < 60 && !game.game_over()) {
    const move = Engine.chooseAiMove(game, 2, 4000);
    if (!move) break;
    const applied = game.move(move);
    assert.ok(applied, "every automated move must be legal (ply " + plies + ")");
    plies++;
  }
  assert.ok(plies >= 20, "the game should last at least 20 plies, got " + plies);
  assert.strictEqual(game.history().length, plies);
  /* الموقع لا ينهار: التقييم دائماً عدد نهائي */
  const score = Engine.evaluate(game);
  assert.ok(Number.isFinite(score));
});

/* ---------- الخلاصة ---------- */
console.log("");
if (failed > 0) {
  console.error("chess-logic: " + failed + " failed, " + passed + " passed");
  process.exit(1);
}
console.log("chess-logic: all " + passed + " tests passed");
