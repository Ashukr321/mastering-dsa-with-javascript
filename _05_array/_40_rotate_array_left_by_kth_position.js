// 40. Rotate array left by kth position using stl vector
// LeetCode: https://leetcode.com/problems/rotate-array/ (related)
/**
 * Pattern Used: Reversal Algorithm / Cyclic Rotation
 * Why this pattern: Rotating by k positions generalizes the single-rotation case; using the reverse-thrice trick (reverse first k, reverse remaining n-k, reverse whole array) achieves it in O(n) time and O(1) space.
 *
 * Interview Scenario:
 * "A natural follow-up at Amazon/Microsoft after solving rotate-by-1: 'Now generalize your rotation to work for any k, including k larger than the array length.' Tests generalization and modulo handling for k > n."
 *
 * Example:
 *   Input:  nums = [1,2,3,4,5,6,7], k = 2
 *   Output: [3,4,5,6,7,1,2]
 */

// Approach 1: Slice and Concat
// Time: O(n) | Space: O(n)
function rotateLeftSlice(nums, k) {
  if (nums.length === 0) return nums;
  k %= nums.length;
  return [...nums.slice(k), ...nums.slice(0, k)];
}

console.log(rotateLeftSlice([1, 2, 3, 4, 5, 6, 7], 2)); // [3, 4, 5, 6, 7, 1, 2]

// Approach 2: Reversal Algorithm
// Time: O(n) | Space: O(1)
function reverseSegment(nums, start, end) {
  while (start < end) {
    [nums[start], nums[end]] = [nums[end], nums[start]];
    start++;
    end--;
  }
}

function rotateLeftReversal(nums, k) {
  const n = nums.length;
  if (n === 0) return nums;
  k %= n;
  // left rotation: reverse the first k, reverse the rest, then reverse the whole
  reverseSegment(nums, 0, k - 1);
  reverseSegment(nums, k, n - 1);
  reverseSegment(nums, 0, n - 1);
  return nums;
}

console.log(rotateLeftReversal([1, 2, 3, 4, 5, 6, 7], 2)); // [3, 4, 5, 6, 7, 1, 2]
