// 24. Write a program to sort the character in the string

/**
 * Pattern Used: Sorting
 * Why this pattern: Converting the string to an array of characters and applying a comparison-based sort orders them in O(n log n), useful as a building block for anagram checks.
 *
 * Interview Scenario:
 * "Often used at Wipro/Cognizant as a lead-in to anagram detection ('sort and compare'), testing basic sort API usage on strings."
 *
 * Example:
 *   Input:  str = "edcba"
 *   Output: "abcde"
 */

// Approach 1: Built-in Sort
// Time: O(n log n) | Space: O(n)
function sortStringBuiltIn(str) {
  return [...str].sort().join('');
}

console.log(sortStringBuiltIn('edcba')); // "abcde"

// Approach 2: Counting Sort
// Time: O(n + k) | Space: O(k)
// Works for any ASCII input (k = 128 buckets).
function sortStringCounting(str) {
  const count = new Array(128).fill(0);
  for (let i = 0; i < str.length; i++) count[str.charCodeAt(i)]++;
  let result = '';
  for (let code = 0; code < 128; code++) {
    result += String.fromCharCode(code).repeat(count[code]);
  }
  return result;
}

console.log(sortStringCounting('edcba')); // "abcde"
