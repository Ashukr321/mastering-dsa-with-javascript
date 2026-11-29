// 5. Detect Whether A Directed Graph Contains A Cycle

/**
 * Pattern Used: DFS on Graph (Recursion Stack / Node Coloring)
 * Why this pattern: In a directed graph a cycle exists only if DFS revisits a
 * node that is still on the current recursion stack (path), so tracking three
 * states per node (unvisited, in-progress, done) correctly distinguishes a
 * true back-edge cycle from a harmless cross-edge.
 *
 * Interview Scenario:
 * "Given a directed graph as an adjacency list, determine if it contains a
 * cycle - the classic setup for deadlock detection in task scheduling or
 * dependency resolution systems."
 *
 * Example:
 *   Input:  graph = { 0: [1], 1: [2], 2: [0] }
 *   Output: true (0 -> 1 -> 2 -> 0 forms a cycle)
 */

// Approach 1: DFS Three Colors
// Time: O(V + E) | Space: O(V)

function hasCycleDirectedDFS(graph) {
  const WHITE = 0;
  const GRAY = 1; // on the current recursion path
  const BLACK = 2; // fully explored
  const color = new Map();
  const dfs = (node) => {
    color.set(node, GRAY);
    for (const nb of graph[node] || []) {
      const next = String(nb);
      const c = color.get(next) ?? WHITE;
      if (c === GRAY) return true; // back edge to the current path
      if (c === WHITE && dfs(next)) return true;
    }
    color.set(node, BLACK);
    return false;
  };
  for (const node of Object.keys(graph)) {
    if ((color.get(node) ?? WHITE) === WHITE && dfs(node)) return true;
  }
  return false;
}

console.log(hasCycleDirectedDFS({ 0: [1], 1: [2], 2: [0] })); // true
console.log(hasCycleDirectedDFS({ 0: [1, 2], 1: [2], 2: [] })); // false (cross edge, no cycle)

// Approach 2: Kahn's In-Degree
// Time: O(V + E) | Space: O(V)

// If topological sort can't process every node, the leftover nodes sit on a cycle.
function hasCycleDirectedKahn(graph) {
  const inDegree = new Map(Object.keys(graph).map((k) => [k, 0]));
  for (const neighbors of Object.values(graph)) {
    for (const nb of neighbors) inDegree.set(String(nb), (inDegree.get(String(nb)) || 0) + 1);
  }
  const queue = [...inDegree].filter(([, d]) => d === 0).map(([k]) => k);
  let processed = 0;
  while (queue.length) {
    const node = queue.pop();
    processed++;
    for (const nb of graph[node] || []) {
      const next = String(nb);
      inDegree.set(next, inDegree.get(next) - 1);
      if (inDegree.get(next) === 0) queue.push(next);
    }
  }
  return processed !== inDegree.size;
}

console.log(hasCycleDirectedKahn({ 0: [1], 1: [2], 2: [0] })); // true
console.log(hasCycleDirectedKahn({ 0: [1, 2], 1: [2], 2: [] })); // false
