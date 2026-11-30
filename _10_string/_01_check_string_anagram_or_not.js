// 1. Check string anagram or not
// LeetCode: https://leetcode.com/problems/valid-anagram/

/**
 * Pattern Used: Hashing / Frequency Map
 * Why this pattern: Anagram detection is efficiently solved by counting character frequencies in both strings and comparing the maps (or sorting), avoiding O(n^2) pairwise comparisons.
 *
 * Interview Scenario:
 * "Frequently asked at Amazon and Google as a warm-up string question to test whether the candidate reaches for frequency counting instead of nested loops or unnecessary sorting."
 *
 * Example:
 *   Input:  s1 = "listen", s2 = "silent"
 *   Output: true
 */

// Approach 1: Sort and Compare
// Time: O(n log n) | Space: O(n)
function isAnagramSorted(s1, s2) {
  if (s1.length !== s2.length) return false;
  return [...s1].sort().join('') === [...s2].sort().join('');
}

console.log(isAnagramSorted('listen', 'silent')); // true

// Approach 2: Frequency Map
// Time: O(n) | Space: O(k) distinct characters
function isAnagramFrequency(s1, s2) {
  if (s1.length !== s2.length) return false;
  const count = {};
  for (const ch of s1) count[ch] = (count[ch] || 0) + 1;
  for (const ch of s2) {
    if (!count[ch]) return false;
    count[ch]--;
  }
  return true;
}

console.log(isAnagramFrequency('listen', 'silent')); // true
console.log(isAnagramFrequency('hello', 'world')); // false
