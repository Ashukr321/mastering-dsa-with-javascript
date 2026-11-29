// 8. Rotate array
// LeetCode: https://leetcode.com/problems/rotate-array/
/**
 * Pattern Used: Reversal Algorithm / Cyclic Rotation
 * Why this pattern: Rotating an array by k positions can be done in O(n) time and O(1) space by reversing the whole array and then reversing its two segments.
 *
 * Interview Scenario:
 * "A favorite at Amazon/Microsoft onsite rounds: 'Rotate a circular buffer of scheduled tasks by k positions in-place.' Tests whether candidates know the reversal trick over naive extra-array rotation."
 *
 * Example:
 *   Input:  nums = [1,2,3,4,5,6,7], k = 3
 *   Output: [5,6,7,1,2,3,4]
 */

// Approach 1: Extra Array
// Time: O(n) | Space: O(n)
function rotateExtra(nums, k) {
  const n = nums.length;
  if (n === 0) return nums;
  const result = new Array(n);
  for (let i = 0; i < n; i++) result[(i + k) % n] = nums[i];
  return result;
}

console.log(rotateExtra([1, 2, 3, 4, 5, 6, 7], 3)); // [5, 6, 7, 1, 2, 3, 4]

// Approach 2: Reversal Algorithm
// Time: O(n) | Space: O(1)
function reverseRange(nums, start, end) {
  while (start < end) {
    [nums[start], nums[end]] = [nums[end], nums[start]];
    start++;
    end--;
  }
}

function rotateReversal(nums, k) {
  const n = nums.length;
  if (n === 0) return nums;
  k %= n;
  // reverse all, then reverse the first k and the remaining n - k
  reverseRange(nums, 0, n - 1);
  reverseRange(nums, 0, k - 1);
  reverseRange(nums, k, n - 1);
  return nums;
}

console.log(rotateReversal([1, 2, 3, 4, 5, 6, 7], 3)); // [5, 6, 7, 1, 2, 3, 4]
