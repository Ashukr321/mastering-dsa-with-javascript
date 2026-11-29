// 26. Change case of each characters in the string

/**
 * Pattern Used: ASCII/Character Manipulation
 * Why this pattern: Toggling each character's case via ASCII arithmetic (or built-in upper/lower case checks) demonstrates character-level ASCII manipulation.
 *
 * Interview Scenario:
 * "Asked at Accenture/Capgemini to test whether a candidate knows the ASCII offset (32) between upper and lower case letters."
 *
 * Example:
 *   Input:  str = "Hello World"
 *   Output: "hELLO wORLD"
 */

// Approach 1: Built-in Case Methods
// Time: O(n) | Space: O(n)
function swapCaseBuiltIn(str) {
  return [...str]
    .map((ch) => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase()))
    .join('');
}

console.log(swapCaseBuiltIn('Hello World')); // "hELLO wORLD"

// Approach 2: ASCII Arithmetic
// Time: O(n) | Space: O(n)
// 'a' - 'A' = 32, so flipping case is +/- 32 on the char code.
function swapCaseAscii(str) {
  let result = '';
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (code >= 65 && code <= 90) result += String.fromCharCode(code + 32);
    else if (code >= 97 && code <= 122) result += String.fromCharCode(code - 32);
    else result += str[i];
  }
  return result;
}

console.log(swapCaseAscii('Hello World')); // "hELLO wORLD"
