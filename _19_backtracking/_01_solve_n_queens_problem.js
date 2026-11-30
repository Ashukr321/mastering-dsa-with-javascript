// 1. Place N Queens On An N x N Chessboard So That No Two Queens Attack Each Other

/**
 * Pattern Used: Backtracking - Choose/Explore/Unchoose
 * Why this pattern: Places queens row by row and immediately backtracks
 * whenever a placement violates a column/diagonal constraint, pruning invalid
 * branches early instead of generating every possible board.
 *
 * Interview Scenario:
 * "Classic combinatorial constraint problem asked to test backtracking with
 * pruning: place N queens on an N x N board so that no two queens attack each
 * other, and return all distinct board arrangements."
 *
 * Example:
 *   Input:  n = 4
 *   Output: [
 *     [".Q..", "...Q", "Q...", "..Q."],
 *     ["..Q.", "Q...", "...Q", ".Q.."]
 *   ]
 */

// Approach 1: Backtracking With Sets
// Time: O(n!) | Space: O(n)
function solveNQueens(n) {
  const result = [];
  const queens = []; // queens[row] = column
  const cols = new Set();
  const diag = new Set(); // row - col
  const antiDiag = new Set(); // row + col

  function place(row) {
    if (row === n) {
      result.push(queens.map((c) => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)));
      return;
    }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag.has(row - col) || antiDiag.has(row + col)) continue;
      queens.push(col);
      cols.add(col);
      diag.add(row - col);
      antiDiag.add(row + col);
      place(row + 1);
      queens.pop();
      cols.delete(col);
      diag.delete(row - col);
      antiDiag.delete(row + col);
    }
  }

  place(0);
  return result;
}

console.log(solveNQueens(4)); // [[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]

// Approach 2: Backtracking With Bitmasks
// Time: O(n!) | Space: O(n)
function solveNQueensBits(n) {
  const result = [];
  const queens = [];
  const full = (1 << n) - 1;

  // cols/left/right are bitmasks of columns attacked in the current row
  function place(cols, left, right) {
    if (queens.length === n) {
      result.push(queens.map((c) => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)));
      return;
    }
    let free = full & ~(cols | left | right);
    while (free) {
      const bit = free & -free; // lowest free column
      free ^= bit;
      queens.push(31 - Math.clz32(bit));
      place(cols | bit, ((left | bit) << 1) & full, (right | bit) >> 1);
      queens.pop();
    }
  }

  place(0, 0, 0);
  return result;
}

console.log(solveNQueensBits(4)); // same 2 boards, possibly in a different order
