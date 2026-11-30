// 5. Longest Common Subsequence
// LeetCode: https://leetcode.com/problems/longest-common-subsequence/

/**
 * Pattern Used: Longest Common Subsequence Pattern
 * Why this pattern: The LCS of two strings depends only on whether their last
 * characters match, reducing to smaller LCS sub-problems on shorter prefixes,
 * which fits a classic 2D DP grid over the two string lengths.
 *
 * Interview Scenario:
 * "Frequently asked string DP question, and the base pattern behind diffing
 * tools: given two strings, find the length of their longest subsequence that
 * appears in both, without requiring the characters to be contiguous."
 *
 * Example:
 *   Input:  text1 = "abcde", text2 = "ace"
 *   Output: 3 ("ace")
 */

// Approach 1: Memoized Recursion
// Time: O(m * n) | Space: O(m * n)
function lcsMemo(text1, text2) {
  const memo = new Map();
  function solve(i, j) {
    if (i === text1.length || j === text2.length) return 0;
    const key = i * (text2.length + 1) + j;
    if (memo.has(key)) return memo.get(key);
    const result = text1[i] === text2[j]
      ? 1 + solve(i + 1, j + 1)
      : Math.max(solve(i + 1, j), solve(i, j + 1));
    memo.set(key, result);
    return result;
  }
  return solve(0, 0);
}

console.log(lcsMemo('abcde', 'ace')); // 3

// Approach 2: Bottom-up 2D DP
// Time: O(m * n) | Space: O(m * n)
function longestCommonSubsequence(text1, text2) {
  const m = text1.length;
  const n = text2.length;
  // dp[i][j] = LCS of text1[0..i) and text2[0..j)
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = text1[i - 1] === text2[j - 1]
        ? dp[i - 1][j - 1] + 1
        : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[m][n];
}

console.log(longestCommonSubsequence('abcde', 'ace')); // 3

// Approach 3: Space-Optimized DP
// Time: O(m * n) | Space: O(n)
function lcsOneRow(text1, text2) {
  const n = text2.length;
  let prev = new Array(n + 1).fill(0);
  for (let i = 1; i <= text1.length; i++) {
    const curr = new Array(n + 1).fill(0);
    for (let j = 1; j <= n; j++) {
      curr[j] = text1[i - 1] === text2[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], curr[j - 1]);
    }
    prev = curr;
  }
  return prev[n];
}

console.log(lcsOneRow('abcde', 'ace')); // 3
