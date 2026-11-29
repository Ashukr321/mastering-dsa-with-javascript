// 3. Reverse the string using reverse methods
// LeetCode: https://leetcode.com/problems/reverse-string/

/**
 * Pattern Used: String Reversal (Built-in Methods)
 * Why this pattern: Leveraging split/reverse/join (or Array.from().reverse()) is the idiomatic JavaScript way to reverse a string when built-in utilities are allowed.
 *
 * Interview Scenario:
 * "A common opening question at almost every company to confirm basic JS string/array API fluency before moving to harder variants like in-place reversal."
 *
 * Example:
 *   Input:  str = "hello"
 *   Output: "olleh"
 */

// Approach 1: Split Reverse Join
// Time: O(n) | Space: O(n)
function reverseSplit(str) {
  return str.split('').reverse().join('');
}

console.log(reverseSplit('hello')); // "olleh"

// Approach 2: Spread Reverse Join
// Time: O(n) | Space: O(n)
// Spreading iterates by code point, so emoji and other surrogate pairs stay intact.
function reverseSpread(str) {
  return [...str].reverse().join('');
}

console.log(reverseSpread('hello')); // "olleh"
