// 29. Program to check if a number is Automorphic or not
/**
 * Pattern Used: Digit Suffix Matching
 * Why this pattern: The number is squared, and the check verifies whether the original number appears as the
 * trailing suffix of its square -- done by comparing `square % 10^(digitCount)` against the original number.
 *
 * Interview Scenario:
 * "A niche number-theory check (e.g. 5^2 = 25 ends in 5, 76^2 = 5776 ends in 76): tests whether a candidate can
 * derive the right modulo power to isolate the trailing digits for comparison."
 *
 * Example:
 *   Input:  25
 *   Output: true (25^2 = 625, ends with 25)
 */

// Approach 1: String Suffix
// Time: O(d) | Space: O(d)
function isAutomorphicString(n) {
  if (n < 0) return false;
  return String(n * n).endsWith(String(n));
}

console.log(isAutomorphicString(25)); // true

// Approach 2: Modulo Comparison
// Time: O(d) | Space: O(1)
// Compare n with the last d digits of n^2, where d is the digit count of n.
function isAutomorphicMath(n) {
  if (n < 0) return false;
  let mod = 10;
  while (mod <= n) mod *= 10;
  return (n * n) % mod === n;
}

console.log(isAutomorphicMath(25)); // true
console.log(isAutomorphicMath(7)); // false
