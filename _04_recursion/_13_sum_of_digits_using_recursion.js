// 13. Calculate the sum of the digits using recursion
// LeetCode: https://leetcode.com/problems/add-digits/ (related)
/**
 * Pattern Used: Digit Extraction Recursion (Modulo/Divide)
 * Why this pattern: Peeling off the last digit with n % 10 and recursing on the remaining number via Math.floor(n / 10) is the standard recursive technique for digit-by-digit number processing.
 *
 * Interview Scenario:
 * "A very common interview question at service-based companies (TCS, Cognizant) and a natural lead-in to LeetCode 258 'Add Digits', where the interviewer asks to repeat the process until a single digit remains."
 *
 * Example:
 *   Input:  n = 12345
 *   Output: 15
 */

// Approach 1: Recursion
// Time: O(d) | Space: O(d), d = number of digits
function sumDigits(n) {
  n = Math.abs(n);
  if (n < 10) return n;
  return (n % 10) + sumDigits(Math.floor(n / 10));
}

console.log(sumDigits(12345)); // 15

// Approach 2: Digital Root
// Time: O(1) | Space: O(1)
// LeetCode 258: repeating the digit sum until one digit remains equals 1 + (n - 1) % 9.
function addDigits(n) {
  return n === 0 ? 0 : 1 + ((n - 1) % 9);
}

console.log(addDigits(12345)); // 6  (1+2+3+4+5 = 15 -> 1+5 = 6)
