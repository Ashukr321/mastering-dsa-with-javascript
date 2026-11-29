// 13. Create A Deep Copy Of A Connected Undirected Graph

/**
 * Pattern Used: DFS on Graph (with a Visited Hash Map)
 * Why this pattern: A hash map from original node to its clone lets DFS (or
 * BFS) traverse the graph once while both creating new node copies and
 * correctly wiring up neighbor references, even across cycles.
 *
 * Interview Scenario:
 * "Given a reference to a node in a connected undirected graph, return a deep
 * copy (clone) of the entire graph - tests whether you can traverse and
 * rebuild a graph structure without infinite looping on cycles."
 *
 * Example:
 *   Input:  graph = { 1: [2,4], 2: [1,3], 3: [2,4], 4: [1,3] }, start = 1
 *   Output: a fully cloned graph with the same structure but new node objects
 */

// Approach 1: DFS with Hash Map
// Time: O(V + E) | Space: O(V)

class GraphNode {
  constructor(val, neighbors = []) {
    this.val = val;
    this.neighbors = neighbors;
  }
}

// Builds linked GraphNode objects from an adjacency object and returns the start node.
function buildGraph(adj, start) {
  const nodes = new Map();
  for (const key of Object.keys(adj)) nodes.set(Number(key), new GraphNode(Number(key)));
  for (const [key, list] of Object.entries(adj)) {
    nodes.get(Number(key)).neighbors = list.map((v) => nodes.get(v));
  }
  return nodes.get(start) ?? null;
}

// Converts a graph back to an adjacency object (by BFS) for printing.
function graphToAdj(start) {
  const adj = {};
  if (!start) return adj;
  const seen = new Set([start]);
  const queue = [start];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    adj[node.val] = node.neighbors.map((n) => n.val);
    for (const n of node.neighbors) {
      if (!seen.has(n)) {
        seen.add(n);
        queue.push(n);
      }
    }
  }
  return adj;
}

function cloneGraphDFS(node) {
  const copies = new Map(); // original -> clone; also stops infinite loops on cycles
  const clone = (orig) => {
    if (copies.has(orig)) return copies.get(orig);
    const copy = new GraphNode(orig.val);
    copies.set(orig, copy); // register before recursing
    copy.neighbors = orig.neighbors.map(clone);
    return copy;
  };
  return node ? clone(node) : null;
}

const original = buildGraph({ 1: [2, 4], 2: [1, 3], 3: [2, 4], 4: [1, 3] }, 1);
const cloned = cloneGraphDFS(original);
console.log(JSON.stringify(graphToAdj(cloned))); // {"1":[2,4],"2":[1,3],"3":[2,4],"4":[1,3]}
console.log(cloned !== original); // true (new node objects)

// Approach 2: BFS with Hash Map
// Time: O(V + E) | Space: O(V)

function cloneGraphBFS(node) {
  if (!node) return null;
  const copies = new Map([[node, new GraphNode(node.val)]]);
  const queue = [node];
  for (let i = 0; i < queue.length; i++) {
    const orig = queue[i];
    for (const nb of orig.neighbors) {
      if (!copies.has(nb)) {
        copies.set(nb, new GraphNode(nb.val));
        queue.push(nb);
      }
      copies.get(orig).neighbors.push(copies.get(nb));
    }
  }
  return copies.get(node);
}

const clonedBFS = cloneGraphBFS(original);
console.log(JSON.stringify(graphToAdj(clonedBFS))); // {"1":[2,4],"2":[1,3],"3":[2,4],"4":[1,3]}
console.log(clonedBFS !== original, cloneGraphBFS(null)); // true null
