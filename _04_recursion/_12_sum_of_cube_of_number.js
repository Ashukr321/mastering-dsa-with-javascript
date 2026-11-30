// 12. Calculate the sum of cube of the number
/**
 * Pattern Used: Accumulator Recursion with Nested Computation
 * Why this pattern: Specializes the power-sum idea to cubes (i^3), reinforcing recursive composition and the well-known identity that the sum of the first n cubes equals the square of the sum of the first n numbers.
 *
 * Interview Scenario:
 * "Often used as a discussion starter about recursion vs. closed-form formulas: 'Can you solve this recursively, and can you also do it in O(1) using a known identity?'"
 *
 * Example:
 *   Input:  n = 4
 *   Output: 100  (1+8+27+64)
 */

// Approach 1: Recursion
// Time: O(n) | Space: O(n)
function sumOfCubes(n) {
  if (n <= 0) return 0;
  return n * n * n + sumOfCubes(n - 1);
}

console.log(sumOfCubes(4)); // 100

// Approach 2: Formula
// Time: O(1) | Space: O(1)
// Sum of first n cubes = (n(n + 1) / 2)^2
function sumOfCubesFormula(n) {
  if (n <= 0) return 0;
  const s = (n * (n + 1)) / 2;
  return s * s;
}

console.log(sumOfCubesFormula(4)); // 100
