// 4. Check whether a square matrix is symmetric (equal to its own transpose)

/**
 * Pattern Used: Matrix Traversal / Transpose Comparison
 * Why this pattern: A matrix is symmetric only if swapping rows and columns
 * leaves it unchanged, so comparing A[i][j] with A[j][i] for every pair (an
 * implicit transpose check without building a second matrix) tests the
 * property in a single pass.
 *
 * Interview Scenario:
 * "Asked when validating adjacency matrices for undirected graphs: 'Given a
 * matrix representing pairwise relationships between nodes, confirm it is
 * symmetric before treating it as an undirected graph's adjacency matrix.'"
 *
 * Example:
 *   Input:  [[1,2,3],[2,5,6],[3,6,9]]
 *   Output: true
 */

// Approach 1: Build Transpose
// Time: O(n^2) | Space: O(n^2)
function isSymmetricWithTranspose(matrix) {
  const n = matrix.length;
  if (matrix.some((row) => row.length !== n)) return false;
  const t = matrix.map((_, j) => matrix.map((row) => row[j]));
  return matrix.every((row, i) => row.every((v, j) => v === t[i][j]));
}

console.log(isSymmetricWithTranspose([[1, 2, 3], [2, 5, 6], [3, 6, 9]])); // true

// Approach 2: Compare Upper Triangle
// Time: O(n^2) | Space: O(1)
function isSymmetric(matrix) {
  const n = matrix.length;
  if (matrix.some((row) => row.length !== n)) return false;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (matrix[i][j] !== matrix[j][i]) return false;
    }
  }
  return true;
}

console.log(isSymmetric([[1, 2, 3], [2, 5, 6], [3, 6, 9]])); // true
console.log(isSymmetric([[1, 2], [3, 4]])); // false
