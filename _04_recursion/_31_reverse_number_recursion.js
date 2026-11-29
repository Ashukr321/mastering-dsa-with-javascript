// 31. Reverse the number using recursion
/**
 * Pattern Used: Digit Extraction Recursion (Reversal Accumulator)
 * Why this pattern: Each call extracts the last digit via n % 10 and builds the reversed number by shifting the accumulator (acc * 10 + digit) before recursing on the remaining digits.
 *
 * Interview Scenario:
 * "A common follow-up to 'reverse a string' that checks if a candidate can apply the same reversal idea to digits of a number without converting it to a string."
 *
 * Example:
 *   Input:  n = 12345
 *   Output: 54321
 */

// Approach 1: Accumulator Recursion
// Time: O(d) | Space: O(d)
// Pop the last digit and push it onto acc: acc * 10 + digit.
function reverseNumber(n, acc = 0) {
  if (n < 0) return -reverseNumber(-n);
  if (n === 0) return acc;
  return reverseNumber(Math.floor(n / 10), acc * 10 + (n % 10));
}

console.log(reverseNumber(12345)); // 54321
console.log(reverseNumber(-120)); // -21
