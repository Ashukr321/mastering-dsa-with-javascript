// 4. Detect Whether An Undirected Graph Contains A Cycle

/**
 * Pattern Used: DFS on Graph (Parent Tracking) / Union-Find
 * Why this pattern: A cycle exists in an undirected graph if a DFS reaches an
 * already-visited vertex that is not the immediate parent of the current
 * vertex, since that extra edge closes a loop back to an earlier node.
 *
 * Interview Scenario:
 * "Given an undirected graph as an adjacency list, determine if it contains a
 * cycle - this comes up when validating whether a set of connections forms a
 * simple tree (no redundant edges) versus a graph with a loop."
 *
 * Example:
 *   Input:  graph = { 0: [1,2], 1: [0,2], 2: [0,1] }
 *   Output: true (0-1-2-0 forms a cycle)
 */

// Approach 1: DFS with Parent
// Time: O(V + E) | Space: O(V)

function hasCycleDFS(graph) {
  const visited = new Set();
  // Graph keys are strings; compare as strings so parent checks work.
  const dfs = (node, parent) => {
    visited.add(node);
    for (const next of graph[node] || []) {
      const key = String(next);
      if (!visited.has(key)) {
        if (dfs(key, node)) return true;
      } else if (key !== parent) {
        return true; // visited and not the edge we came from: a back edge
      }
    }
    return false;
  };
  for (const node of Object.keys(graph)) {
    if (!visited.has(node) && dfs(node, null)) return true; // covers disconnected parts
  }
  return false;
}

console.log(hasCycleDFS({ 0: [1, 2], 1: [0, 2], 2: [0, 1] })); // true
console.log(hasCycleDFS({ 0: [1], 1: [0, 2], 2: [1] })); // false

// Approach 2: Union-Find
// Time: O(E * α(V)) | Space: O(V)

function hasCycleUnionFind(graph) {
  const parent = new Map();
  const find = (x) => {
    if (!parent.has(x)) parent.set(x, x);
    while (parent.get(x) !== x) {
      parent.set(x, parent.get(parent.get(x))); // path halving
      x = parent.get(x);
    }
    return x;
  };
  for (const [u, neighbors] of Object.entries(graph)) {
    for (const nb of neighbors) {
      const v = String(nb);
      if (u >= v) continue; // each undirected edge appears twice; process it once
      const ru = find(u);
      const rv = find(v);
      if (ru === rv) return true; // endpoints already connected: this edge closes a loop
      parent.set(ru, rv);
    }
  }
  return false;
}

console.log(hasCycleUnionFind({ 0: [1, 2], 1: [0, 2], 2: [0, 1] })); // true
console.log(hasCycleUnionFind({ 0: [1], 1: [0, 2], 2: [1] })); // false
