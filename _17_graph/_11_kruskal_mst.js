// 11. Build A Minimum Spanning Tree By Adding The Cheapest Edges First

/**
 * Pattern Used: Kruskal's Minimum Spanning Tree (Union-Find)
 * Why this pattern: Sorts all edges by weight and greedily adds each edge to
 * the spanning tree unless it would form a cycle, using Union-Find to check
 * connectivity between the two endpoints in near O(1) time.
 *
 * Interview Scenario:
 * "Given a weighted undirected graph, find the minimum total cost to connect
 * all nodes without any cycles - the classic framing for laying cable or road
 * networks at minimum cost."
 *
 * Example:
 *   Input:  V = 4, edges = [[0,1,10],[0,2,6],[0,3,5],[1,3,15],[2,3,4]]
 *   Output: 19 (minimum spanning tree total weight)
 */

// Approach 1: Kruskal with Union-Find
// Time: O(E log E) | Space: O(V)

function kruskalMST(V, edges) {
  const parent = Array.from({ length: V }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  const sorted = [...edges].sort((a, b) => a[2] - b[2]);
  let total = 0;
  let used = 0;
  for (const [u, v, w] of sorted) {
    const ru = find(u);
    const rv = find(v);
    if (ru === rv) continue; // would form a cycle
    parent[ru] = rv;
    total += w;
    if (++used === V - 1) break;
  }
  return used === V - 1 || V <= 1 ? total : null; // null = graph is disconnected
}

console.log(kruskalMST(4, [[0, 1, 10], [0, 2, 6], [0, 3, 5], [1, 3, 15], [2, 3, 4]])); // 19
console.log(kruskalMST(3, [[0, 1, 1]])); // null (node 2 unreachable)
