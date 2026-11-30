// 7. Determine If A Given Word Can Be Constructed From Adjacent Letters In A 2D Grid

/**
 * Pattern Used: Backtracking - Choose/Explore/Unchoose On A Grid (DFS With Visited Marking)
 * Why this pattern: Searches from every cell matching the word's first
 * letter, recursing into unvisited neighbors while the path keeps matching,
 * and unmarks the cell on backtrack so it can be reused by a different search
 * path.
 *
 * Interview Scenario:
 * "Popular grid DFS/backtracking interview question: given an m x n board of
 * characters and a word, determine if the word can be formed by a sequence of
 * adjacent (horizontally or vertically) cells without reusing the same cell
 * twice."
 *
 * Example:
 *   Input:  board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"
 *   Output: true
 */

// Approach 1: DFS Backtracking
// Time: O(m * n * 3^L) | Space: O(L)
function existInGrid(board, word) {
  if (!word) return true;
  const rows = board.length;
  const cols = rows ? board[0].length : 0;

  function dfs(r, c, i) {
    if (i === word.length) return true;
    if (r < 0 || c < 0 || r >= rows || c >= cols || board[r][c] !== word[i]) return false;
    const ch = board[r][c];
    board[r][c] = '#'; // mark visited in place
    const found = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) || dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1);
    board[r][c] = ch; // unmark on backtrack
    return found;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  return false;
}

console.log(existInGrid([['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'ABCCED')); // true
