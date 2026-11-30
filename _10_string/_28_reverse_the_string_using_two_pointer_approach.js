// 28. Reverse the string using two pointer approach
// LeetCode: https://leetcode.com/problems/reverse-string/

/**
 * Pattern Used: Two Pointers / String Reversal In-place
 * Why this pattern: Two indices starting at opposite ends and swapping characters while moving toward the center reverse the string in O(n) time, O(1) extra space.
 *
 * Interview Scenario:
 * "The canonical solution to LeetCode 344 expected at almost every company once a candidate is asked to reverse in-place without extra arrays."
 *
 * Example:
 *   Input:  chars = ['h','e','l','l','o']
 *   Output: ['o','l','l','e','h']
 */

// Approach 1: Two Pointers
// Time: O(n) | Space: O(1)
function reverseCharsInPlace(chars) {
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    [chars[left], chars[right]] = [chars[right], chars[left]];
    left++;
    right--;
  }
  return chars;
}

console.log(reverseCharsInPlace(['h', 'e', 'l', 'l', 'o'])); // ['o','l','l','e','h']
console.log(reverseCharsInPlace([])); // []
