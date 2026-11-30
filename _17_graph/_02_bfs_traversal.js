// 2. Traverse A Graph Level By Level Using Breadth-First Search

/**
 * Pattern Used: BFS on Graph
 * Why this pattern: Explores all neighbors of a node before moving to the next
 * level using a queue, guaranteeing the shortest path in terms of number of
 * edges on an unweighted graph.
 *
 * Interview Scenario:
 * "Given an adjacency list and a starting node, print all nodes in the order
 * they are visited by breadth-first search, and be ready to explain why this
 * order gives the shortest path in an unweighted graph."
 *
 * Example:
 *   Input:  graph = { 0: [1,2], 1: [0,3], 2: [0,3], 3: [1,2] }, start = 0
 *   Output: [0, 1, 2, 3]
 */

// Approach 1: Queue BFS
// Time: O(V + E) | Space: O(V)

function bfs(graph, start) {
  if (!(start in graph)) return [];
  const order = [];
  const visited = new Set([start]);
  const queue = [start];
  let head = 0; // index pointer avoids O(n) Array.shift
  while (head < queue.length) {
    const node = queue[head++];
    order.push(node);
    for (const next of graph[node] || []) {
      if (!visited.has(next)) {
        visited.add(next); // mark on enqueue so a node is never queued twice
        queue.push(next);
      }
    }
  }
  return order;
}

console.log(bfs({ 0: [1, 2], 1: [0, 3], 2: [0, 3], 3: [1, 2] }, 0)); // [0, 1, 2, 3]
console.log(bfs({}, 0)); // []
