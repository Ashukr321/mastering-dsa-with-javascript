// 6. Count the number of islands (connected groups of 1s) in a binary grid

/**
 * Pattern Used: DFS/BFS on Grid (Connected Components)
 * Why this pattern: Each unvisited land cell (1) can be expanded into its
 * full connected component via DFS/BFS across the 4 directions, marking
 * visited cells along the way so every island is counted exactly once.
 *
 * Interview Scenario:
 * "Classic Amazon/Google grid question: 'Given a satellite map represented
 * as a grid of land (1) and water (0), count how many separate islands
 * exist,' testing grid traversal and visited-state management."
 *
 * Example:
 *   Input:  [[1,1,0,0],[1,1,0,0],[0,0,1,0],[0,0,0,1]]
 *   Output: 3
 */

// Approach 1: DFS
// Time: O(m * n) | Space: O(m * n)
function numIslandsDFS(grid) {
  const g = grid.map((row) => [...row]); // copy so the caller's grid is not mutated
  const m = g.length;
  const n = m ? g[0].length : 0;
  const sink = (r, c) => {
    if (r < 0 || c < 0 || r >= m || c >= n || g[r][c] != 1) return;
    g[r][c] = 0;
    sink(r + 1, c);
    sink(r - 1, c);
    sink(r, c + 1);
    sink(r, c - 1);
  };
  let count = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (g[r][c] == 1) {
        count++;
        sink(r, c);
      }
    }
  }
  return count;
}

console.log(numIslandsDFS([[1, 1, 0, 0], [1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]])); // 3

// Approach 2: BFS
// Time: O(m * n) | Space: O(min(m, n))
function numIslandsBFS(grid) {
  const g = grid.map((row) => [...row]);
  const m = g.length;
  const n = m ? g[0].length : 0;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let count = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (g[r][c] != 1) continue;
      count++;
      g[r][c] = 0;
      const queue = [[r, c]];
      for (let head = 0; head < queue.length; head++) {
        const [cr, cc] = queue[head];
        for (const [dr, dc] of dirs) {
          const nr = cr + dr;
          const nc = cc + dc;
          if (nr >= 0 && nc >= 0 && nr < m && nc < n && g[nr][nc] == 1) {
            g[nr][nc] = 0;
            queue.push([nr, nc]);
          }
        }
      }
    }
  }
  return count;
}

console.log(numIslandsBFS([[1, 1, 0, 0], [1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]])); // 3
