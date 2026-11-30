// 14. Power of the number
// LeetCode: https://leetcode.com/problems/powx-n/
/**
 * Pattern Used: Divide and Conquer (Exponentiation by Squaring)
 * Why this pattern: Computing x^n by recursively computing x^(n/2) and squaring it (handling odd/even exponents separately) reduces the time complexity from O(n) to O(log n), a hallmark of divide-and-conquer thinking.
 *
 * Interview Scenario:
 * "A very popular interview question at Google and Amazon to test whether a candidate can go beyond naive O(n) recursion to an optimized O(log n) solution: 'Implement pow(x, n) efficiently.'"
 *
 * Example:
 *   Input:  x = 2, n = 10
 *   Output: 1024
 */

// Approach 1: Naive Recursion
// Time: O(n) | Space: O(n)
function powNaive(x, n) {
  if (n < 0) return 1 / powNaive(x, -n);
  if (n === 0) return 1;
  return x * powNaive(x, n - 1);
}

console.log(powNaive(2, 10)); // 1024

// Approach 2: Fast Power
// Time: O(log n) | Space: O(log n)
// x^n = (x^(n/2))^2, times one extra x when n is odd.
function powFast(x, n) {
  if (n < 0) return 1 / powFast(x, -n);
  if (n === 0) return 1;
  const half = powFast(x, Math.floor(n / 2));
  return n % 2 === 0 ? half * half : half * half * x;
}

console.log(powFast(2, 10)); // 1024
console.log(powFast(2, -2)); // 0.25
