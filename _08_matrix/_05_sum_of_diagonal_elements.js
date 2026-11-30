// 5. Find the sum of the primary and secondary diagonal elements of a square matrix

/**
 * Pattern Used: Matrix Traversal (Diagonal Index Pattern)
 * Why this pattern: Primary diagonal elements satisfy i === j and secondary
 * diagonal elements satisfy i + j === n - 1, so both sums can be accumulated
 * in a single O(n) pass instead of scanning the whole O(n^2) matrix.
 *
 * Interview Scenario:
 * "Asked in interviews testing index-pattern recognition: 'Given a square
 * image mask, quickly compute the sum of pixels lying on either diagonal
 * without touching every pixel in the matrix.'"
 *
 * Example:
 *   Input:  [[1,2,3],[4,5,6],[7,8,9]]
 *   Output: 25 (primary: 1+5+9=15, secondary: 3+5+7=15, center 5 counted once)
 */

// Approach 1: Scan Every Cell
// Time: O(n^2) | Space: O(1)
function diagonalSumBrute(matrix) {
  const n = matrix.length;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === j || i + j === n - 1) sum += matrix[i][j];
    }
  }
  return sum;
}

console.log(diagonalSumBrute([[1, 2, 3], [4, 5, 6], [7, 8, 9]])); // 25

// Approach 2: Diagonal Indices
// Time: O(n) | Space: O(1)
function diagonalSum(matrix) {
  const n = matrix.length;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += matrix[i][i] + matrix[i][n - 1 - i];
  }
  // For odd n the center cell was added twice.
  if (n % 2 === 1) sum -= matrix[(n - 1) / 2][(n - 1) / 2];
  return sum;
}

console.log(diagonalSum([[1, 2, 3], [4, 5, 6], [7, 8, 9]])); // 25
console.log(diagonalSum([])); // 0
