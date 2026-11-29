// 25. Calculate the GCD
// LeetCode: https://leetcode.com/problems/find-greatest-common-divisor-of-array/ (similar)
/**
 * Pattern Used: Euclidean Algorithm Recursion (Tail Recursion)
 * Why this pattern: gcd(a, b) = gcd(b, a % b) with gcd(a, 0) = a is a naturally tail-recursive formulation of Euclid's algorithm, converging in O(log(min(a,b))) steps.
 *
 * Interview Scenario:
 * "A frequently asked math-recursion question (Goldman Sachs, Qualcomm) that also tests whether the candidate knows the time complexity of Euclid's algorithm versus naive subtraction-based GCD."
 *
 * Example:
 *   Input:  a = 48, b = 18
 *   Output: 6
 */

// Approach 1: Subtraction
// Time: O(max(a, b)) | Space: O(max(a, b))
// gcd(a, b) = gcd(a - b, b) for a > b; slow when the numbers differ a lot.
function gcdSubtract(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  if (a === 0) return b;
  if (b === 0 || a === b) return a;
  return a > b ? gcdSubtract(a - b, b) : gcdSubtract(a, b - a);
}

console.log(gcdSubtract(48, 18)); // 6

// Approach 2: Euclidean Recursion
// Time: O(log(min(a, b))) | Space: O(log(min(a, b)))
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  return b === 0 ? a : gcd(b, a % b);
}

console.log(gcd(48, 18)); // 6
console.log(gcd(0, 7)); // 7
