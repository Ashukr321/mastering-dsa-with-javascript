// 27. Write a program to find substring within a string, if found display position
// LeetCode: https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/

/**
 * Pattern Used: Brute Force Pattern Matching
 * Why this pattern: Sliding a window of the needle's length across the haystack and comparing characters at each offset is the brute-force approach to substring search.
 *
 * Interview Scenario:
 * "A precursor to KMP/Rabin-Karp, asked at Bloomberg/Amazon to confirm the candidate can implement O(n*m) matching correctly before optimizing."
 *
 * Example:
 *   Input:  str = "hello world", sub = "world"
 *   Output: 6
 */

// Approach 1: Brute Force
// Time: O(n * m) | Space: O(1)
function findSubstring(str, sub) {
  if (sub.length === 0) return 0;
  for (let i = 0; i + sub.length <= str.length; i++) {
    let j = 0;
    while (j < sub.length && str[i + j] === sub[j]) j++;
    if (j === sub.length) return i;
  }
  return -1;
}

console.log(findSubstring('hello world', 'world')); // 6
console.log(findSubstring('hello world', 'xyz')); // -1

// Approach 2: Built-in indexOf
// Time: O(n * m) | Space: O(1)
function findSubstringBuiltIn(str, sub) {
  return str.indexOf(sub);
}

console.log(findSubstringBuiltIn('hello world', 'world')); // 6
