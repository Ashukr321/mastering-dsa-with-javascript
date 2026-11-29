// 7. Perform a flood fill from a starting pixel, replacing the connected same-colored region with a new color

/**
 * Pattern Used: DFS/BFS on Grid (Connected Region Recoloring)
 * Why this pattern: Starting from the source pixel, DFS/BFS spreads to every
 * 4-directionally connected cell that shares the original color, recoloring
 * them - the same connectivity idea used by the paint-bucket tool in image
 * editors.
 *
 * Interview Scenario:
 * "Asked at Google/Adobe: 'Implement the paint-bucket fill tool for an image
 * editor - given a starting pixel coordinate and a new color, recolor the
 * entire connected region touching that pixel.'"
 *
 * Example:
 *   Input:  image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, newColor = 2
 *   Output: [[2,2,2],[2,2,0],[2,0,1]]
 */

// Approach 1: DFS
// Time: O(m * n) | Space: O(m * n)
function floodFillDFS(image, sr, sc, newColor) {
  const original = image[sr][sc];
  if (original === newColor) return image; // otherwise DFS would loop forever
  const fill = (r, c) => {
    if (r < 0 || c < 0 || r >= image.length || c >= image[0].length) return;
    if (image[r][c] !== original) return;
    image[r][c] = newColor;
    fill(r + 1, c);
    fill(r - 1, c);
    fill(r, c + 1);
    fill(r, c - 1);
  };
  fill(sr, sc);
  return image;
}

console.log(JSON.stringify(floodFillDFS([[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2))); // [[2,2,2],[2,2,0],[2,0,1]]

// Approach 2: BFS
// Time: O(m * n) | Space: O(m * n)
function floodFillBFS(image, sr, sc, newColor) {
  const original = image[sr][sc];
  if (original === newColor) return image;
  const queue = [[sr, sc]];
  image[sr][sc] = newColor;
  for (let head = 0; head < queue.length; head++) {
    const [r, c] = queue[head];
    for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (nr >= 0 && nc >= 0 && nr < image.length && nc < image[0].length && image[nr][nc] === original) {
        image[nr][nc] = newColor;
        queue.push([nr, nc]);
      }
    }
  }
  return image;
}

console.log(JSON.stringify(floodFillBFS([[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2))); // [[2,2,2],[2,2,0],[2,0,1]]
