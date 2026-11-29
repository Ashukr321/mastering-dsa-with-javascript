// 28. Program to find the roots of a quadratic equation
/**
 * Pattern Used: Quadratic Formula (Discriminant Analysis)
 * Why this pattern: The roots are computed via `x = (-b +/- sqrt(b^2 - 4ac)) / 2a`, branching on the sign of the
 * discriminant to decide between two real roots, one repeated real root, or complex (imaginary) roots.
 *
 * Interview Scenario:
 * "Tests whether a candidate correctly branches on the discriminant's sign -- a frequent trap is forgetting the
 * negative-discriminant (complex roots) case or the zero-discriminant (single repeated root) case."
 *
 * Example:
 *   Input:  a = 1, b = -3, c = 2
 *   Output: [2, 1]
 */

// Approach 1: Quadratic Formula
// Time: O(1) | Space: O(1)
// Complex roots are returned as "re + imi" strings.
function quadraticRoots(a, b, c) {
  if (a === 0) throw new Error('Not a quadratic equation (a = 0)');
  const disc = b * b - 4 * a * c;
  if (disc > 0) {
    const sq = Math.sqrt(disc);
    return [(-b + sq) / (2 * a), (-b - sq) / (2 * a)];
  }
  if (disc === 0) return [-b / (2 * a)];
  const re = -b / (2 * a);
  const im = Math.sqrt(-disc) / (2 * a);
  return [`${re} + ${im}i`, `${re} - ${im}i`];
}

console.log(quadraticRoots(1, -3, 2)); // [2, 1]
console.log(quadraticRoots(1, 2, 1)); // [-1]
console.log(quadraticRoots(1, 2, 5)); // ['-1 + 2i', '-1 - 2i']
