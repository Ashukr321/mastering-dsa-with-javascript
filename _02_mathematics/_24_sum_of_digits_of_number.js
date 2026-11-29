// 24. Sum of digits of a number
// LeetCode: https://leetcode.com/problems/add-digits/ (similar)
/**
 * Pattern Used: Digit Extraction via Modulo/Division
 * Why this pattern: Digits are extracted one at a time with `% 10` and accumulated into a running total while
 * the number is reduced with integer division `/ 10` until it reaches 0.
 *
 * Interview Scenario:
 * "Related to LeetCode 258 (Add Digits): sum the digits of a number, often extended to 'digital root' where the
 * process repeats until a single digit remains -- tests basic digit-manipulation fluency."
 *
 * Example:
 *   Input:  1234
 *   Output: 10
 */

// Approach 1: Modulo Division
// Time: O(d) | Space: O(1)
function sumOfDigits(num) {
  let n = Math.abs(num);
  let sum = 0;
  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }
  return sum;
}

console.log(sumOfDigits(1234)); // 10

// Approach 2: Digital Root
// Time: O(1) | Space: O(1)
// LeetCode 258 follow-up: repeatedly summing digits gives 1 + (n - 1) % 9.
function digitalRoot(num) {
  return num === 0 ? 0 : 1 + ((num - 1) % 9);
}

console.log(digitalRoot(1234)); // 1 (1 + 2 + 3 + 4 = 10 -> 1 + 0 = 1)
