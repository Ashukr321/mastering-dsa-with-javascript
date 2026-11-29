// 15. Reverse digits of a number
// LeetCode: https://leetcode.com/problems/reverse-integer/
/**
 * Pattern Used: Digit Extraction via Modulo/Division
 * Why this pattern: The number is reversed by repeatedly taking the last digit with `% 10`, appending it to an
 * accumulator (`acc * 10 + digit`), and stripping it from the original with integer division `/ 10`.
 *
 * Interview Scenario:
 * "LeetCode 7 (Reverse Integer): reverse the digits of a signed 32-bit integer, and handle overflow beyond the
 * 32-bit range -- a favorite for testing overflow-awareness and sign handling."
 *
 * Example:
 *   Input:  1534
 *   Output: 4351
 */

// Approach 1: String Reversal
// Time: O(d) | Space: O(d)
function reverseNumberString(x) {
  const rev = Number(String(Math.abs(x)).split('').reverse().join(''));
  return x < 0 ? -rev : rev;
}

console.log(reverseNumberString(1534)); // 4351

// Approach 2: Modulo Division
// Time: O(d) | Space: O(1)
// Returns 0 when the result leaves the signed 32-bit range (LeetCode 7).
function reverseNumberMath(x) {
  const sign = x < 0 ? -1 : 1;
  let n = Math.abs(x);
  let rev = 0;
  while (n > 0) {
    rev = rev * 10 + (n % 10);
    n = Math.floor(n / 10);
  }
  rev *= sign;
  return rev < -(2 ** 31) || rev > 2 ** 31 - 1 ? 0 : rev;
}

console.log(reverseNumberMath(1534)); // 4351
console.log(reverseNumberMath(-120)); // -21
console.log(reverseNumberMath(1534236469)); // 0 (overflow)
