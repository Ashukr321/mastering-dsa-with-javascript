// 14. Determine If A Graph's Vertices Can Be Split Into Two Independent Sets

/**
 * Pattern Used: BFS on Graph / DFS on Graph (2-Coloring)
 * Why this pattern: Attempts to color every vertex with one of two colors
 * such that no edge connects two same-colored vertices; if traversal ever
 * forces a neighbor to share its own color, the graph is not bipartite.
 *
 * Interview Scenario:
 * "Given an undirected graph, determine if its vertices can be divided into
 * two disjoint groups so that every edge connects a vertex from one group to
 * the other - a common framing for matching problems or detecting odd-length
 * cycles."
 *
 * Example:
 *   Input:  graph = { 0: [1,3], 1: [0,2], 2: [1,3], 3: [0,2] }
 *   Output: true (bipartite: {0,2} and {1,3})
 */

// Approach 1: BFS 2-Coloring
// Time: O(V + E) | Space: O(V)

function isBipartiteBFS(graph) {
  const color = new Map();
  for (const start of Object.keys(graph)) {
    if (color.has(start)) continue; // each component gets its own BFS
    color.set(start, 0);
    const queue = [start];
    for (let i = 0; i < queue.length; i++) {
      const node = queue[i];
      for (const nb of graph[node] || []) {
        const next = String(nb);
        if (!color.has(next)) {
          color.set(next, 1 - color.get(node));
          queue.push(next);
        } else if (color.get(next) === color.get(node)) {
          return false; // edge inside one color group (odd cycle)
        }
      }
    }
  }
  return true;
}

console.log(isBipartiteBFS({ 0: [1, 3], 1: [0, 2], 2: [1, 3], 3: [0, 2] })); // true
console.log(isBipartiteBFS({ 0: [1, 2], 1: [0, 2], 2: [0, 1] })); // false (triangle)

// Approach 2: DFS 2-Coloring
// Time: O(V + E) | Space: O(V)

function isBipartiteDFS(graph) {
  const color = new Map();
  const paint = (node, c) => {
    color.set(node, c);
    for (const nb of graph[node] || []) {
      const next = String(nb);
      if (!color.has(next)) {
        if (!paint(next, 1 - c)) return false;
      } else if (color.get(next) === c) {
        return false;
      }
    }
    return true;
  };
  for (const node of Object.keys(graph)) {
    if (!color.has(node) && !paint(node, 0)) return false;
  }
  return true;
}

console.log(isBipartiteDFS({ 0: [1, 3], 1: [0, 2], 2: [1, 3], 3: [0, 2] })); // true
console.log(isBipartiteDFS({ 0: [1, 2], 1: [0, 2], 2: [0, 1] })); // false
