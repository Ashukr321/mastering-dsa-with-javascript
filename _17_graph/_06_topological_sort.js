// 6. Produce A Valid Topological Ordering Of A Directed Acyclic Graph

/**
 * Pattern Used: Topological Sort (Kahn's Algorithm / DFS-Based)
 * Why this pattern: Orders vertices so that every directed edge u -> v places
 * u before v; Kahn's algorithm repeatedly removes zero in-degree nodes with a
 * queue, while the DFS-based approach pushes nodes onto a stack after all
 * their descendants are fully explored.
 *
 * Interview Scenario:
 * "Given a directed acyclic graph representing task dependencies, produce a
 * valid order to complete all tasks such that every prerequisite finishes
 * before the task that depends on it."
 *
 * Example:
 *   Input:  V = 4, edges = [[0,1],[0,2],[1,3],[2,3]]
 *   Output: [0, 1, 2, 3] (one valid topological order)
 */

// Approach 1: DFS Finish Order
// Time: O(V + E) | Space: O(V + E)

function topoSortDFS(V, edges) {
  const adj = Array.from({ length: V }, () => []);
  for (const [u, v] of edges) adj[u].push(v);
  const state = new Array(V).fill(0); // 0 = new, 1 = on path, 2 = done
  const stack = [];
  const dfs = (u) => {
    state[u] = 1;
    for (const v of adj[u]) {
      if (state[v] === 1) return false; // cycle: no valid order
      if (state[v] === 0 && !dfs(v)) return false;
    }
    state[u] = 2;
    stack.push(u); // pushed only after all descendants are done
    return true;
  };
  // Visit higher ids first so the reversed finish order prefers lower ids.
  for (let u = V - 1; u >= 0; u--) {
    if (state[u] === 0 && !dfs(u)) return [];
  }
  return stack.reverse();
}

console.log(topoSortDFS(4, [[0, 1], [0, 2], [1, 3], [2, 3]])); // [0, 1, 2, 3]

// Approach 2: Kahn's Algorithm
// Time: O(V + E) | Space: O(V + E)

function topoSortKahn(V, edges) {
  const adj = Array.from({ length: V }, () => []);
  const inDegree = new Array(V).fill(0);
  for (const [u, v] of edges) {
    adj[u].push(v);
    inDegree[v]++;
  }
  const queue = [];
  for (let u = 0; u < V; u++) if (inDegree[u] === 0) queue.push(u);
  const order = [];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    order.push(u);
    for (const v of adj[u]) if (--inDegree[v] === 0) queue.push(v);
  }
  return order.length === V ? order : []; // [] signals a cycle
}

console.log(topoSortKahn(4, [[0, 1], [0, 2], [1, 3], [2, 3]])); // [0, 1, 2, 3]
console.log(topoSortKahn(2, [[0, 1], [1, 0]])); // [] (cycle)
