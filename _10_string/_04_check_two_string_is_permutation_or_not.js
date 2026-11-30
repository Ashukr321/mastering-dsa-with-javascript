// 4. Check two string is permutation or not
// LeetCode: https://leetcode.com/problems/permutation-in-string/ (related)

/**
 * Pattern Used: Hashing / Frequency Map
 * Why this pattern: Two strings are permutations of each other only if they contain exactly the same characters with the same counts, which a frequency map (or sorted comparison) verifies in O(n).
 *
 * Interview Scenario:
 * "Asked at Amazon as a follow-up to anagram questions to test whether candidates recognize that 'permutation of a string' and 'anagram' are the same underlying check."
 *
 * Example:
 *   Input:  s1 = "abc", s2 = "bca"
 *   Output: true
 */

// Approach 1: Sort and Compare
// Time: O(n log n) | Space: O(n)
function isPermutationSorted(s1, s2) {
  if (s1.length !== s2.length) return false;
  return [...s1].sort().join('') === [...s2].sort().join('');
}

console.log(isPermutationSorted('abc', 'bca')); // true

// Approach 2: Frequency Map
// Time: O(n) | Space: O(k) distinct characters
function isPermutationMap(s1, s2) {
  if (s1.length !== s2.length) return false;
  const count = new Map();
  for (const ch of s1) count.set(ch, (count.get(ch) || 0) + 1);
  for (const ch of s2) {
    const c = count.get(ch);
    if (!c) return false;
    count.set(ch, c - 1);
  }
  return true;
}

console.log(isPermutationMap('abc', 'bca')); // true
console.log(isPermutationMap('abc', 'abd')); // false
