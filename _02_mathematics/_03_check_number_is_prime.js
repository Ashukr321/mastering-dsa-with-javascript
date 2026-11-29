// 3. Check if a number is prime or not
// LeetCode: https://leetcode.com/problems/count-primes/ (similar)
/**
 * Pattern Used: Brute Force Divisor Check
 * Why this pattern: Primality is tested by trial division, checking divisibility only up to `sqrt(n)` since any
 * factor larger than the square root must pair with one smaller than it, cutting the work from O(n) to O(sqrt(n)).
 *
 * Interview Scenario:
 * "A staple interview question to gauge optimization instincts: naive candidates check all divisors up to n,
 * but the expected answer checks only up to sqrt(n) and skips even numbers after handling 2 separately."
 *
 * Example:
 *   Input:  29
 *   Output: true
 */

// Approach 1: Brute Force
// Time: O(n) | Space: O(1)
function isPrimeBrute(n) {
  if (n < 2) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

console.log(isPrimeBrute(29)); // true

// Approach 2: Square Root Check
// Time: O(sqrt n) | Space: O(1)
// Any factor above sqrt(n) pairs with one below it, so checking up to sqrt(n) is enough.
function isPrimeSqrt(n) {
  if (n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

console.log(isPrimeSqrt(29)); // true
