/* ==========================================================
   chess-rules test suite — runs against the exact vendored
   chess.js 0.13.4 copy (vendor/chess/chess.mjs) that powers
   the Unesstudy chess game (js/chess-game.js).
   Covers: SAN generation, castling legality, en passant,
   promotion, checkmate, stalemate, threefold repetition,
   the fifty-move rule and the board() rendering matrix.
   Exit code 0 only if ALL tests pass.
   ========================================================== */
"use strict";
const path = require("path");
const { pathToFileURL } = require("url");

let pass = 0, fail = 0;
const rows = [];

function T(id, desc, check) {
  try {
    check();
    pass++;
    rows.push([id, desc, "PASS"]);
  } catch (err) {
    fail++;
    rows.push([id, desc, "FAIL — " + (err && err.message ? err.message : err)]);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || "assertion failed");
}

(async () => {
  const chessUrl = pathToFileURL(path.join(__dirname, "..", "vendor", "chess", "chess.mjs")).href;
  const { Chess } = await import(chessUrl);

  /* 1) Basic SAN generation, history and undo. */
  T("CR-01", "e2-e4 produces SAN 'e4', undo restores start", () => {
    const g = new Chess();
    const mv = g.move("e4");
    assert(mv.san === "e4", "got " + mv.san);
    assert(g.history().length === 1 && g.history()[0] === "e4");
    g.undo();
    assert(g.history().length === 0, "undo failed");
  });

  /* 2) Castling rights: white may castle both sides on a clean back rank. */
  T("CR-02", "O-O and O-O-O are offered with full rights", () => {
    const g = new Chess("r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1");
    const moves = g.moves().map(m => String(m));
    assert(moves.includes("O-O"), "O-O missing");
    assert(moves.includes("O-O-O"), "O-O-O missing");
  });

  /* 3) Castling through an attacked square is refused. */
  T("CR-03", "castling through attacked f1 is illegal", () => {
    /* Black rook on f8 guards f1 — white may not castle kingside. */
    const g = new Chess("5r2/8/8/8/8/8/8/4K2R w K - 0 1");
    const moves = g.moves().map(m => String(m));
    assert(!moves.includes("O-O"), "O-O offered while f1 is attacked");
    assert(moves.includes("Rf1"), "plain rook move Rf1 should stay legal");
  });

  /* 4) En passant capture works and undoes correctly. */
  T("CR-04", "en passant exd6 removes the d5 pawn", () => {
    const g = new Chess();
    for (const s of ["e4", "a6", "e5", "d5"]) g.move(s);
    const moves = g.moves().map(m => String(m));
    assert(moves.includes("exd6"), "exd6 missing from: " + moves.join(","));
    g.move("exd6");
    assert(!g.get("d5"), "captured pawn still on d5");
    g.undo();
    assert(g.get("d5") && g.get("d5").type === "p", "undo did not restore the d5 pawn");
  });

  /* 5) Promotion to queen with SAN suffix and check mark. */
  T("CR-05", "promotion a8=Q+ works", () => {
    const g = new Chess("7k/P7/8/8/8/8/8/K7 w - - 0 1");
    const mv = g.move("a8=Q");
    assert(mv.san === "a8=Q+", "got " + mv.san);
    assert(g.get("a8").type === "q", "no queen on a8");
    assert(g.in_check(), "black king h8 should be in check after Qa8");
  });

  /* 6) Back-rank checkmate is detected (the game's win branch). */
  T("CR-06", "Ra8# is checkmate", () => {
    const g = new Chess("6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1");
    g.move("Ra8");
    assert(g.in_checkmate(), "in_checkmate() false after Ra8");
  });

  /* 7) Stalemate is detected (the game's draw branch). */
  T("CR-07", "classic Q+K stalemate detected", () => {
    const g = new Chess("7k/5Q2/6K1/8/8/8/8/8 b - - 0 1");
    assert(g.in_stalemate(), "in_stalemate() false");
    assert(g.moves().length === 0, "moves available in stalemate");
  });

  /* 8) Threefold repetition draw flag. */
  T("CR-08", "threefold repetition detected", () => {
    const g = new Chess();
    for (let i = 0; i < 4; i++) {
      g.move("Nf3"); g.move("Nf6"); g.move("Ng1"); g.move("Ng8");
    }
    assert(g.in_threefold_repetition(), "in_threefold_repetition() false");
  });

  /* 9) Fifty-move rule: draw at clock >= 100, not below. */
  T("CR-09", "fifty-move rule flips in_draw at clock 100", () => {
    const fresh = new Chess("7k/8/8/8/8/8/R7/1K4R1 w - - 99 80");
    assert(!fresh.in_draw(), "in_draw() true at clock 99");
    const g = new Chess("7k/8/8/8/8/8/R7/1K4R1 w - - 100 80");
    assert(g.in_draw(), "in_draw() false at clock 100");
  });

  /* 10) The board() matrix used by rendering is 8x8 with correct pieces. */
  T("CR-10", "board() matrix is 8x8, e1 white king, e8 black king", () => {
    const g = new Chess();
    const b = g.board();
    assert(b.length === 8, "rows " + b.length);
    assert(b.every(r => r.length === 8), "not all rows have 8 files");
    assert(b[7][4] && b[7][4].type === "k" && b[7][4].color === "w", "e1 is not the white king");
    assert(b[0][4] && b[0][4].type === "k" && b[0][4].color === "b", "e8 is not the black king");
    assert(b[4][4] === null, "e4 should be empty at start");
  });

  /* ================= report ================= */
  console.log("ID | CASE | STATUS");
  rows.forEach(r => console.log(r.join(" | ")));
  console.log("------------------------------------------------------------");
  console.log("TOTAL: " + rows.length + "   PASS: " + pass + "   FAIL: " + fail);
  if (fail > 0) { console.log("FAILURES DETECTED"); process.exit(1); }
  console.log("ALL TESTS PASSED");
})().catch(err => {
  console.error("SUITE ERROR:", err && err.message ? err.message : err);
  process.exit(1);
});
