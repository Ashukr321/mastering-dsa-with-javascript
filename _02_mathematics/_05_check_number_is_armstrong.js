// 5. Check if a number is Armstrong or not
// LeetCode: https://leetcode.com/problems/armstrong-number/
/**
 * Pattern Used: Digit Extraction via Modulo/Division
 * Why this pattern: Digits are peeled off one at a time with `% 10` and `/ 10`, each raised to the power equal to
 * the total digit count, and summed; the number is Armstrong if that sum equals the original number.
 *
 * Interview Scenario:
 * "Tests whether a candidate can combine digit extraction with exponentiation: an Armstrong (narcissistic) number
 * equals the sum of its own digits each raised to the power of the digit count, e.g. 153 = 1^3 + 5^3 + 3^3."
 *
 * Example:
 *   Input:  153
 *   Output: true
 */

// Approach 1: Digit Extraction
// Time: O(d) | Space: O(1)
function isArmstrong(num) {
  if (num < 0) return false;
  const digits = String(num).length;
  let sum = 0;
  let n = num;
  while (n > 0) {
    sum += (n % 10) ** digits;
    n = Math.floor(n / 10);
  }
  return sum === num;
}

console.log(isArmstrong(153)); // true
console.log(isArmstrong(123)); // false
