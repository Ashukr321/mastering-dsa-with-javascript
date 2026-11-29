// 15. Capitalized first and last characters in string

/**
 * Pattern Used: ASCII/Character Manipulation
 * Why this pattern: Converting specific index positions with toUpperCase (or ASCII arithmetic) demonstrates targeted, index-based character transformation.
 *
 * Interview Scenario:
 * "A simple warm-up question used at many service companies to check string indexing and case-conversion API familiarity."
 *
 * Example:
 *   Input:  str = "hello"
 *   Output: "HellO"
 */

// Approach 1: Slice and Concat
// Time: O(n) | Space: O(n)
function capitalizeEnds(str) {
  if (str.length <= 1) return str.toUpperCase();
  return str[0].toUpperCase() + str.slice(1, -1) + str[str.length - 1].toUpperCase();
}

console.log(capitalizeEnds('hello')); // "HellO"
console.log(capitalizeEnds('a')); // "A"

// Approach 2: ASCII Arithmetic
// Time: O(n) | Space: O(n)
function capitalizeEndsAscii(str) {
  const upper = (ch) => (ch >= 'a' && ch <= 'z' ? String.fromCharCode(ch.charCodeAt(0) - 32) : ch);
  const chars = [...str];
  if (chars.length === 0) return str;
  chars[0] = upper(chars[0]);
  chars[chars.length - 1] = upper(chars[chars.length - 1]);
  return chars.join('');
}

console.log(capitalizeEndsAscii('hello')); // "HellO"
