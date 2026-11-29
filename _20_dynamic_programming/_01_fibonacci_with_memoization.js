// 1. Fibonacci Number Using Memoization
// LeetCode: https://leetcode.com/problems/fibonacci-number/

/**
 * Pattern Used: 1D Dynamic Programming (Top-Down Memoization)
 * Why this pattern: The naive recursive solution recomputes the same
 * sub-problems exponentially many times, so caching each Fibonacci(n) result
 * the first time it's computed collapses the runtime from O(2^n) to O(n).
 *
 * Interview Scenario:
 * "Classic warm-up question interviewers use to introduce memoization: given
 * n, return the nth Fibonacci number, then explain why the plain recursive
 * version is exponential and how caching fixes it."
 *
 * Example:
 *   Input:  n = 10
 *   Output: 55
 */

// Approach 1: Plain Recursion
// Time: O(2^n) | Space: O(n)
function fibRecursive(n) {
  if (n < 2) return n;
  return fibRecursive(n - 1) + fibRecursive(n - 2);
}

console.log(fibRecursive(10)); // 55

// Approach 2: Memoization
// Time: O(n) | Space: O(n)
function fibMemo(n, memo = new Map()) {
  if (n < 2) return n;
  if (memo.has(n)) return memo.get(n);
  const value = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  memo.set(n, value);
  return value;
}

console.log(fibMemo(10)); // 55

// Approach 3: Bottom-up O(1) Space
// Time: O(n) | Space: O(1)
function fibIterative(n) {
  if (n < 2) return n;
  let prev = 0;
  let curr = 1;
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}

console.log(fibIterative(10)); // 55
