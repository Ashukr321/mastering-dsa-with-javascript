// 5. Reverse the string without stl methods
// LeetCode: https://leetcode.com/problems/reverse-string/

/**
 * Pattern Used: Two Pointers / String Reversal In-place
 * Why this pattern: Without relying on built-in reverse helpers, swapping characters from the start and end index toward the middle reverses the string manually in O(n) time.
 *
 * Interview Scenario:
 * "A go-to interview question at Microsoft and product-based startups to check if a candidate can implement basic algorithms without relying on library functions."
 *
 * Example:
 *   Input:  str = "world"
 *   Output: "dlrow"
 */

// Approach 1: Backward Loop
// Time: O(n) | Space: O(n)
function reverseLoop(str) {
  let result = '';
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}

console.log(reverseLoop('world')); // "dlrow"

// Approach 2: Two Pointers
// Time: O(n) | Space: O(n)
// Strings are immutable in JS, so swap inside a manually built character array.
function reverseTwoPointers(str) {
  const chars = [];
  for (let i = 0; i < str.length; i++) chars[i] = str[i];
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    const tmp = chars[left];
    chars[left] = chars[right];
    chars[right] = tmp;
    left++;
    right--;
  }
  let result = '';
  for (let i = 0; i < chars.length; i++) result += chars[i];
  return result;
}

console.log(reverseTwoPointers('world')); // "dlrow"
console.log(reverseTwoPointers('')); // ""
