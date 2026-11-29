// 25. Program to add two fractions
/**
 * Pattern Used: Fraction Arithmetic via LCM/GCD Normalization
 * Why this pattern: Two fractions are added by finding a common denominator (typically the LCM of the
 * denominators), scaling numerators accordingly, summing them, and simplifying the result using the GCD.
 *
 * Interview Scenario:
 * "A rational-number arithmetic question that tests whether a candidate can combine LCM (for the common
 * denominator) and GCD (for simplifying the final fraction) into a correct, reduced result."
 *
 * Example:
 *   Input:  1/2 + 1/3
 *   Output: 5/6
 */

// Approach 1: LCM + GCD
// Time: O(log(min(b, d))) | Space: O(1)
function gcdFraction(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

function addFractions(num1, den1, num2, den2) {
  if (den1 === 0 || den2 === 0) throw new Error('Denominator cannot be zero');
  const lcm = (den1 / gcdFraction(den1, den2)) * den2;
  let num = num1 * (lcm / den1) + num2 * (lcm / den2);
  let den = lcm;
  const g = gcdFraction(num, den) || 1;
  num /= g;
  den /= g;
  if (den < 0) {
    num = -num;
    den = -den;
  }
  return `${num}/${den}`;
}

console.log(addFractions(1, 2, 1, 3)); // "5/6"
console.log(addFractions(1, 4, 1, 4)); // "1/2"
