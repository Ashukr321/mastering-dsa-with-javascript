// 10. Find sum of AP series
/**
 * Pattern Used: Arithmetic Progression (AP) Formula
 * Why this pattern: The sum of an AP is computed directly with the closed-form formula
 * `S = n/2 * (2a + (n-1)d)`, avoiding an O(n) accumulation loop.
 *
 * Interview Scenario:
 * "Tests recall and application of the arithmetic-series formula given the first term, common difference, and
 * number of terms -- often a lead-in to more general series-summation problems."
 *
 * Example:
 *   Input:  a = 2, d = 3, n = 5
 *   Output: 40 (2 + 5 + 8 + 11 + 14)
 */

// Approach 1: Loop
// Time: O(n) | Space: O(1)
function apSumLoop(a, d, n) {
  let sum = 0;
  for (let i = 0; i < n; i++) sum += a + i * d;
  return sum;
}

console.log(apSumLoop(2, 3, 5)); // 40

// Approach 2: AP Formula
// Time: O(1) | Space: O(1)
// S = n/2 * (2a + (n - 1)d)
function apSumFormula(a, d, n) {
  return n < 1 ? 0 : (n * (2 * a + (n - 1) * d)) / 2;
}

console.log(apSumFormula(2, 3, 5)); // 40
