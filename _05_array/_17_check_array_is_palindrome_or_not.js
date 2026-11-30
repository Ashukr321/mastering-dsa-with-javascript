// 17. Check array is palindrome or not ?
// LeetCode: https://leetcode.com/problems/palindrome-linked-list/ (related)
/**
 * Pattern Used: Two Pointers (Palindrome Check)
 * Why this pattern: Checking whether an array reads the same forwards and backwards is done by comparing elements from both ends moving toward the center.
 *
 * Interview Scenario:
 * "Asked at startups as a quick logic check: 'Verify if this array of sensor readings is symmetric (a palindrome) before applying a mirroring filter.' Confirms comfort with converging pointers."
 *
 * Example:
 *   Input:  [1, 2, 3, 2, 1]
 *   Output: true
 */

// Approach 1: Reverse and Compare
// Time: O(n) | Space: O(n)
function isPalindromeReverse(arr) {
  const reversed = [...arr].reverse();
  return arr.every((val, i) => val === reversed[i]);
}

console.log(isPalindromeReverse([1, 2, 3, 2, 1])); // true

// Approach 2: Two Pointers
// Time: O(n) | Space: O(1)
function isPalindromeTwoPointers(arr) {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    if (arr[left++] !== arr[right--]) return false;
  }
  return true;
}

console.log(isPalindromeTwoPointers([1, 2, 3, 2, 1])); // true
console.log(isPalindromeTwoPointers([1, 2, 3])); // false
