// 2. Compute the transpose of a matrix (swap rows and columns)

/**
 * Pattern Used: Matrix Traversal (Row-Column Index Swap)
 * Why this pattern: The transpose simply swaps the element at [i][j] with
 * [j][i], a direct traversal-and-swap operation that is often the first
 * building block before rotation or symmetry-check problems.
 *
 * Interview Scenario:
 * "Common warm-up question at any product company: 'Given a matrix, return
 * its transpose,' frequently used as the setup step before asking you to
 * rotate the matrix in-place or check if it is symmetric."
 *
 * Example:
 *   Input:  [[1,2,3],[4,5,6]]
 *   Output: [[1,4],[2,5],[3,6]]
 */

// Approach 1: New Matrix
// Time: O(m * n) | Space: O(m * n)
function transpose(matrix) {
  if (matrix.length === 0) return [];
  const rows = matrix.length;
  const cols = matrix[0].length;
  const result = Array.from({ length: cols }, () => new Array(rows));
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      result[j][i] = matrix[i][j];
    }
  }
  return result;
}

console.log(JSON.stringify(transpose([[1, 2, 3], [4, 5, 6]]))); // [[1,4],[2,5],[3,6]]

// Approach 2: In-place Swap
// Time: O(n^2) | Space: O(1)
// A non-square matrix changes shape, so in-place only works when rows === cols.
function transposeSquareInPlace(matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }
  return matrix;
}

console.log(JSON.stringify(transposeSquareInPlace([[1, 2], [3, 4]]))); // [[1,3],[2,4]]
