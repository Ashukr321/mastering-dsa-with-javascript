// 7. Reverse the string using recursion
// LeetCode: https://leetcode.com/problems/reverse-string/
/**
 * Pattern Used: Divide and Conquer (String Reduction Recursion)
 * Why this pattern: The string is reversed by processing one character at a time (removing it from the front and appending it at the end of the recursive result), reducing the problem size by one on each call.
 *
 * Interview Scenario:
 * "A common warm-up at Microsoft and Adobe interviews to test string manipulation without built-in reverse methods: 'Reverse a string using recursion, no loops or library functions.'"
 *
 * Example:
 *   Input:  str = "hello"
 *   Output: "olleh"
 */

// Approach 1: Substring Recursion
// Time: O(n^2) | Space: O(n^2)
// reverse("hello") = reverse("ello") + "h"; slicing copies the string each call.
function reverseString(str) {
  if (str.length <= 1) return str;
  return reverseString(str.slice(1)) + str[0];
}

console.log(reverseString('hello')); // "olleh"

// Approach 2: Two Pointers
// Time: O(n) | Space: O(n)
// LeetCode 344 style: swap ends of a char array in place and recurse inward.
function reverseCharsInPlace(chars, left = 0, right = chars.length - 1) {
  if (left >= right) return chars;
  [chars[left], chars[right]] = [chars[right], chars[left]];
  return reverseCharsInPlace(chars, left + 1, right - 1);
}

console.log(reverseCharsInPlace([...'hello']).join('')); // "olleh"
