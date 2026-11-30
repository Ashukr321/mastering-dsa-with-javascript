// 7. Even or odd
/**
 * Pattern Used: Modulo Arithmetic (Divisibility Rule)
 * Why this pattern: A number's parity is determined in O(1) by checking the remainder of division by 2
 * (`n % 2 === 0` means even), the simplest possible divisibility test.
 *
 * Interview Scenario:
 * "A sanity-check warm-up question interviewers use to see how a candidate reasons about negative numbers and
 * zero when using the modulo operator, before moving to harder numeric problems."
 *
 * Example:
 *   Input:  7
 *   Output: "Odd"
 */

// Approach 1: Modulo
// Time: O(1) | Space: O(1)
// `% 2` is -1 for negative odd numbers in JS, so compare against 0.
function evenOrOddModulo(n) {
  return n % 2 === 0 ? 'Even' : 'Odd';
}

console.log(evenOrOddModulo(7)); // "Odd"
console.log(evenOrOddModulo(-3)); // "Odd"

// Approach 2: Bitwise AND
// Time: O(1) | Space: O(1)
function evenOrOddBitwise(n) {
  return (n & 1) === 0 ? 'Even' : 'Odd';
}

console.log(evenOrOddBitwise(7)); // "Odd"
