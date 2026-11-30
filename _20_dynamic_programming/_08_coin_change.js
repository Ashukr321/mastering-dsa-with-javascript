// 8. Coin Change (Minimum Number of Coins)
// LeetCode: https://leetcode.com/problems/coin-change/

/**
 * Pattern Used: 1D Dynamic Programming (Memoization/Tabulation)
 * Why this pattern: The minimum coins needed for amount n depends on the
 * minimum coins needed for amount n - coin for every coin denomination, so
 * building up the answer from smaller amounts avoids recomputation of shared
 * sub-problems.
 *
 * Interview Scenario:
 * "Common fintech-style interview question: given coin denominations and a
 * target amount, find the fewest number of coins needed to make that amount,
 * or report it's impossible."
 *
 * Example:
 *   Input:  coins = [1, 2, 5], amount = 11
 *   Output: 3 (5 + 5 + 1)
 */

// Approach 1: Memoization
// Time: O(amount * coins) | Space: O(amount)
function coinChangeMemo(coins, amount) {
  const memo = new Map();
  function minCoins(rem) {
    if (rem === 0) return 0;
    if (rem < 0) return Infinity;
    if (memo.has(rem)) return memo.get(rem);
    let best = Infinity;
    for (const coin of coins) best = Math.min(best, 1 + minCoins(rem - coin));
    memo.set(rem, best);
    return best;
  }
  const result = minCoins(amount);
  return result === Infinity ? -1 : result;
}

console.log(coinChangeMemo([1, 2, 5], 11)); // 3

// Approach 2: Bottom-up DP
// Time: O(amount * coins) | Space: O(amount)
function coinChange(coins, amount) {
  // dp[a] = fewest coins that make amount a
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a && dp[a - coin] + 1 < dp[a]) dp[a] = dp[a - coin] + 1;
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}

console.log(coinChange([1, 2, 5], 11)); // 3
console.log(coinChange([2], 3)); // -1
