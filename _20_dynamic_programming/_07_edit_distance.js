// 7. Edit Distance (Minimum Operations to Convert One String to Another)
// LeetCode: https://leetcode.com/problems/edit-distance/

/**
 * Pattern Used: 2D Dynamic Programming (Grid DP)
 * Why this pattern: The minimum edits to transform a prefix of one string into
 * a prefix of another only depends on three smaller sub-problems (insert,
 * delete, replace one character), which map cleanly onto a 2D grid indexed by
 * both string lengths.
 *
 * Interview Scenario:
 * "Classic hard-ish DP question asked by companies building spell-checkers or
 * diff tools: given two strings, find the minimum number of insert, delete,
 * and replace operations needed to convert one into the other."
 *
 * Example:
 *   Input:  word1 = "horse", word2 = "ros"
 *   Output: 3 (horse -> rorse -> rose -> ros)
 */

// Approach 1: Memoized Recursion
// Time: O(m * n) | Space: O(m * n)
function minDistanceMemo(word1, word2) {
  const memo = new Map();
  function solve(i, j) {
    if (i === word1.length) return word2.length - j; // insert the rest
    if (j === word2.length) return word1.length - i; // delete the rest
    const key = i * (word2.length + 1) + j;
    if (memo.has(key)) return memo.get(key);
    const result = word1[i] === word2[j]
      ? solve(i + 1, j + 1)
      : 1 + Math.min(solve(i, j + 1), solve(i + 1, j), solve(i + 1, j + 1));
    memo.set(key, result);
    return result;
  }
  return solve(0, 0);
}

console.log(minDistanceMemo('horse', 'ros')); // 3

// Approach 2: Bottom-up 2D DP
// Time: O(m * n) | Space: O(m * n)
function minDistance(word1, word2) {
  const m = word1.length;
  const n = word2.length;
  // dp[i][j] = edits to turn word1[0..i) into word2[0..j)
  const dp = Array.from({ length: m + 1 }, (_, i) => {
    const row = new Array(n + 1).fill(0);
    row[0] = i;
    return row;
  });
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        // insert, delete, replace
        dp[i][j] = 1 + Math.min(dp[i][j - 1], dp[i - 1][j], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}

console.log(minDistance('horse', 'ros')); // 3
