// 11. Matrix Chain Multiplication (Minimum Scalar Multiplications)

/**
 * Pattern Used: Matrix Chain Multiplication Pattern (Interval DP)
 * Why this pattern: The optimal way to parenthesize a chain of matrices
 * depends on trying every possible split point between two sub-chains and
 * combining their already-optimal costs, which is the hallmark of interval
 * (range) DP over increasing chain lengths.
 *
 * Interview Scenario:
 * "Classic computer-algebra-systems style interview question: given the
 * dimensions of a chain of matrices to multiply, find the order of
 * multiplication (parenthesization) that minimizes the total number of
 * scalar multiplications, without actually multiplying the matrices."
 *
 * Example:
 *   Input:  dims = [10, 30, 5, 60]
 *   Output: 4500 (multiply as ((A1 x A2) x A3))
 */

// Approach 1: Memoized Recursion
// Time: O(n^3) | Space: O(n^2)
function matrixChainMemo(dims) {
  const n = dims.length;
  const memo = Array.from({ length: n }, () => new Array(n).fill(-1));
  // cost(i, j) = min multiplications for matrices i..j (matrix k is dims[k-1] x dims[k])
  function cost(i, j) {
    if (i >= j) return 0;
    if (memo[i][j] !== -1) return memo[i][j];
    let best = Infinity;
    for (let k = i; k < j; k++) {
      best = Math.min(best, cost(i, k) + cost(k + 1, j) + dims[i - 1] * dims[k] * dims[j]);
    }
    memo[i][j] = best;
    return best;
  }
  return n < 3 ? 0 : cost(1, n - 1);
}

console.log(matrixChainMemo([10, 30, 5, 60])); // 4500

// Approach 2: Bottom-up Interval DP
// Time: O(n^3) | Space: O(n^2)
function matrixChainOrder(dims) {
  const n = dims.length - 1; // number of matrices
  if (n < 2) return 0;
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  // fill by increasing chain length so sub-chains are already solved
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      dp[i][j] = Infinity;
      for (let k = i; k < j; k++) {
        const cost = dp[i][k] + dp[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1];
        if (cost < dp[i][j]) dp[i][j] = cost;
      }
    }
  }
  return dp[0][n - 1];
}

console.log(matrixChainOrder([10, 30, 5, 60])); // 4500
