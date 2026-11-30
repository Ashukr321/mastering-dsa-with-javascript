// 9. Count the number of unique paths from top-left to bottom-right of a grid moving only right or down

/**
 * Pattern Used: Dynamic Programming (2D Grid Path Counting)
 * Why this pattern: The number of ways to reach any cell equals the sum of
 * the ways to reach the cell above it and the cell to its left, so building
 * up a DP table row by row avoids re-exploring the same paths exponentially.
 *
 * Interview Scenario:
 * "Asked at Amazon/Uber: 'A robot sitting at the top-left corner of a grid
 * can only move right or down; count how many distinct paths it can take to
 * reach the bottom-right corner.'"
 *
 * Example:
 *   Input:  m = 3, n = 2
 *   Output: 3
 */

// Approach 1: Recursion
// Time: O(2^(m+n)) | Space: O(m + n)
function uniquePathsRecursive(m, n) {
  if (m === 1 || n === 1) return 1;
  return uniquePathsRecursive(m - 1, n) + uniquePathsRecursive(m, n - 1);
}

console.log(uniquePathsRecursive(3, 2)); // 3

// Approach 2: Bottom-up DP
// Time: O(m * n) | Space: O(n)
function uniquePathsDP(m, n) {
  // One row is enough: dp[j] (from above) + dp[j - 1] (from the left)
  const dp = new Array(n).fill(1);
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[j] += dp[j - 1];
    }
  }
  return dp[n - 1];
}

console.log(uniquePathsDP(3, 2)); // 3
console.log(uniquePathsDP(3, 7)); // 28

// Approach 3: Combinatorics
// Time: O(min(m, n)) | Space: O(1)
function uniquePathsMath(m, n) {
  // Pick which k of the (m + n - 2) total moves go in the shorter direction.
  const total = m + n - 2;
  const k = Math.min(m, n) - 1;
  let result = 1;
  for (let i = 1; i <= k; i++) {
    result = (result * (total - k + i)) / i;
  }
  return Math.round(result);
}

console.log(uniquePathsMath(3, 2)); // 3
console.log(uniquePathsMath(3, 7)); // 28
