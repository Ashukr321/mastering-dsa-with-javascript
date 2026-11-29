// 14. Leap year or not
/**
 * Pattern Used: Divisibility Rule Evaluation
 * Why this pattern: Leap years are determined by a chain of modulo checks -- divisible by 4 AND (not divisible
 * by 100 OR divisible by 400) -- encoding the Gregorian calendar rule directly as boolean logic.
 *
 * Interview Scenario:
 * "A classic 'know your domain rules' question: candidates often forget the century exception (1900 is not a
 * leap year but 2000 is), which is exactly what this problem is designed to expose."
 *
 * Example:
 *   Input:  2000
 *   Output: true
 */

// Approach 1: Divisibility Rules
// Time: O(1) | Space: O(1)
// Divisible by 4, except centuries, unless also divisible by 400.
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

console.log(isLeapYear(2000)); // true
console.log(isLeapYear(1900)); // false
