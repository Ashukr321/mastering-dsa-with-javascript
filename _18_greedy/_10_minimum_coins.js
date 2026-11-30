// 10. Minimum Number of Coins for a Given Amount

/**
 * Pattern Used: Greedy - Largest Denomination First
 * Why this pattern: Repeatedly picking the largest coin denomination that
 * doesn't exceed the remaining amount minimizes the coin count quickly, but
 * this greedy choice only guarantees an optimal answer for canonical coin
 * systems (like standard currency); non-canonical systems require DP instead.
 *
 * Interview Scenario:
 * "Given a set of coin denominations and a target amount, find the minimum
 * number of coins needed to make that amount, assuming an unlimited supply of
 * each denomination and a standard (canonical) currency system."
 *
 * Example:
 *   Input:  coins = [1, 2, 5, 10, 20, 50, 100], amount = 93
 *   Output: 5 (100 doesn't fit; 50 + 20 + 20 + 2 + 1 = 93 using 5 coins)
 */

// Approach 1: Greedy Largest First
// Time: O(k log k + k) | Space: O(k)

// Optimal only for canonical coin systems such as standard currency.
function minCoinsGreedy(coins, amount) {
  const sorted = [...coins].sort((a, b) => b - a);
  const used = [];
  let remaining = amount;
  for (const coin of sorted) {
    const count = Math.floor(remaining / coin);
    for (let i = 0; i < count; i++) used.push(coin);
    remaining -= count * coin;
  }
  return remaining === 0 ? { count: used.length, coins: used } : null; // null = can't make amount
}

console.log(minCoinsGreedy([1, 2, 5, 10, 20, 50, 100], 93)); // { count: 5, coins: [50, 20, 20, 2, 1] }
console.log(minCoinsGreedy([1, 3, 4], 6)); // { count: 3, coins: [4, 1, 1] } (not optimal: 3 + 3)

// Approach 2: Bottom-up DP
// Time: O(amount * k) | Space: O(amount)

// Works for any coin system, including non-canonical ones where greedy fails.
function minCoinsDP(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a && dp[a - coin] + 1 < dp[a]) dp[a] = dp[a - coin] + 1;
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}

console.log(minCoinsDP([1, 2, 5, 10, 20, 50, 100], 93)); // 5
console.log(minCoinsDP([1, 3, 4], 6)); // 2
console.log(minCoinsDP([2], 3)); // -1
