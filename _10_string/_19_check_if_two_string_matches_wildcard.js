// 19. Check if two string matches on string contains wildcard character
// LeetCode: https://leetcode.com/problems/wildcard-matching/ (related)

/**
 * Pattern Used: Dynamic Programming (Wildcard Matching)
 * Why this pattern: Matching strings against patterns with '?' and '*' requires tracking multiple possible alignments, which a DP table (or backtracking with pointers) handles efficiently.
 *
 * Interview Scenario:
 * "LeetCode 44, a hard-tier favorite at Google/Amazon to separate candidates who can design a 2D DP recurrence from those who only know brute-force recursion."
 *
 * Example:
 *   Input:  s = "aa", p = "*"
 *   Output: true
 */

// Approach 1: Bottom-up DP
// Time: O(n * m) | Space: O(n * m)
function isMatchDP(s, p) {
  const n = s.length;
  const m = p.length;
  // dp[i][j] = does s[0..i) match p[0..j)?
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(false));
  dp[0][0] = true;
  for (let j = 1; j <= m; j++) {
    if (p[j - 1] === '*') dp[0][j] = dp[0][j - 1]; // leading stars can match empty
  }
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      if (p[j - 1] === '*') {
        // '*' matches empty (skip it) or eats one more char of s
        dp[i][j] = dp[i][j - 1] || dp[i - 1][j];
      } else if (p[j - 1] === '?' || p[j - 1] === s[i - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      }
    }
  }
  return dp[n][m];
}

console.log(isMatchDP('aa', '*')); // true
console.log(isMatchDP('aa', 'a')); // false
console.log(isMatchDP('adceb', '*a*b')); // true

// Approach 2: Greedy Two Pointers
// Time: O(n * m) worst, O(n + m) typical | Space: O(1)
function isMatchGreedy(s, p) {
  let i = 0;
  let j = 0;
  let starIdx = -1; // last '*' seen in p
  let matchIdx = 0; // position in s where that '*' started matching
  while (i < s.length) {
    if (j < p.length && (p[j] === '?' || p[j] === s[i])) {
      i++;
      j++;
    } else if (j < p.length && p[j] === '*') {
      starIdx = j++;
      matchIdx = i;
    } else if (starIdx !== -1) {
      // Backtrack: let the last '*' absorb one more character.
      j = starIdx + 1;
      i = ++matchIdx;
    } else {
      return false;
    }
  }
  while (j < p.length && p[j] === '*') j++;
  return j === p.length;
}

console.log(isMatchGreedy('aa', '*')); // true
console.log(isMatchGreedy('cb', '?a')); // false
console.log(isMatchGreedy('adceb', '*a*b')); // true
