// 9. Generate All Subsets (Power Set) of a Set Using Bitmasking

/**
 * Pattern Used: Bit Masking (Power Set Enumeration)
 * Why this pattern: Each of the 2^n integers from 0 to 2^n - 1 represents a unique combination of include/exclude
 * decisions for the n elements, so reading the set bits of each integer as a mask reconstructs every possible subset.
 *
 * Interview Scenario:
 * "A recursion alternative interviewers like to see (LeetCode 78): given a set of distinct integers, return all
 * possible subsets, and show how iterating bitmasks avoids explicit recursion or backtracking."
 *
 * Example:
 *   Input:  nums = [1, 2, 3]
 *   Output: [[], [1], [2], [1,2], [3], [1,3], [2,3], [1,2,3]]
 */

// Approach 1: Bitmask Enumeration
// Time: O(n * 2^n) | Space: O(n * 2^n) for the output
// Each mask from 0 to 2^n - 1 picks element i when bit i is set.
function subsetsBitmask(nums) {
  const n = nums.length;
  const result = [];
  for (let mask = 0; mask < 1 << n; mask++) {
    const subset = [];
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) subset.push(nums[i]);
    }
    result.push(subset);
  }
  return result;
}

console.log(JSON.stringify(subsetsBitmask([1, 2, 3]))); // [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]
