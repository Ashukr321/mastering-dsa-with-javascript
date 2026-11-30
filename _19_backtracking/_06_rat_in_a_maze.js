// 6. Find All Paths For A Rat To Travel From The Top-Left To The Bottom-Right Of A Maze

/**
 * Pattern Used: Backtracking - Choose/Explore/Unchoose On A Grid
 * Why this pattern: Moves the rat one step at a time in the allowed
 * directions, marks the current cell visited before recursing and unmarks it
 * on the way back, so dead ends are abandoned without revisiting cells
 * already on the current path.
 *
 * Interview Scenario:
 * "Grid-based backtracking question testing path exploration with visited
 * state: given an n x n maze containing blocked cells, find all paths a rat
 * can take from the top-left cell to the bottom-right cell."
 *
 * Example:
 *   Input:  maze = [
 *     [1, 0, 0, 0],
 *     [1, 1, 0, 1],
 *     [0, 1, 0, 0],
 *     [1, 1, 1, 1]
 *   ]
 *   Output: ["DDRDRR", "DRDDRR"]
 */

// Approach 1: Backtracking DFS
// Time: O(4^(n^2)) | Space: O(n^2)
function ratInMaze(maze) {
  const n = maze.length;
  const result = [];
  if (n === 0 || maze[0][0] === 0 || maze[n - 1][n - 1] === 0) return result;
  const visited = maze.map((row) => row.map(() => false));
  // trying D, L, R, U in this order yields paths in lexicographic order
  const moves = [
    ['D', 1, 0],
    ['L', 0, -1],
    ['R', 0, 1],
    ['U', -1, 0],
  ];

  function explore(r, c, path) {
    if (r === n - 1 && c === n - 1) {
      result.push(path);
      return;
    }
    visited[r][c] = true;
    for (const [dir, dr, dc] of moves) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nc >= 0 && nr < n && nc < n && maze[nr][nc] === 1 && !visited[nr][nc]) {
        explore(nr, nc, path + dir);
      }
    }
    visited[r][c] = false;
  }

  explore(0, 0, '');
  return result;
}

// In the Example maze cell [2][0] is blocked, so only "DRDDRR" is reachable.
console.log(ratInMaze([
  [1, 0, 0, 0],
  [1, 1, 0, 1],
  [0, 1, 0, 0],
  [1, 1, 1, 1],
])); // ["DRDDRR"]

// The classic maze for which both listed paths are valid:
console.log(ratInMaze([
  [1, 0, 0, 0],
  [1, 1, 0, 1],
  [1, 1, 0, 0],
  [0, 1, 1, 1],
])); // ["DDRDRR", "DRDDRR"]
