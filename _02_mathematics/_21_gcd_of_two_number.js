// 21. GCD of two numbers
// LeetCode: https://leetcode.com/problems/find-greatest-common-divisor-of-array/ (similar)
/**
 * Pattern Used: Euclidean Algorithm
 * Why this pattern: The GCD is found by repeatedly replacing `(a, b)` with `(b, a % b)` until the remainder is 0,
 * exploiting the identity `gcd(a, b) = gcd(b, a % b)` for an O(log(min(a,b))) solution instead of brute-force checking.
 *
 * Interview Scenario:
 * "A foundational algorithm question (related to LeetCode 1979): compute the greatest common divisor of two
 * numbers -- interviewers watch for whether a candidate reaches for the efficient Euclidean algorithm over
 * a naive O(min(a,b)) divisor scan."
 *
 * Example:
 *   Input:  a = 48, b = 18
 *   Output: 6
 */

// Approach 1: Brute Force
// Time: O(min(a, b)) | Space: O(1)
function gcdBrute(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  if (a === 0 || b === 0) return a + b;
  for (let i = Math.min(a, b); i > 1; i--) {
    if (a % i === 0 && b % i === 0) return i;
  }
  return 1;
}

console.log(gcdBrute(48, 18)); // 6

// Approach 2: Euclidean Algorithm
// Time: O(log min(a, b)) | Space: O(1)
// gcd(a, b) = gcd(b, a % b) until the remainder is 0.
function gcdEuclid(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

console.log(gcdEuclid(48, 18)); // 6
