// 9. Print the sum of even number using recursion
/**
 * Pattern Used: Recursion with Conditional Filtering
 * Why this pattern: The recursive step conditionally adds the current number to the running sum only when it satisfies the even-number predicate, showing how filtering logic composes with recursion.
 *
 * Interview Scenario:
 * "Used in interviews to check if a candidate can combine a conditional filter with recursive traversal instead of just summing everything, e.g. 'find the sum of all even numbers from 1 to n recursively'."
 *
 * Example:
 *   Input:  n = 10
 *   Output: 30  (2+4+6+8+10)
 */

// Approach 1: Recursion
// Time: O(n) | Space: O(n)
function sumEven(n) {
  if (n <= 0) return 0;
  return (n % 2 === 0 ? n : 0) + sumEven(n - 1);
}

console.log(sumEven(10)); // 30

// Approach 2: Formula
// Time: O(1) | Space: O(1)
// 2 + 4 + ... + 2k = k(k + 1), where k = floor(n / 2)
function sumEvenFormula(n) {
  const k = Math.max(0, Math.floor(n / 2));
  return k * (k + 1);
}

console.log(sumEvenFormula(10)); // 30
