// 10. Partition Equal Subset Sum
// LeetCode: https://leetcode.com/problems/partition-equal-subset-sum/

/**
 * Pattern Used: 0/1 Knapsack Pattern
 * Why this pattern: Splitting an array into two equal-sum halves is the same
 * as asking whether some subset sums to exactly half the total, which is a
 * direct application of the 0/1 knapsack / subset-sum DP.
 *
 * Interview Scenario:
 * "Asked as a real-world framing of subset sum: given an array of positive
 * integers, determine whether it can be partitioned into two subsets with
 * equal sums."
 *
 * Example:
 *   Input:  nums = [1, 5, 11, 5]
 *   Output: true ([1, 5, 5] and [11])
 */

// Approach 1: Memoized Recursion
// Time: O(n * sum) | Space: O(n * sum)
function canPartitionMemo(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2 !== 0) return false;
  const memo = new Map();
  function can(i, remaining) {
    if (remaining === 0) return true;
    if (i === nums.length || remaining < 0) return false;
    const key = `${i},${remaining}`;
    if (memo.has(key)) return memo.get(key);
    const result = can(i + 1, remaining - nums[i]) || can(i + 1, remaining);
    memo.set(key, result);
    return result;
  }
  return can(0, total / 2);
}

console.log(canPartitionMemo([1, 5, 11, 5])); // true

// Approach 2: 1D Knapsack DP
// Time: O(n * sum) | Space: O(sum)
function canPartition(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2 !== 0) return false;
  const half = total / 2;
  // dp[s] = some subset sums to s
  const dp = new Array(half + 1).fill(false);
  dp[0] = true;
  for (const num of nums) {
    for (let s = half; s >= num; s--) {
      if (dp[s - num]) dp[s] = true;
    }
  }
  return dp[half];
}

console.log(canPartition([1, 5, 11, 5])); // true
console.log(canPartition([1, 2, 3, 5])); // false
