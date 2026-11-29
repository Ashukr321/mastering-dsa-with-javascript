// 7. Reverse the array
// LeetCode: https://leetcode.com/problems/reverse-string/ (related)
/**
 * Pattern Used: Two Pointers (Swap from Both Ends)
 * Why this pattern: Reversing in-place is achieved by swapping elements from the start and end pointers while they converge toward the middle.
 *
 * Interview Scenario:
 * "Common warm-up at Adobe/Paytm interviews: 'Reverse this array of chat messages in-place without using extra space.' Used to check comfort with pointer manipulation and swapping."
 *
 * Example:
 *   Input:  [1, 2, 3, 4, 5]
 *   Output: [5, 4, 3, 2, 1]
 */

// Approach 1: New Array
// Time: O(n) | Space: O(n)
function reverseCopy(arr) {
  const result = [];
  for (let i = arr.length - 1; i >= 0; i--) result.push(arr[i]);
  return result;
}

console.log(reverseCopy([1, 2, 3, 4, 5])); // [5, 4, 3, 2, 1]

// Approach 2: Two Pointers
// Time: O(n) | Space: O(1)
function reverseInPlace(arr) {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  return arr;
}

console.log(reverseInPlace([1, 2, 3, 4, 5])); // [5, 4, 3, 2, 1]
