// 5. Calculate the Fibonacci series of the number
// LeetCode: https://leetcode.com/problems/fibonacci-number/
/**
 * Pattern Used: Recursive Tree / Multiple Branching (Exponential Recursion)
 * Why this pattern: Each call to fib(n) branches into two further calls, fib(n-1) and fib(n-2), forming a binary recursion tree with overlapping subproblems, a classic setup interviewers use to introduce memoization.
 *
 * Interview Scenario:
 * "A staple at almost every FAANG interview to test if the candidate can spot exponential time complexity and then optimize it with memoization or DP - 'Compute the nth Fibonacci number, then optimize your solution.'"
 *
 * Example:
 *   Input:  n = 6
 *   Output: 8  (series: 0, 1, 1, 2, 3, 5, 8)
 */

// Approach 1: Naive Recursion
// Time: O(2^n) | Space: O(n)
function fibNaive(n) {
  if (n <= 1) return n;
  return fibNaive(n - 1) + fibNaive(n - 2);
}

console.log(fibNaive(6)); // 8

// Approach 2: Memoization
// Time: O(n) | Space: O(n)
// Cache each fib(k) so overlapping subproblems are solved once.
function fibMemo(n, memo = new Map()) {
  if (n <= 1) return n;
  if (memo.has(n)) return memo.get(n);
  const val = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  memo.set(n, val);
  return val;
}

console.log(fibMemo(6)); // 8

// Approach 3: Bottom-up DP
// Time: O(n) | Space: O(1)
function fibIterative(n) {
  if (n <= 1) return n;
  let prev = 0;
  let curr = 1;
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}

function fibSeries(n) {
  return Array.from({ length: n + 1 }, (_, i) => fibIterative(i));
}

console.log(fibIterative(6)); // 8
console.log(fibSeries(6).join(', ')); // 0, 1, 1, 2, 3, 5, 8
