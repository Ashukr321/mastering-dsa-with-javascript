// 2. Check if a Given Number is a Power of 2

/**
 * Pattern Used: Bit Masking (Single Set Bit Check)
 * Why this pattern: A power of two has exactly one set bit in its binary form, so `n & (n - 1)` clears that
 * single bit and yields 0 only when n was a power of two, avoiding loops or logarithms entirely.
 *
 * Interview Scenario:
 * "A quick sanity-check question (LeetCode 231): given an integer, determine if it is a power of two using
 * bitwise operations instead of repeated division, and handle n <= 0 as an edge case."
 *
 * Example:
 *   Input:  n = 16
 *   Output: true
 */

// Approach 1: Repeated Division
// Time: O(log n) | Space: O(1)
function isPowerOfTwoDivide(n) {
  if (n < 1) return false;
  while (n % 2 === 0) n /= 2;
  return n === 1;
}

console.log(isPowerOfTwoDivide(16)); // true

// Approach 2: Single Set Bit
// Time: O(1) | Space: O(1)
// A power of two has exactly one 1 bit, which n & (n - 1) clears to 0.
function isPowerOfTwoBit(n) {
  return n > 0 && (n & (n - 1)) === 0;
}

console.log(isPowerOfTwoBit(16)); // true
console.log(isPowerOfTwoBit(0)); // false
