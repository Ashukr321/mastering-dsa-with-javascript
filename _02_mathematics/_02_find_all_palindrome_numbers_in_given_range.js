// 2. Find all palindrome numbers in a given range
/**
 * Pattern Used: Brute Force Range Iteration + Digit Reversal Check
 * Why this pattern: Every number in [start, end] is scanned and tested with the same digit-reversal palindrome
 * check, collecting the numbers that match -- a straightforward linear scan with an O(digits) check per candidate.
 *
 * Interview Scenario:
 * "Extend the classic palindrome-number check to a range query: given a lower and upper bound, list every
 * palindromic number in between -- useful for testing how candidates generalize a single-value check to a batch."
 *
 * Example:
 *   Input:  start = 10, end = 50
 *   Output: [11, 22, 33, 44]
 */

// Approach 1: Reverse Each Number
// Time: O((end - start) * d) | Space: O(1) extra
function isPalindromeNumber(num) {
  if (num < 0) return false;
  let rev = 0;
  let n = num;
  while (n > 0) {
    rev = rev * 10 + (n % 10);
    n = Math.floor(n / 10);
  }
  return rev === num;
}

function palindromesInRange(start, end) {
  const result = [];
  for (let i = start; i <= end; i++) {
    if (isPalindromeNumber(i)) result.push(i);
  }
  return result;
}

console.log(palindromesInRange(10, 50)); // [11, 22, 33, 44]
