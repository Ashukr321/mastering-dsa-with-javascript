// 3. Traverse A Graph By Exploring As Deep As Possible Using Depth-First Search

/**
 * Pattern Used: DFS on Graph
 * Why this pattern: Recursively (or with an explicit stack) dives as deep as
 * possible along each branch before backtracking, which is the foundation for
 * cycle detection, topological sort, and connected component discovery.
 *
 * Interview Scenario:
 * "Given an adjacency list and a starting node, print all nodes in the order
 * they are visited by depth-first search, using a visited set to avoid
 * revisiting nodes in a cyclic graph."
 *
 * Example:
 *   Input:  graph = { 0: [1,2], 1: [0,3], 2: [0,3], 3: [1,2] }, start = 0
 *   Output: [0, 1, 3, 2]
 */

// Approach 1: Recursive DFS
// Time: O(V + E) | Space: O(V)

function dfsRecursive(graph, start) {
  if (!(start in graph)) return [];
  const order = [];
  const visited = new Set();
  const visit = (node) => {
    visited.add(node);
    order.push(node);
    for (const next of graph[node] || []) if (!visited.has(next)) visit(next);
  };
  visit(start);
  return order;
}

console.log(dfsRecursive({ 0: [1, 2], 1: [0, 3], 2: [0, 3], 3: [1, 2] }, 0)); // [0, 1, 3, 2]

// Approach 2: Iterative Stack
// Time: O(V + E) | Space: O(V)

function dfsIterative(graph, start) {
  if (!(start in graph)) return [];
  const order = [];
  const visited = new Set();
  const stack = [start];
  while (stack.length) {
    const node = stack.pop();
    if (visited.has(node)) continue;
    visited.add(node);
    order.push(node);
    // Push neighbors in reverse so the first neighbor is explored first (matches recursion).
    const neighbors = graph[node] || [];
    for (let i = neighbors.length - 1; i >= 0; i--) {
      if (!visited.has(neighbors[i])) stack.push(neighbors[i]);
    }
  }
  return order;
}

console.log(dfsIterative({ 0: [1, 2], 1: [0, 3], 2: [0, 3], 3: [1, 2] }, 0)); // [0, 1, 3, 2]
