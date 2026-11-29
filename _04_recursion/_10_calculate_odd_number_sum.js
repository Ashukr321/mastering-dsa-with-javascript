// 10. Calculate the odd number sum
/**
 * Pattern Used: Recursion with Conditional Filtering
 * Why this pattern: Mirrors the even-sum problem but filters on odd numbers, reinforcing that the same recursive skeleton can be reused by simply swapping the predicate.
 *
 * Interview Scenario:
 * "A common variation question interviewers ask right after the even-sum problem to see if the candidate generalizes the pattern instead of rewriting it from scratch: 'now do the same for odd numbers'."
 *
 * Example:
 *   Input:  n = 10
 *   Output: 25  (1+3+5+7+9)
 */

// Approach 1: Recursion
// Time: O(n) | Space: O(n)
function sumOdd(n) {
  if (n <= 0) return 0;
  return (n % 2 !== 0 ? n : 0) + sumOdd(n - 1);
}

console.log(sumOdd(10)); // 25

// Approach 2: Formula
// Time: O(1) | Space: O(1)
// 1 + 3 + ... + (2k - 1) = k^2, where k = ceil(n / 2)
function sumOddFormula(n) {
  const k = Math.max(0, Math.ceil(n / 2));
  return k * k;
}

console.log(sumOddFormula(10)); // 25
