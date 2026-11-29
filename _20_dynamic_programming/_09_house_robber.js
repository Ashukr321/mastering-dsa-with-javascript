// 9. House Robber (Maximum Non-Adjacent Sum)
// LeetCode: https://leetcode.com/problems/house-robber/

/**
 * Pattern Used: 1D Dynamic Programming (Memoization/Tabulation)
 * Why this pattern: The best amount robbable up to house i is either the best
 * up to house i-1 (skip this house) or the best up to house i-2 plus this
 * house's value (rob this house), so the answer builds from two prior states.
 *
 * Interview Scenario:
 * "Popular interview question framed as a robber choosing houses on a street:
 * given the amount of money in each house, find the maximum total you can
 * steal without robbing two adjacent houses (which triggers the alarm)."
 *
 * Example:
 *   Input:  nums = [2, 7, 9, 3, 1]
 *   Output: 12 (rob houses at index 0, 2, 4: 2 + 9 + 1)
 */

// Approach 1: Memoization
// Time: O(n) | Space: O(n)
function robMemo(nums) {
  const memo = new Map();
  function best(i) {
    if (i >= nums.length) return 0;
    if (memo.has(i)) return memo.get(i);
    const value = Math.max(best(i + 1), nums[i] + best(i + 2)); // skip vs rob
    memo.set(i, value);
    return value;
  }
  return best(0);
}

console.log(robMemo([2, 7, 9, 3, 1])); // 12

// Approach 2: Two Variables
// Time: O(n) | Space: O(1)
function rob(nums) {
  let prev = 0; // best up to house i - 2
  let curr = 0; // best up to house i - 1
  for (const money of nums) {
    [prev, curr] = [curr, Math.max(curr, prev + money)];
  }
  return curr;
}

console.log(rob([2, 7, 9, 3, 1])); // 12
