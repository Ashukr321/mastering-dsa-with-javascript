// 14. Sums of numbers in a string

/**
 * Pattern Used: String Parsing (Digit Extraction)
 * Why this pattern: Scanning the string and accumulating contiguous digit runs into numbers, then summing them, is a single-pass parsing technique.
 *
 * Interview Scenario:
 * "A common Accenture/Cognizant coding-round question to test digit extraction and number-building logic from mixed alphanumeric strings."
 *
 * Example:
 *   Input:  str = "abc123xyz45"
 *   Output: 168
 */

// Approach 1: Regex Match
// Time: O(n) | Space: O(n)
function sumNumbersRegex(str) {
  return (str.match(/\d+/g) || []).reduce((sum, num) => sum + Number(num), 0);
}

console.log(sumNumbersRegex('abc123xyz45')); // 168

// Approach 2: Single Pass
// Time: O(n) | Space: O(1)
function sumNumbersScan(str) {
  let sum = 0;
  let current = 0;
  for (const ch of str) {
    if (ch >= '0' && ch <= '9') {
      current = current * 10 + (ch.charCodeAt(0) - 48);
    } else {
      sum += current;
      current = 0;
    }
  }
  return sum + current; // number may end the string
}

console.log(sumNumbersScan('abc123xyz45')); // 168
console.log(sumNumbersScan('abc')); // 0
