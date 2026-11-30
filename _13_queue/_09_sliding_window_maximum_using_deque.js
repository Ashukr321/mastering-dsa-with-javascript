// 9. Sliding Window Maximum Using a Deque

/**
 * Pattern Used: Monotonic Deque (Sliding Window)
 * Why this pattern: Keeping a deque of indices in decreasing value order lets
 * the window's maximum always sit at the front, so each element is pushed and
 * popped at most once for overall O(n) time instead of O(n*k) brute force.
 *
 * Interview Scenario:
 * "Given an array and window size k, return the maximum of each sliding
 * window as it moves across the array in one pass - a frequent 'use a deque,
 * not a heap' trick question."
 *
 * Example:
 *   Input:  nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3
 *   Output: [3, 3, 5, 5, 6, 7]
 */

// Approach 1: Brute Force
// Time: O(n * k) | Space: O(1) extra
function maxSlidingWindowBrute(nums, k) {
  const result = [];
  for (let i = 0; i + k <= nums.length; i++) {
    let max = -Infinity;
    for (let j = i; j < i + k; j++) max = Math.max(max, nums[j]);
    result.push(max);
  }
  return result;
}

console.log(maxSlidingWindowBrute([1, 3, -1, -3, 5, 3, 6, 7], 3)); // [3, 3, 5, 5, 6, 7]

// Approach 2: Monotonic Deque
// Time: O(n) | Space: O(k)
function maxSlidingWindowDeque(nums, k) {
  const result = [];
  const deque = []; // indices, values decreasing from front to back
  let head = 0; // front of the deque (avoids O(n) shift)
  for (let i = 0; i < nums.length; i++) {
    if (head < deque.length && deque[head] <= i - k) head++; // front left the window
    while (deque.length > head && nums[deque[deque.length - 1]] <= nums[i]) deque.pop();
    deque.push(i);
    if (i >= k - 1) result.push(nums[deque[head]]);
  }
  return result;
}

console.log(maxSlidingWindowDeque([1, 3, -1, -3, 5, 3, 6, 7], 3)); // [3, 3, 5, 5, 6, 7]
