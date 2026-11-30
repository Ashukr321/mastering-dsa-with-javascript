// 2. Check string is palindrome or not
// LeetCode: https://leetcode.com/problems/valid-palindrome/

/**
 * Pattern Used: Two Pointers
 * Why this pattern: Comparing characters from both ends moving inward avoids creating a reversed copy of the string and runs in O(n) time with O(1) extra space.
 *
 * Interview Scenario:
 * "A classic Meta/Microsoft screening question used to see if a candidate can solve string comparison problems in-place without extra memory."
 *
 * Example:
 *   Input:  str = "racecar"
 *   Output: true
 */

// Approach 1: Reverse and Compare
// Time: O(n) | Space: O(n)
function isPalindromeReverse(str) {
  return str === [...str].reverse().join('');
}

console.log(isPalindromeReverse('racecar')); // true

// Approach 2: Two Pointers
// Time: O(n) | Space: O(1)
function isPalindromeTwoPointers(str) {
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    if (str[left] !== str[right]) return false;
    left++;
    right--;
  }
  return true;
}

console.log(isPalindromeTwoPointers('racecar')); // true
console.log(isPalindromeTwoPointers('hello')); // false
console.log(isPalindromeTwoPointers('')); // true
