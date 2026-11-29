// 2. Word Search II - find all dictionary words that exist in a character grid
// LeetCode: https://leetcode.com/problems/word-search-ii/

/**
 * Pattern Used: Trie + Backtracking (DFS on Grid)
 * Why this pattern: Building a trie from the word list lets a single DFS over the board check many words at once by walking matching trie nodes together, pruning dead branches early instead of re-running a full search per word.
 *
 * Interview Scenario:
 * "Hard-tier Google/Facebook onsite question: given an m x n board of letters and a list of words, return every word that can be formed from adjacent cells (no cell reused twice), expecting the trie + backtracking optimization over brute-force per-word search."
 *
 * Example:
 *   Input:  board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]
 *   Output: ["oath","eat"]
 */

// Approach 1: DFS Per Word
// Time: O(W * m * n * 3^L) | Space: O(L)
function findWordsBrute(board, words) {
  const rows = board.length;
  const cols = rows ? board[0].length : 0;

  function dfs(word, r, c, i) {
    if (i === word.length) return true;
    if (r < 0 || c < 0 || r >= rows || c >= cols || board[r][c] !== word[i]) return false;
    const ch = board[r][c];
    board[r][c] = '#';
    const found = dfs(word, r + 1, c, i + 1) || dfs(word, r - 1, c, i + 1)
      || dfs(word, r, c + 1, i + 1) || dfs(word, r, c - 1, i + 1);
    board[r][c] = ch;
    return found;
  }

  return words.filter((word) => {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (dfs(word, r, c, 0)) return true;
      }
    }
    return false;
  });
}

const wordBoard = () => [
  ['o', 'a', 'a', 'n'],
  ['e', 't', 'a', 'e'],
  ['i', 'h', 'k', 'r'],
  ['i', 'f', 'l', 'v'],
];
console.log(findWordsBrute(wordBoard(), ['oath', 'pea', 'eat', 'rain'])); // ["oath","eat"]

// Approach 2: Trie + Backtracking
// Time: O(m * n * 4 * 3^(L-1)) | Space: O(total word chars)
function findWords(board, words) {
  // build trie; store the full word at its end node
  const root = {};
  for (const word of words) {
    let node = root;
    for (const ch of word) node = node[ch] ??= {};
    node.word = word;
  }

  const rows = board.length;
  const cols = rows ? board[0].length : 0;
  const result = [];

  function dfs(r, c, parent) {
    const ch = board[r][c];
    const node = parent[ch];
    if (!node) return;
    if (node.word) {
      result.push(node.word);
      delete node.word; // avoid reporting the same word twice
    }
    board[r][c] = '#';
    if (r > 0) dfs(r - 1, c, node);
    if (c > 0) dfs(r, c - 1, node);
    if (r < rows - 1) dfs(r + 1, c, node);
    if (c < cols - 1) dfs(r, c + 1, node);
    board[r][c] = ch;
    if (Object.keys(node).length === 0) delete parent[ch]; // prune exhausted branch
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) dfs(r, c, root);
  }
  return result;
}

console.log(findWords(wordBoard(), ['oath', 'pea', 'eat', 'rain'])); // ["oath","eat"]
