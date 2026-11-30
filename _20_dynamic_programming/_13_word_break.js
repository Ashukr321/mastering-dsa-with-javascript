// 13. Word Break Problem
// LeetCode: https://leetcode.com/problems/word-break/

/**
 * Pattern Used: 1D Dynamic Programming (Memoization/Tabulation)
 * Why this pattern: A string's prefix of length i can be segmented into
 * dictionary words only if some earlier prefix was segmentable and the
 * remaining substring is itself a dictionary word, so the answer builds
 * incrementally over string positions.
 *
 * Interview Scenario:
 * "Common string-DP interview question for text processing/autocomplete
 * systems: given a string and a dictionary of words, determine whether the
 * string can be segmented into a space-separated sequence of one or more
 * dictionary words."
 *
 * Example:
 *   Input:  s = "leetcode", wordDict = ["leet", "code"]
 *   Output: true ("leet" + "code")
 */

// Approach 1: Memoized Recursion
// Time: O(n^3) | Space: O(n)
function wordBreakMemo(s, wordDict) {
  const words = new Set(wordDict);
  const memo = new Map();
  function canBreak(start) {
    if (start === s.length) return true;
    if (memo.has(start)) return memo.get(start);
    let result = false;
    for (let end = start + 1; end <= s.length && !result; end++) {
      result = words.has(s.slice(start, end)) && canBreak(end);
    }
    memo.set(start, result);
    return result;
  }
  return canBreak(0);
}

console.log(wordBreakMemo('leetcode', ['leet', 'code'])); // true

// Approach 2: Bottom-up DP
// Time: O(n^2 * L) | Space: O(n)
function wordBreak(s, wordDict) {
  const words = new Set(wordDict);
  const maxLen = Math.max(0, ...wordDict.map((w) => w.length));
  // dp[i] = s[0..i) can be segmented
  const dp = new Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i++) {
    for (let j = Math.max(0, i - maxLen); j < i; j++) {
      if (dp[j] && words.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[s.length];
}

console.log(wordBreak('leetcode', ['leet', 'code'])); // true
console.log(wordBreak('catsandog', ['cats', 'dog', 'sand', 'and', 'cat'])); // false
