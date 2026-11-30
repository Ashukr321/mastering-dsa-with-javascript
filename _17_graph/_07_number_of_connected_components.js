// 7. Count The Number Of Connected Components In An Undirected Graph

/**
 * Pattern Used: Union-Find / Disjoint Set
 * Why this pattern: Union-Find groups vertices into sets by unioning the
 * endpoints of every edge, so the number of distinct root parents left at the
 * end equals the number of connected components, without needing a full
 * traversal per component.
 *
 * Interview Scenario:
 * "Given n nodes and a list of undirected edges, find how many separate
 * connected components exist - a common framing for questions like counting
 * friend circles or isolated network clusters."
 *
 * Example:
 *   Input:  n = 5, edges = [[0,1],[1,2],[3,4]]
 *   Output: 2 (component {0,1,2} and component {3,4})
 */

// Approach 1: DFS per Component
// Time: O(V + E) | Space: O(V + E)

function countComponentsDFS(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const visited = new Array(n).fill(false);
  let count = 0;
  for (let i = 0; i < n; i++) {
    if (visited[i]) continue;
    count++;
    const stack = [i];
    visited[i] = true;
    while (stack.length) {
      for (const v of adj[stack.pop()]) {
        if (!visited[v]) {
          visited[v] = true;
          stack.push(v);
        }
      }
    }
  }
  return count;
}

console.log(countComponentsDFS(5, [[0, 1], [1, 2], [3, 4]])); // 2

// Approach 2: Union-Find
// Time: O(V + E * α(V)) | Space: O(V)

function countComponentsUnionFind(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const rank = new Array(n).fill(0);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let components = n;
  for (const [u, v] of edges) {
    let ru = find(u);
    let rv = find(v);
    if (ru === rv) continue;
    if (rank[ru] < rank[rv]) [ru, rv] = [rv, ru];
    parent[rv] = ru;
    if (rank[ru] === rank[rv]) rank[ru]++;
    components--; // every successful union merges two components
  }
  return components;
}

console.log(countComponentsUnionFind(5, [[0, 1], [1, 2], [3, 4]])); // 2
console.log(countComponentsUnionFind(3, [])); // 3
