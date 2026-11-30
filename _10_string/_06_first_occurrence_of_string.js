// 6. First occurrence of string
// LeetCode: https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/

/**
 * Pattern Used: Pattern Matching (Substring Search)
 * Why this pattern: Finding where one string starts inside another is the classic 'needle in haystack' problem, solvable with built-in indexOf or manual scanning.
 *
 * Interview Scenario:
 * "This maps to LeetCode 28, a very common phone-screen question at Google/Bloomberg to test string-matching fundamentals before diving into KMP/Rabin-Karp follow-ups."
 *
 * Example:
 *   Input:  haystack = "sadbutsad", needle = "sad"
 *   Output: 0
 */

// Approach 1: Built-in indexOf
// Time: O(n * m) | Space: O(1)
function strStrBuiltIn(haystack, needle) {
  return haystack.indexOf(needle);
}

console.log(strStrBuiltIn('sadbutsad', 'sad')); // 0

// Approach 2: Brute Force
// Time: O(n * m) | Space: O(1)
function strStrBrute(haystack, needle) {
  if (needle.length === 0) return 0;
  for (let i = 0; i + needle.length <= haystack.length; i++) {
    let j = 0;
    while (j < needle.length && haystack[i + j] === needle[j]) j++;
    if (j === needle.length) return i;
  }
  return -1;
}

console.log(strStrBrute('sadbutsad', 'sad')); // 0

// Approach 3: KMP
// Time: O(n + m) | Space: O(m)
function strStrKMP(haystack, needle) {
  if (needle.length === 0) return 0;
  // lps[i] = length of the longest proper prefix of needle[0..i] that is also a suffix.
  const lps = new Array(needle.length).fill(0);
  for (let i = 1, len = 0; i < needle.length; ) {
    if (needle[i] === needle[len]) {
      lps[i++] = ++len;
    } else if (len > 0) {
      len = lps[len - 1];
    } else {
      lps[i++] = 0;
    }
  }
  for (let i = 0, j = 0; i < haystack.length; ) {
    if (haystack[i] === needle[j]) {
      i++;
      j++;
      if (j === needle.length) return i - j;
    } else if (j > 0) {
      j = lps[j - 1]; // reuse the matched prefix instead of restarting
    } else {
      i++;
    }
  }
  return -1;
}

console.log(strStrKMP('sadbutsad', 'sad')); // 0
console.log(strStrKMP('leetcode', 'leeto')); // -1
