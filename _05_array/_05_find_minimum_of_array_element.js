// 5. Find minimum of array element
/**
 * Pattern Used: Linear Scan / Running Minimum
 * Why this pattern: Symmetric to finding the maximum, the minimum is tracked with a single variable in one linear pass.
 *
 * Interview Scenario:
 * "Asked alongside the max-finding question at TCS/Infosys assessments: 'Find the lowest stock price recorded today.' Confirms understanding of comparison-based tracking."
 *
 * Example:
 *   Input:  [3, 7, 2, 9, 4]
 *   Output: 2
 */

// Approach 1: Running Minimum
// Time: O(n) | Space: O(1)
function findMin(arr) {
  if (arr.length === 0) return undefined;
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) min = arr[i];
  }
  return min;
}

console.log(findMin([3, 7, 2, 9, 4])); // 2
console.log(findMin([-5, -1, -9])); // -9
