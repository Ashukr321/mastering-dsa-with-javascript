// 19. Find maximum sum sub array
// LeetCode: https://leetcode.com/problems/maximum-subarray/
/**
 * Pattern Used: Kadane's Algorithm
 * Why this pattern: Finding the maximum sum contiguous subarray is the textbook use case for Kadane's algorithm, tracking a running sum and resetting it when it becomes a drag on the total.
 *
 * Interview Scenario:
 * "Repeatedly asked in different phrasings at Amazon/Adobe: 'Find the most profitable contiguous stretch of trading days from a list of daily profit/loss values.' Tests recognition that this is the maximum subarray problem."
 *
 * Example:
 *   Input:  [-2,1,-3,4,-1,2,1,-5,4]
 *   Output: 6
 */

// Approach 1: Brute Force
// Time: O(n^2) | Space: O(1)
function maxSumSubarrayBrute(nums) {
  let best = -Infinity;
  for (let i = 0; i < nums.length; i++) {
    let sum = 0;
    for (let j = i; j < nums.length; j++) {
      sum += nums[j];
      best = Math.max(best, sum);
    }
  }
  return best;
}

console.log(maxSumSubarrayBrute([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6

// Approach 2: Kadane's Algorithm
// Time: O(n) | Space: O(1)
function maxSumSubarrayKadane(nums) {
  let current = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    // either extend the previous subarray or start fresh at nums[i]
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}

console.log(maxSumSubarrayKadane([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
console.log(maxSumSubarrayKadane([-3, -1, -2])); // -1
