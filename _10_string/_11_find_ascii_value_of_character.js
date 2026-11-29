// 11. Find Ascii value of character

/**
 * Pattern Used: ASCII/Character Manipulation
 * Why this pattern: charCodeAt (or an equivalent) directly exposes the underlying ASCII/Unicode code point of a character, the basis for many character-arithmetic tricks.
 *
 * Interview Scenario:
 * "Tests whether a candidate knows how to move between characters and their numeric codes, a prerequisite for tricks like case conversion or Caesar ciphers."
 *
 * Example:
 *   Input:  char = 'A'
 *   Output: 65
 */

// Approach 1: charCodeAt
// Time: O(1) | Space: O(1)
function asciiValue(char) {
  return char.charCodeAt(0);
}

console.log(asciiValue('A')); // 65
console.log(String.fromCharCode(65)); // "A" (the reverse direction)

// Approach 2: codePointAt
// Time: O(1) | Space: O(1)
// Same as charCodeAt for ASCII, but returns the full code point for characters outside the BMP.
function codePointValue(char) {
  return char.codePointAt(0);
}

console.log(codePointValue('A')); // 65
