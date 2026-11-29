// 1. Rotate a square matrix by 90 degrees clockwise, in-place

/**
 * Pattern Used: In-place Rotation (Transpose + Reverse Rows)
 * Why this pattern: Rotating a matrix 90 degrees clockwise is equivalent to
 * first transposing it and then reversing each row, which achieves the
 * rotation without allocating a second matrix.
 *
 * Interview Scenario:
 * "Asked at Amazon/Microsoft: 'You're given an image represented as an NxN
 * matrix; rotate it 90 degrees clockwise without allocating a new matrix,
 * since the image buffer cannot be resized or duplicated.'"
 *
 * Example:
 *   Input:  [[1,2,3],[4,5,6],[7,8,9]]
 *   Output: [[7,4,1],[8,5,2],[9,6,3]]
 */

// Approach 1: Extra Matrix
// Time: O(n^2) | Space: O(n^2)
function rotateWithCopy(matrix) {
  const n = matrix.length;
  const result = Array.from({ length: n }, () => new Array(n));
  // Row i becomes column n - 1 - i
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      result[j][n - 1 - i] = matrix[i][j];
    }
  }
  return result;
}

console.log(JSON.stringify(rotateWithCopy([[1, 2, 3], [4, 5, 6], [7, 8, 9]]))); // [[7,4,1],[8,5,2],[9,6,3]]

// Approach 2: Transpose + Reverse
// Time: O(n^2) | Space: O(1)
function rotateInPlace(matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }
  for (const row of matrix) row.reverse();
  return matrix;
}

console.log(JSON.stringify(rotateInPlace([[1, 2, 3], [4, 5, 6], [7, 8, 9]]))); // [[7,4,1],[8,5,2],[9,6,3]]
