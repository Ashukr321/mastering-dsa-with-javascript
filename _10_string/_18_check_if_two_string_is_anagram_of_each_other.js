// 18. Check if two string is anagram of each other
// LeetCode: https://leetcode.com/problems/valid-anagram/

/**
 * Pattern Used: Hashing / Frequency Map (Sort-based Alternative)
 * Why this pattern: Comparing sorted versions of both strings (or frequency maps) confirms they contain identical character multisets, the definition of an anagram.
 *
 * Interview Scenario:
 * "LeetCode 242, one of the most repeated easy questions across Meta, Amazon, and Bloomberg to gauge comfort with sorting vs hashing trade-offs."
 *
 * Example:
 *   Input:  s = "anagram", t = "nagaram"
 *   Output: true
 */

// Approach 1: Sort and Compare
// Time: O(n log n) | Space: O(n)
function areAnagramsSorted(s, t) {
  if (s.length !== t.length) return false;
  return [...s].sort().join('') === [...t].sort().join('');
}

console.log(areAnagramsSorted('anagram', 'nagaram')); // true

// Approach 2: Count Array
// Time: O(n) | Space: O(1)
// Assumes lowercase a-z: one 26-slot array, +1 for s and -1 for t, must end all zero.
function areAnagramsCount(s, t) {
  if (s.length !== t.length) return false;
  const count = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - 97]++;
    count[t.charCodeAt(i) - 97]--;
  }
  return count.every((c) => c === 0);
}

console.log(areAnagramsCount('anagram', 'nagaram')); // true
console.log(areAnagramsCount('rat', 'car')); // false
