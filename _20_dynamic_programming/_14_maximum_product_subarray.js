// 14. Maximum Product Subarray
// LeetCode: https://leetcode.com/problems/maximum-product-subarray/

/**
 * Pattern Used: 1D Dynamic Programming (Memoization/Tabulation)
 * Why this pattern: A negative number can flip the smallest running product
 * into the largest, so the DP must track both the maximum and minimum
 * product ending at each index and update both together as it scans the array.
 *
 * Interview Scenario:
 * "Tricky array DP question that trips people up because of negative
 * numbers: given an array of integers, find the contiguous subarray that has
 * the largest product."
 *
 * Example:
 *   Input:  nums = [2, 3, -2, 4]
 *   Output: 6 ([2, 3])
 */

// Approach 1: Brute Force
// Time: O(n^2) | Space: O(1)
function maxProductBrute(nums) {
  let best = -Infinity;
  for (let i = 0; i < nums.length; i++) {
    let product = 1;
    for (let j = i; j < nums.length; j++) {
      product *= nums[j];
      best = Math.max(best, product);
    }
  }
  return best;
}

console.log(maxProductBrute([2, 3, -2, 4])); // 6

// Approach 2: Track Max And Min
// Time: O(n) | Space: O(1)
function maxProduct(nums) {
  if (nums.length === 0) return 0;
  let maxHere = nums[0];
  let minHere = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    // a negative x turns the smallest product into the largest
    const candidates = [x, maxHere * x, minHere * x];
    maxHere = Math.max(...candidates);
    minHere = Math.min(...candidates);
    best = Math.max(best, maxHere);
  }
  return best;
}

console.log(maxProduct([2, 3, -2, 4])); // 6
console.log(maxProduct([-2, 0, -1])); // 0
