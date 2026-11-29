// 34. Search in 2d matrix
// LeetCode: https://leetcode.com/problems/search-a-2d-matrix/
/**
 * Pattern Used: Binary Search (2D Matrix Treated as Flattened Sorted Array)
 * Why this pattern: When each row is sorted and the first element of each row is greater than the last element of the previous row, the matrix behaves like one sorted 1D array, so binary search can be applied by mapping a mid index to (row, col).
 *
 * Interview Scenario:
 * "Asked at Google/Microsoft: 'Given a seating chart matrix sorted row-wise and column-wise, efficiently check if a seat number exists.' Tests the index-mapping trick for applying binary search over 2D structures."
 *
 * Example:
 *   Input:  matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3
 *   Output: true
 */

// Approach 1: Staircase Search
// Time: O(m + n) | Space: O(1)
function searchMatrixStaircase(matrix, target) {
  if (matrix.length === 0 || matrix[0].length === 0) return false;
  // start top-right: moving left shrinks values, moving down grows them
  let row = 0;
  let col = matrix[0].length - 1;
  while (row < matrix.length && col >= 0) {
    const val = matrix[row][col];
    if (val === target) return true;
    if (val > target) col--;
    else row++;
  }
  return false;
}

console.log(searchMatrixStaircase([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3)); // true

// Approach 2: Flattened Binary Search
// Time: O(log(m * n)) | Space: O(1)
function searchMatrixBinary(matrix, target) {
  if (matrix.length === 0 || matrix[0].length === 0) return false;
  const cols = matrix[0].length;
  let low = 0;
  let high = matrix.length * cols - 1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    const val = matrix[Math.floor(mid / cols)][mid % cols];
    if (val === target) return true;
    if (val < target) low = mid + 1;
    else high = mid - 1;
  }
  return false;
}

console.log(searchMatrixBinary([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3)); // true
console.log(searchMatrixBinary([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13)); // false
