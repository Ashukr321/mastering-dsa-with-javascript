// 6. Longest Increasing Subsequence
// LeetCode: https://leetcode.com/problems/longest-increasing-subsequence/

/**
 * Pattern Used: 1D Dynamic Programming (Memoization/Tabulation)
 * Why this pattern: The longest increasing subsequence ending at index i
 * depends on the best increasing subsequence ending at every earlier index
 * whose value is smaller, so each position's answer builds on previously
 * solved sub-problems.
 *
 * Interview Scenario:
 * "Very common interview question to test DP-on-arrays thinking: given an
 * unsorted array of integers, find the length of the longest strictly
 * increasing subsequence, then discuss optimizing from O(n^2) to O(n log n)."
 *
 * Example:
 *   Input:  nums = [10, 9, 2, 5, 3, 7, 101, 18]
 *   Output: 4 ([2, 3, 7, 101])
 */

// Approach 1: O(n^2) DP
// Time: O(n^2) | Space: O(n)
function lisQuadratic(nums) {
  if (nums.length === 0) return 0;
  // dp[i] = length of the LIS ending at index i
  const dp = new Array(nums.length).fill(1);
  for (let i = 1; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
    }
  }
  return Math.max(...dp);
}

console.log(lisQuadratic([10, 9, 2, 5, 3, 7, 101, 18])); // 4

// Approach 2: Binary Search (Patience)
// Time: O(n log n) | Space: O(n)
function lengthOfLIS(nums) {
  // tails[k] = smallest possible tail of an increasing subsequence of length k + 1
  const tails = [];
  for (const num of nums) {
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < num) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = num;
  }
  return tails.length;
}

console.log(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])); // 4
