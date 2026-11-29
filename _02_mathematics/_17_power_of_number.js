// 17. Power of a number
// LeetCode: https://leetcode.com/problems/powx-n/
/**
 * Pattern Used: Exponentiation by Squaring (Divide and Conquer)
 * Why this pattern: Instead of multiplying the base n times (O(n)), the exponent is repeatedly halved and the
 * base squared, reducing the multiplication count to O(log n); negative exponents are handled via reciprocal.
 *
 * Interview Scenario:
 * "LeetCode 50 (Pow(x, n)): implement power in better than linear time, and correctly handle negative exponents,
 * n = 0, and fractional results -- a common test of divide-and-conquer thinking."
 *
 * Example:
 *   Input:  x = 2, n = 10
 *   Output: 1024
 */

// Approach 1: Repeated Multiplication
// Time: O(|n|) | Space: O(1)
function powerLinear(x, n) {
  let result = 1;
  for (let i = 0; i < Math.abs(n); i++) result *= x;
  return n < 0 ? 1 / result : result;
}

console.log(powerLinear(2, 10)); // 1024

// Approach 2: Fast Exponentiation
// Time: O(log n) | Space: O(1)
// Square the base and halve the exponent; multiply in the base when the current bit is 1.
function powerFast(x, n) {
  let exp = Math.abs(n);
  let base = x;
  let result = 1;
  while (exp > 0) {
    if (exp % 2 === 1) result *= base;
    base *= base;
    exp = Math.floor(exp / 2);
  }
  return n < 0 ? 1 / result : result;
}

console.log(powerFast(2, 10)); // 1024
console.log(powerFast(2, -2)); // 0.25
