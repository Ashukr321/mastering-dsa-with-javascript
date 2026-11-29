// 4. Find maximum of array element
/**
 * Pattern Used: Linear Scan / Running Maximum
 * Why this pattern: The maximum can be tracked with a single variable updated during one traversal, avoiding the need to sort the array.
 *
 * Interview Scenario:
 * "A classic first-round filter question at startups: 'Find the highest transaction amount from today's payments array without sorting.' Establishes baseline coding hygiene before deeper questions."
 *
 * Example:
 *   Input:  [3, 7, 2, 9, 4]
 *   Output: 9
 */

// Approach 1: Running Maximum
// Time: O(n) | Space: O(1)
function findMax(arr) {
  if (arr.length === 0) return undefined;
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

console.log(findMax([3, 7, 2, 9, 4])); // 9
console.log(findMax([-5, -1, -9])); // -1
