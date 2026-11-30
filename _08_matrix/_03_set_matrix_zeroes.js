// 3. If an element in a matrix is 0, set its entire row and column to 0

/**
 * Pattern Used: In-place Marking (Row/Column State Encoding)
 * Why this pattern: Instead of allocating extra O(m+n) arrays to remember
 * which rows/columns must be zeroed, the first row and first column of the
 * matrix itself can be repurposed as markers, giving O(1) extra space.
 *
 * Interview Scenario:
 * "Frequent Facebook/Amazon question: 'Given a spreadsheet-like grid,
 * whenever a cell is 0, wipe out its whole row and column, but do it without
 * allocating extra memory proportional to the grid size.'"
 *
 * Example:
 *   Input:  [[1,1,1],[1,0,1],[1,1,1]]
 *   Output: [[1,0,1],[0,0,0],[1,0,1]]
 */

// Approach 1: Row/Column Sets
// Time: O(m * n) | Space: O(m + n)
function setZeroesWithSets(matrix) {
  const zeroRows = new Set();
  const zeroCols = new Set();
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] === 0) {
        zeroRows.add(i);
        zeroCols.add(j);
      }
    }
  }
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (zeroRows.has(i) || zeroCols.has(j)) matrix[i][j] = 0;
    }
  }
  return matrix;
}

console.log(JSON.stringify(setZeroesWithSets([[1, 1, 1], [1, 0, 1], [1, 1, 1]]))); // [[1,0,1],[0,0,0],[1,0,1]]

// Approach 2: In-place Markers
// Time: O(m * n) | Space: O(1)
function setZeroesInPlace(matrix) {
  const m = matrix.length;
  if (m === 0) return matrix;
  const n = matrix[0].length;
  // Row 0 and column 0 hold the markers, so remember separately whether they had zeros.
  const firstRowZero = matrix[0].some((v) => v === 0);
  const firstColZero = matrix.some((row) => row[0] === 0);

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][j] === 0) {
        matrix[i][0] = 0;
        matrix[0][j] = 0;
      }
    }
  }
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][0] === 0 || matrix[0][j] === 0) matrix[i][j] = 0;
    }
  }
  if (firstRowZero) matrix[0].fill(0);
  if (firstColZero) for (let i = 0; i < m; i++) matrix[i][0] = 0;
  return matrix;
}

console.log(JSON.stringify(setZeroesInPlace([[1, 1, 1], [1, 0, 1], [1, 1, 1]]))); // [[1,0,1],[0,0,0],[1,0,1]]
console.log(JSON.stringify(setZeroesInPlace([[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]))); // [[0,0,0,0],[0,4,5,0],[0,3,1,0]]
