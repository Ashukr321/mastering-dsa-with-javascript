// 35. Print matrix in spiral manner
// LeetCode: https://leetcode.com/problems/spiral-matrix/
/**
 * Pattern Used: Matrix Traversal / Boundary Layer Simulation (Spiral Order)
 * Why this pattern: Printing a matrix in spiral order requires tracking four shrinking boundaries (top, bottom, left, right) and traversing each layer in order, which is a simulation-based traversal pattern rather than a search or sort.
 *
 * Interview Scenario:
 * "Asked at Amazon/Microsoft: 'Print the pixels of an image matrix in a spiral pattern from the outside in, as required by a legacy display driver.' Tests careful boundary-pointer bookkeeping."
 *
 * Example:
 *   Input:  [[1,2,3],[4,5,6],[7,8,9]]
 *   Output: [1,2,3,6,9,8,7,4,5]
 */

// Approach 1: Boundary Simulation
// Time: O(m * n) | Space: O(1) extra
function spiralOrder(matrix) {
  const result = [];
  if (matrix.length === 0) return result;
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) result.push(matrix[top][c]);
    top++;
    for (let r = top; r <= bottom; r++) result.push(matrix[r][right]);
    right--;
    // guards stop a single remaining row/column from being read twice
    if (top <= bottom) {
      for (let c = right; c >= left; c--) result.push(matrix[bottom][c]);
      bottom--;
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r--) result.push(matrix[r][left]);
      left++;
    }
  }
  return result;
}

console.log(spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]])); // [1, 2, 3, 6, 9, 8, 7, 4, 5]
console.log(spiralOrder([[1, 2, 3, 4], [5, 6, 7, 8]])); // [1, 2, 3, 4, 8, 7, 6, 5]
