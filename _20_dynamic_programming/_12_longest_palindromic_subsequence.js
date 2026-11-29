// 12. Longest Palindromic Subsequence
// LeetCode: https://leetcode.com/problems/longest-palindromic-subsequence/

/**
 * Pattern Used: Longest Common Subsequence Pattern
 * Why this pattern: The longest palindromic subsequence of a string equals
 * the longest common subsequence between that string and its reverse, so it
 * reuses the same 2D LCS grid DP with a different pair of input strings.
 *
 * Interview Scenario:
 * "Asked as a twist on LCS to test pattern-recognition skills: given a
 * string, find the length of the longest subsequence that reads the same
 * forwards and backwards."
 *
 * Example:
 *   Input:  s = "bbbab"
 *   Output: 4 ("bbbb")
 */

// Approach 1: LCS With Reverse
// Time: O(n^2) | Space: O(n^2)
function lpsViaLCS(s) {
  const t = [...s].reverse().join('');
  const n = s.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = s[i - 1] === t[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[n][n];
}

console.log(lpsViaLCS('bbbab')); // 4

// Approach 2: Interval DP
// Time: O(n^2) | Space: O(n)
function longestPalindromeSubseq(s) {
  const n = s.length;
  // dp[j] holds LPS of s[i..j] for the current i; prev holds row i + 1
  let prev = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const curr = new Array(n).fill(0);
    curr[i] = 1;
    for (let j = i + 1; j < n; j++) {
      curr[j] = s[i] === s[j] ? prev[j - 1] + 2 : Math.max(prev[j], curr[j - 1]);
    }
    prev = curr;
  }
  return n ? prev[n - 1] : 0;
}

console.log(longestPalindromeSubseq('bbbab')); // 4
