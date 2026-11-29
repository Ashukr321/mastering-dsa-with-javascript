// 1. Sum of the Array element
/**
 * Pattern Used: Linear Traversal / Accumulator Pattern
 * Why this pattern: Summing elements only requires a single pass while accumulating a running total, with no need for extra data structures or multiple passes.
 *
 * Interview Scenario:
 * "Asked as a warm-up question in almost every SDE-1 phone screen: 'Given an array of daily expenses, write a function to compute the total spend.' Interviewers use it to check basic loop/array fluency before moving to harder patterns."
 *
 * Example:
 *   Input:  [1, 2, 3, 4, 5]
 *   Output: 15
 */

// Approach 1: Accumulator Loop
// Time: O(n) | Space: O(1)
function sumArrayLoop(arr) {
  let sum = 0;
  for (const num of arr) sum += num;
  return sum;
}

console.log(sumArrayLoop([1, 2, 3, 4, 5])); // 15
console.log(sumArrayLoop([])); // 0

// Approach 2: Reduce
// Time: O(n) | Space: O(1)
function sumArrayReduce(arr) {
  return arr.reduce((acc, num) => acc + num, 0);
}

console.log(sumArrayReduce([1, 2, 3, 4, 5])); // 15
