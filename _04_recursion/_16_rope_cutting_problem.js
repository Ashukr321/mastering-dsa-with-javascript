// 16. Rope cutting problem
/**
 * Pattern Used: Recursive Tree / Multiple Branching (Optimization Recursion, DP candidate)
 * Why this pattern: At each step the rope can be cut into any of several allowed lengths, so the function branches into multiple recursive calls per cut choice and takes the best result, which is the classic setup for later converting to dynamic programming.
 *
 * Interview Scenario:
 * "A frequently asked Amazon/Flipkart interview problem to bridge recursion into dynamic programming: 'Given a rope of length n and allowed cut sizes, maximize the number of pieces (or product of pieces).'"
 *
 * Example:
 *   Input:  n = 5, allowed cuts = [2, 3]
 *   Output: 2  (cut into pieces of 2 and 3)
 */

// Approach 1: Recursion
// Time: O(k^n) | Space: O(n), k = number of allowed cuts
// Try every allowed cut; -1 means the length cannot be cut exactly.
function maxPieces(n, cuts) {
  if (n === 0) return 0;
  if (n < 0) return -1;
  let best = -1;
  for (const c of cuts) {
    const rest = maxPieces(n - c, cuts);
    if (rest !== -1) best = Math.max(best, rest + 1);
  }
  return best;
}

console.log(maxPieces(5, [2, 3])); // 2

// Approach 2: Memoization
// Time: O(n * k) | Space: O(n)
function maxPiecesMemo(n, cuts, memo = new Map()) {
  if (n === 0) return 0;
  if (n < 0) return -1;
  if (memo.has(n)) return memo.get(n);
  let best = -1;
  for (const c of cuts) {
    const rest = maxPiecesMemo(n - c, cuts, memo);
    if (rest !== -1) best = Math.max(best, rest + 1);
  }
  memo.set(n, best);
  return best;
}

console.log(maxPiecesMemo(5, [2, 3])); // 2

// Approach 3: Bottom-up DP
// Time: O(n * k) | Space: O(n)
function maxPiecesDP(n, cuts) {
  const dp = new Array(n + 1).fill(-1);
  dp[0] = 0;
  for (let len = 1; len <= n; len++) {
    for (const c of cuts) {
      if (c <= len && dp[len - c] !== -1) dp[len] = Math.max(dp[len], dp[len - c] + 1);
    }
  }
  return dp[n];
}

console.log(maxPiecesDP(5, [2, 3])); // 2
console.log(maxPiecesDP(23, [11, 9, 12])); // 2
console.log(maxPiecesDP(5, [4, 2])); // -1
