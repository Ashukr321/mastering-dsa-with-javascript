// 32. Check the sum is part of subarray sum of array not
// LeetCode: https://leetcode.com/problems/subarray-sum-equals-k/ (related)
/**
 * Pattern Used: Prefix Sum / Hashing (Subarray Sum)
 * Why this pattern: By maintaining a running prefix sum and storing seen prefix sums in a hash set/map, the algorithm can check in O(1) average time whether some subarray sums to the target, in a single O(n) pass.
 *
 * Interview Scenario:
 * "Asked at Google/Amazon: 'Given daily net cash flow, determine if any contiguous run of days sums exactly to a target amount k.' Tests the prefix-sum-plus-hashing pattern over brute-force nested sums."
 *
 * Example:
 *   Input:  nums = [10, 2, -2, -20, 10], k = -10
 *   Output: true
 */

// Approach 1: Brute Force
// Time: O(n^2) | Space: O(1)
function hasSubarraySumBrute(nums, k) {
  for (let i = 0; i < nums.length; i++) {
    let sum = 0;
    for (let j = i; j < nums.length; j++) {
      sum += nums[j];
      if (sum === k) return true;
    }
  }
  return false;
}

console.log(hasSubarraySumBrute([10, 2, -2, -20, 10], -10)); // true

// Approach 2: Prefix Sum + Hash Set
// Time: O(n) | Space: O(n)
function hasSubarraySumPrefix(nums, k) {
  // a subarray (i, j] sums to k when prefix[j] - prefix[i] === k
  const seen = new Set([0]);
  let prefix = 0;
  for (const num of nums) {
    prefix += num;
    if (seen.has(prefix - k)) return true;
    seen.add(prefix);
  }
  return false;
}

console.log(hasSubarraySumPrefix([10, 2, -2, -20, 10], -10)); // true
console.log(hasSubarraySumPrefix([1, 2, 3], 7)); // false
