// 15. Kaden’s algorithms
// LeetCode: https://leetcode.com/problems/maximum-subarray/
/**
 * Pattern Used: Kadane's Algorithm
 * Why this pattern: The maximum subarray sum problem is solved optimally by tracking the best sum ending at each index and resetting when the running sum turns negative, avoiding the O(n^2) brute force.
 *
 * Interview Scenario:
 * "One of the most asked DSA questions at Amazon/Microsoft/Google: 'Given daily stock price changes, find the contiguous period with the maximum cumulative gain.' Directly tests knowledge of Kadane's dynamic-programming style scan."
 *
 * Example:
 *   Input:  [-2,1,-3,4,-1,2,1,-5,4]
 *   Output: 6 (subarray [4,-1,2,1])
 */

// Approach 1: Brute Force
// Time: O(n^2) | Space: O(1)
function maxSubArrayBrute(nums) {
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

console.log(maxSubArrayBrute([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6

// Approach 2: Kadane's Algorithm
// Time: O(n) | Space: O(1)
function maxSubArrayKadane(nums) {
  let current = nums[0];
  let best = nums[0];
  let start = 0;
  let bestStart = 0;
  let bestEnd = 0;
  for (let i = 1; i < nums.length; i++) {
    // restart at nums[i] when the running sum would only drag it down
    if (current < 0) {
      current = nums[i];
      start = i;
    } else {
      current += nums[i];
    }
    if (current > best) {
      best = current;
      bestStart = start;
      bestEnd = i;
    }
  }
  return { sum: best, subarray: nums.slice(bestStart, bestEnd + 1) };
}

console.log(maxSubArrayKadane([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // { sum: 6, subarray: [ 4, -1, 2, 1 ] }
console.log(maxSubArrayKadane([-3, -1, -2])); // { sum: -1, subarray: [ -1 ] }
