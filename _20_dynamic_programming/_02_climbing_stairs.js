// 2. Climbing Stairs (Count Ways to Reach the Top)
// LeetCode: https://leetcode.com/problems/climbing-stairs/

/**
 * Pattern Used: 1D Dynamic Programming (Memoization/Tabulation)
 * Why this pattern: The number of ways to reach step n only depends on the
 * number of ways to reach steps n-1 and n-2, so it reduces to the same
 * recurrence as Fibonacci and can be solved bottom-up in O(n) time and O(1) space.
 *
 * Interview Scenario:
 * "Common first DP interview question: given n stairs where you can climb
 * either 1 or 2 steps at a time, count the distinct number of ways to reach
 * the top, and optimize the space from O(n) to O(1)."
 *
 * Example:
 *   Input:  n = 5
 *   Output: 8
 */

// Approach 1: Memoization
// Time: O(n) | Space: O(n)
function climbStairsMemo(n, memo = new Map()) {
  if (n <= 1) return 1; // one way to stand at step 0 or reach step 1
  if (memo.has(n)) return memo.get(n);
  const ways = climbStairsMemo(n - 1, memo) + climbStairsMemo(n - 2, memo);
  memo.set(n, ways);
  return ways;
}

console.log(climbStairsMemo(5)); // 8

// Approach 2: Tabulation
// Time: O(n) | Space: O(n)
function climbStairsTable(n) {
  const dp = new Array(Math.max(n + 1, 2)).fill(0);
  dp[0] = 1;
  dp[1] = 1;
  for (let i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
  return dp[n];
}

console.log(climbStairsTable(5)); // 8

// Approach 3: Two Variables
// Time: O(n) | Space: O(1)
function climbStairs(n) {
  let prev = 1; // ways(i - 2)
  let curr = 1; // ways(i - 1)
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}

console.log(climbStairs(5)); // 8
