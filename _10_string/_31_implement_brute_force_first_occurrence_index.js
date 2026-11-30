// 31. Implement brute force first occurrence index of string matching algo
// LeetCode: https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/

/**
 * Pattern Used: Brute Force Pattern Matching
 * Why this pattern: Explicitly implementing the naive O(n*m) substring search (checking every start index) builds intuition before learning KMP/Z-algorithm optimizations.
 *
 * Interview Scenario:
 * "Asked at Bloomberg/Amazon as an implementation-detail follow-up to 'find the first occurrence', testing whether the candidate can code brute-force matching cleanly and handle edge cases."
 *
 * Example:
 *   Input:  haystack = "mississippi", needle = "issip"
 *   Output: 4
 */

// Approach 1: Brute Force
// Time: O(n * m) | Space: O(1)
function firstOccurrenceBrute(haystack, needle) {
  if (needle.length === 0) return 0;
  // Only start positions that leave room for the whole needle.
  for (let i = 0; i <= haystack.length - needle.length; i++) {
    let j = 0;
    while (j < needle.length && haystack[i + j] === needle[j]) j++;
    if (j === needle.length) return i;
  }
  return -1;
}

console.log(firstOccurrenceBrute('mississippi', 'issip')); // 4
console.log(firstOccurrenceBrute('abc', 'abcd')); // -1
console.log(firstOccurrenceBrute('abc', '')); // 0
