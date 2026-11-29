// 4. Subset Sum Problem

/**
 * Pattern Used: 0/1 Knapsack Pattern
 * Why this pattern: Deciding whether to include or exclude each number to hit
 * an exact target sum is a Boolean variant of 0/1 knapsack, where the DP state
 * tracks which sums are achievable using a prefix of the array.
 *
 * Interview Scenario:
 * "Asked to test knapsack-style thinking on a yes/no question: given a set of
 * positive integers and a target sum, determine whether any subset of the
 * array adds up exactly to the target."
 *
 * Example:
 *   Input:  arr = [3, 34, 4, 12, 5, 2], target = 9
 *   Output: true (4 + 5 = 9)
 */

// Approach 1: Recursion
// Time: O(2^n) | Space: O(n)
function subsetSumRecursive(arr, target) {
  function can(i, remaining) {
    if (remaining === 0) return true;
    if (i === arr.length || remaining < 0) return false;
    return can(i + 1, remaining - arr[i]) || can(i + 1, remaining);
  }
  return can(0, target);
}

console.log(subsetSumRecursive([3, 34, 4, 12, 5, 2], 9)); // true

// Approach 2: 1D Boolean DP
// Time: O(n * target) | Space: O(target)
function subsetSum(arr, target) {
  if (target < 0) return false;
  // dp[s] = some subset of the items seen so far sums to s
  const dp = new Array(target + 1).fill(false);
  dp[0] = true;
  for (const num of arr) {
    for (let s = target; s >= num; s--) {
      if (dp[s - num]) dp[s] = true;
    }
  }
  return dp[target];
}

console.log(subsetSum([3, 34, 4, 12, 5, 2], 9)); // true
console.log(subsetSum([3, 34, 4, 12, 5, 2], 30)); // false
