// 6. Check if a number is a perfect number or not
// LeetCode: https://leetcode.com/problems/perfect-number/
/**
 * Pattern Used: Brute Force Divisor Check
 * Why this pattern: All proper divisors of n (from 1 to n/2, or up to sqrt(n) with pairing) are found and summed;
 * the number is perfect when that sum equals the number itself.
 *
 * Interview Scenario:
 * "A number-theory classic: determine if a number equals the sum of its proper divisors (e.g. 6 = 1 + 2 + 3) --
 * used to test whether a candidate can enumerate divisors efficiently instead of looping to n."
 *
 * Example:
 *   Input:  28
 *   Output: true (1 + 2 + 4 + 7 + 14 = 28)
 */

// Approach 1: Brute Force
// Time: O(n) | Space: O(1)
function isPerfectBrute(n) {
  if (n < 2) return false;
  let sum = 0;
  for (let i = 1; i < n; i++) {
    if (n % i === 0) sum += i;
  }
  return sum === n;
}

console.log(isPerfectBrute(28)); // true

// Approach 2: Divisor Pairs
// Time: O(sqrt n) | Space: O(1)
// Each divisor i <= sqrt(n) gives its partner n / i for free.
function isPerfectSqrt(n) {
  if (n < 2) return false;
  let sum = 1;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      sum += i;
      if (i !== n / i) sum += n / i;
    }
  }
  return sum === n;
}

console.log(isPerfectSqrt(28)); // true
