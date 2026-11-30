// 10. Find the largest square of 1s in a binary matrix and return its area

/**
 * Pattern Used: Dynamic Programming (Matrix DP on Square Side Length)
 * Why this pattern: dp[i][j], the side length of the largest square ending at
 * cell (i, j), equals 1 plus the minimum of the dp values above, to the left,
 * and diagonally above-left, so the answer builds incrementally instead of
 * checking every possible square from scratch.
 *
 * Interview Scenario:
 * "Asked at Google/Facebook: 'Given a binary matrix representing a floor
 * plan of empty (1) and blocked (0) tiles, find the area of the largest
 * square of empty tiles that can be used for a room.'"
 *
 * Example:
 *   Input:  [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]
 *   Output: 4
 */

// Approach 1: Brute Force
// Time: O((m * n) * min(m, n)^2) | Space: O(1)
function maximalSquareBrute(matrix) {
  const m = matrix.length;
  const n = m ? matrix[0].length : 0;
  let best = 0;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (matrix[i][j] !== '1') continue;
      // Grow the square while the new bottom row and right column are all 1s.
      let size = 1;
      let ok = true;
      while (ok && i + size < m && j + size < n) {
        for (let k = 0; k <= size; k++) {
          if (matrix[i + size][j + k] !== '1' || matrix[i + k][j + size] !== '1') {
            ok = false;
            break;
          }
        }
        if (ok) size++;
      }
      best = Math.max(best, size);
    }
  }
  return best * best;
}

const floorPlan = [['1', '0', '1', '0', '0'], ['1', '0', '1', '1', '1'], ['1', '1', '1', '1', '1'], ['1', '0', '0', '1', '0']];
console.log(maximalSquareBrute(floorPlan)); // 4

// Approach 2: Bottom-up DP
// Time: O(m * n) | Space: O(n)
function maximalSquareDP(matrix) {
  const m = matrix.length;
  const n = m ? matrix[0].length : 0;
  const dp = new Array(n + 1).fill(0); // dp[j + 1] = side of the largest square ending at (i, j)
  let best = 0;
  for (let i = 0; i < m; i++) {
    let prevDiag = 0;
    for (let j = 0; j < n; j++) {
      const above = dp[j + 1];
      dp[j + 1] = matrix[i][j] === '1' ? 1 + Math.min(above, dp[j], prevDiag) : 0;
      prevDiag = above;
      best = Math.max(best, dp[j + 1]);
    }
  }
  return best * best;
}

console.log(maximalSquareDP(floorPlan)); // 4
console.log(maximalSquareDP([])); // 0
