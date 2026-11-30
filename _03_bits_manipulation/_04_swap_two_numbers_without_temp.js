// 4. Swap Two Numbers Without Using a Temporary Variable

/**
 * Pattern Used: XOR Trick (In-Place Value Swap)
 * Why this pattern: XOR-ing a value into itself twice returns the original value, so applying `a ^= b; b ^= a;
 * a ^= b;` in sequence swaps the two variables without needing any extra storage.
 *
 * Interview Scenario:
 * "A trick question interviewers use to probe your bitwise intuition: swap two integer variables in place
 * without a temp variable, and explain why this fails if `a` and `b` reference the same memory location."
 *
 * Example:
 *   Input:  a = 5, b = 9
 *   Output: a = 9, b = 5
 */

// Approach 1: Arithmetic
// Time: O(1) | Space: O(1)
function swapArithmetic(a, b) {
  a = a + b;
  b = a - b;
  a = a - b;
  return [a, b];
}

console.log(swapArithmetic(5, 9)); // [9, 5]

// Approach 2: XOR Swap
// Time: O(1) | Space: O(1)
// Works on 32-bit integers; b = (a ^ b) ^ b = a, then a = (a ^ b) ^ a = b.
function swapXor(a, b) {
  a ^= b;
  b ^= a;
  a ^= b;
  return [a, b];
}

console.log(swapXor(5, 9)); // [9, 5]
