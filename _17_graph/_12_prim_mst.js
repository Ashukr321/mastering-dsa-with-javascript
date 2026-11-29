// 12. Build A Minimum Spanning Tree By Growing One Connected Tree From A Start Node

/**
 * Pattern Used: Prim's Minimum Spanning Tree
 * Why this pattern: Grows a single tree starting from an arbitrary node,
 * repeatedly adding the cheapest edge that connects a new vertex to the
 * already-built tree (via a min-heap), which suits dense graphs represented
 * with an adjacency matrix or list.
 *
 * Interview Scenario:
 * "Given a weighted undirected graph, find the minimum spanning tree cost
 * starting the growth from a single node - often contrasted with Kruskal's to
 * discuss when a tree-growing approach beats a global edge-sorting approach."
 *
 * Example:
 *   Input:  V = 4, edges = [[0,1,10],[0,2,6],[0,3,5],[1,3,15],[2,3,4]]
 *   Output: 19 (minimum spanning tree total weight)
 */

// Approach 1: Array Scan Prim
// Time: O(V^2 + E) | Space: O(V + E)

function primArray(V, edges) {
  const adj = Array.from({ length: V }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const key = new Array(V).fill(Infinity); // cheapest edge linking each node to the tree
  const inTree = new Array(V).fill(false);
  key[0] = 0;
  let total = 0;
  for (let iter = 0; iter < V; iter++) {
    let u = -1;
    for (let i = 0; i < V; i++) if (!inTree[i] && (u === -1 || key[i] < key[u])) u = i;
    if (key[u] === Infinity) return null; // disconnected
    inTree[u] = true;
    total += key[u];
    for (const [v, w] of adj[u]) if (!inTree[v] && w < key[v]) key[v] = w;
  }
  return total;
}

console.log(primArray(4, [[0, 1, 10], [0, 2, 6], [0, 3, 5], [1, 3, 15], [2, 3, 4]])); // 19

// Approach 2: Min-Heap Prim
// Time: O(E log E) | Space: O(V + E)

class PairMinHeap {
  constructor() {
    this.h = [];
  }

  size() {
    return this.h.length;
  }

  push(pair) {
    const h = this.h;
    h.push(pair);
    let i = h.length - 1;
    while (i > 0 && h[(i - 1) >> 1][0] > h[i][0]) {
      const p = (i - 1) >> 1;
      [h[p], h[i]] = [h[i], h[p]];
      i = p;
    }
  }

  pop() {
    const h = this.h;
    const top = h[0];
    const last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        let s = i;
        if (l < h.length && h[l][0] < h[s][0]) s = l;
        if (r < h.length && h[r][0] < h[s][0]) s = r;
        if (s === i) break;
        [h[s], h[i]] = [h[i], h[s]];
        i = s;
      }
    }
    return top;
  }
}

function primHeap(V, edges) {
  if (V === 0) return 0;
  const adj = Array.from({ length: V }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const inTree = new Array(V).fill(false);
  const heap = new PairMinHeap();
  heap.push([0, 0]); // [weight, node], grow from node 0
  let total = 0;
  let count = 0;
  while (heap.size() && count < V) {
    const [w, u] = heap.pop();
    if (inTree[u]) continue;
    inTree[u] = true;
    total += w;
    count++;
    for (const [v, wv] of adj[u]) if (!inTree[v]) heap.push([wv, v]);
  }
  return count === V ? total : null;
}

console.log(primHeap(4, [[0, 1, 10], [0, 2, 6], [0, 3, 5], [1, 3, 15], [2, 3, 4]])); // 19
console.log(primHeap(3, [[0, 1, 1]])); // null (disconnected)
