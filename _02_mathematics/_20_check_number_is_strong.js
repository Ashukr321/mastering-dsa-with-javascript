// 20. Check if the number is a strong number or not
/**
 * Pattern Used: Digit Extraction + Factorial Accumulation
 * Why this pattern: Each digit is extracted via `% 10`/`/ 10`, its factorial is computed, and the factorials are
 * summed; the number is "strong" when that sum equals the original number.
 *
 * Interview Scenario:
 * "Combines two sub-skills interviewers like to test together -- digit extraction and factorial computation --
 * into one check, e.g. 145 = 1! + 4! + 5! = 1 + 24 + 120 = 145."
 *
 * Example:
 *   Input:  145
 *   Output: true
 */

// Approach 1: Precomputed Factorials
// Time: O(d) | Space: O(1)
const DIGIT_FACTORIALS = [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880];

function isStrongNumber(num) {
  if (num < 1) return false;
  let sum = 0;
  let n = num;
  while (n > 0) {
    sum += DIGIT_FACTORIALS[n % 10];
    n = Math.floor(n / 10);
  }
  return sum === num;
}

console.log(isStrongNumber(145)); // true (1! + 4! + 5! = 145)
console.log(isStrongNumber(123)); // false
