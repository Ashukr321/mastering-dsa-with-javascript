// 3. 0/1 Knapsack Problem

/**
 * Pattern Used: 0/1 Knapsack Pattern
 * Why this pattern: Each item can either be taken once or skipped entirely, so
 * the optimal value at a given capacity depends only on the best choice made
 * for the previous item at the same or reduced capacity, which builds up
 * naturally in a 2D (or rolling 1D) DP table.
 *
 * Interview Scenario:
 * "Foundational interview question for the whole knapsack family: given item
 * weights, item values, and a maximum bag capacity, find the maximum total
 * value you can carry without exceeding the capacity, using each item at
 * most once."
 *
 * Example:
 *   Input:  weights = [1, 3, 4, 5], values = [1, 4, 5, 7], capacity = 7
 *   Output: 9 (pick items with weight 3 and 4, value 4 + 5)
 */

// Approach 1: Recursion
// Time: O(2^n) | Space: O(n)
function knapsackRecursive(weights, values, capacity) {
  function best(i, cap) {
    if (i === weights.length || cap === 0) return 0;
    const skip = best(i + 1, cap);
    if (weights[i] > cap) return skip;
    return Math.max(skip, values[i] + best(i + 1, cap - weights[i]));
  }
  return best(0, capacity);
}

console.log(knapsackRecursive([1, 3, 4, 5], [1, 4, 5, 7], 7)); // 9

// Approach 2: 2D DP Table
// Time: O(n * W) | Space: O(n * W)
function knapsack2D(weights, values, capacity) {
  const n = weights.length;
  // dp[i][w] = best value using the first i items with capacity w
  const dp = Array.from({ length: n + 1 }, () => new Array(capacity + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      dp[i][w] = dp[i - 1][w];
      if (weights[i - 1] <= w) {
        dp[i][w] = Math.max(dp[i][w], values[i - 1] + dp[i - 1][w - weights[i - 1]]);
      }
    }
  }
  return dp[n][capacity];
}

console.log(knapsack2D([1, 3, 4, 5], [1, 4, 5, 7], 7)); // 9

// Approach 3: 1D Rolling Array
// Time: O(n * W) | Space: O(W)
function knapsack1D(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    // go right-to-left so each item is used at most once
    for (let w = capacity; w >= weights[i]; w--) {
      dp[w] = Math.max(dp[w], values[i] + dp[w - weights[i]]);
    }
  }
  return dp[capacity];
}

console.log(knapsack1D([1, 3, 4, 5], [1, 4, 5, 7], 7)); // 9
