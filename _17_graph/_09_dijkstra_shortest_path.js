// 9. Find The Shortest Path From A Source Node In A Weighted Graph With Non-Negative Edges

/**
 * Pattern Used: Dijkstra's Shortest Path
 * Why this pattern: Greedily picks the unvisited node with the smallest known
 * distance (via a min-heap/priority queue) and relaxes its neighbors, which
 * guarantees the shortest distance is finalized correctly as long as no edge
 * weight is negative.
 *
 * Interview Scenario:
 * "Given a weighted directed graph and a source node, find the shortest
 * distance from the source to every other node - the standard question for
 * network routing or minimum-delay signal propagation."
 *
 * Example:
 *   Input:  graph = { 0: [[1,4],[2,1]], 1: [[3,1]], 2: [[1,2],[3,5]], 3: [] }, source = 0
 *   Output: [0, 3, 1, 4] (shortest distance from node 0 to nodes 0,1,2,3)
 */

// Approach 1: Array Scan Dijkstra
// Time: O(V^2 + E) | Space: O(V)

function dijkstraArray(graph, source) {
  const V = Object.keys(graph).length;
  const dist = new Array(V).fill(Infinity);
  const done = new Array(V).fill(false);
  dist[source] = 0;
  for (let iter = 0; iter < V; iter++) {
    // Pick the closest unfinished node by linear scan.
    let u = -1;
    for (let i = 0; i < V; i++) if (!done[i] && (u === -1 || dist[i] < dist[u])) u = i;
    if (dist[u] === Infinity) break; // rest are unreachable
    done[u] = true;
    for (const [v, w] of graph[u]) if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
  }
  return dist;
}

console.log(dijkstraArray({ 0: [[1, 4], [2, 1]], 1: [[3, 1]], 2: [[1, 2], [3, 5]], 3: [] }, 0)); // [0, 3, 1, 4]

// Approach 2: Min-Heap Dijkstra
// Time: O((V + E) log V) | Space: O(V + E)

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

function dijkstraHeap(graph, source) {
  const V = Object.keys(graph).length;
  const dist = new Array(V).fill(Infinity);
  dist[source] = 0;
  const heap = new PairMinHeap();
  heap.push([0, source]);
  while (heap.size()) {
    const [d, u] = heap.pop();
    if (d > dist[u]) continue; // stale entry, a shorter path was already found
    for (const [v, w] of graph[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        heap.push([dist[v], v]);
      }
    }
  }
  return dist;
}

console.log(dijkstraHeap({ 0: [[1, 4], [2, 1]], 1: [[3, 1]], 2: [[1, 2], [3, 5]], 3: [] }, 0)); // [0, 3, 1, 4]
console.log(dijkstraHeap({ 0: [], 1: [] }, 0)); // [0, Infinity] (unreachable node)
