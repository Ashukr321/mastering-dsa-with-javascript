// 8. Determine if a given word can be formed by sequentially adjacent cells in a grid of letters

/**
 * Pattern Used: DFS/Backtracking on Grid
 * Why this pattern: Each candidate starting cell triggers a DFS that tries
 * to match the next character in one of 4 directions, backtracking (un-
 * marking visited cells) whenever a path fails to continue matching the word.
 *
 * Interview Scenario:
 * "Common Microsoft/Amazon question: 'Given a Boggle-style letter grid,
 * check whether a target word can be traced out using adjacent (non-
 * diagonal, non-reused) cells.'"
 *
 * Example:
 *   Input:  board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"
 *   Output: true
 */

// Approach 1: DFS Backtracking
// Time: O(m * n * 3^L) | Space: O(L)
function exist(board, word) {
  if (word.length === 0) return true;
  const m = board.length;
  const n = m ? board[0].length : 0;
  const dfs = (r, c, k) => {
    if (k === word.length) return true;
    if (r < 0 || c < 0 || r >= m || c >= n || board[r][c] !== word[k]) return false;
    const saved = board[r][c];
    board[r][c] = '#'; // mark visited so the path cannot reuse this cell
    const found = dfs(r + 1, c, k + 1) || dfs(r - 1, c, k + 1) || dfs(r, c + 1, k + 1) || dfs(r, c - 1, k + 1);
    board[r][c] = saved; // backtrack
    return found;
  };
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  return false;
}

const wordBoard = [['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']];
console.log(exist(wordBoard, 'ABCCED')); // true
console.log(exist(wordBoard, 'ABCB')); // false
