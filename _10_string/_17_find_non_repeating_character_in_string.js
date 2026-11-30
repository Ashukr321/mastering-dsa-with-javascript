// 17. Find non repeating character in string
// LeetCode: https://leetcode.com/problems/first-unique-character-in-a-string/ (related)

/**
 * Pattern Used: Hashing / Frequency Map
 * Why this pattern: Counting frequencies first, then scanning again to find the first character with count 1, solves this in O(n) time with O(1) extra space for a fixed alphabet.
 *
 * Interview Scenario:
 * "This maps to LeetCode 387, a favorite at Bloomberg/Google to test two-pass hashing versus naive O(n^2) approaches."
 *
 * Example:
 *   Input:  str = "leetcode"
 *   Output: 'l'
 */

// Approach 1: Nested Loops
// Time: O(n^2) | Space: O(1)
function firstUniqueCharBrute(str) {
  for (let i = 0; i < str.length; i++) {
    if (str.indexOf(str[i]) === str.lastIndexOf(str[i])) return str[i];
  }
  return null;
}

console.log(firstUniqueCharBrute('leetcode')); // 'l'

// Approach 2: Frequency Map
// Time: O(n) | Space: O(k) distinct characters
function firstUniqueChar(str) {
  const freq = new Map();
  for (const ch of str) freq.set(ch, (freq.get(ch) || 0) + 1);
  for (const ch of str) {
    if (freq.get(ch) === 1) return ch;
  }
  return null;
}

console.log(firstUniqueChar('leetcode')); // 'l'
console.log(firstUniqueChar('aabb')); // null
