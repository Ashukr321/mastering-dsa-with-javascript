// 24. Average of all elements of array
/**
 * Pattern Used: Linear Traversal / Accumulator Pattern
 * Why this pattern: The average is computed by summing all elements in one pass and dividing by the count, requiring no extra data structures.
 *
 * Interview Scenario:
 * "A common warm-up in service-based company interviews (TCS/Infosys): 'Compute the average rating from an array of customer review scores.' Confirms basic accumulation logic."
 *
 * Example:
 *   Input:  [10, 20, 30, 40]
 *   Output: 25
 */

// Approach 1: Accumulator
// Time: O(n) | Space: O(1)
function average(arr) {
  if (arr.length === 0) return 0;
  let sum = 0;
  for (const num of arr) sum += num;
  return sum / arr.length;
}

console.log(average([10, 20, 30, 40])); // 25
console.log(average([])); // 0
