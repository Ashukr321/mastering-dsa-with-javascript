// 1. Represent A Graph Using An Adjacency List And An Adjacency Matrix

/**
 * Pattern Used: Graph Representation (Adjacency List & Adjacency Matrix)
 * Why this pattern: Most graph algorithms first need the raw edge data turned
 * into a structure that supports fast neighbor lookups; adjacency list gives
 * O(V+E) space for sparse graphs while adjacency matrix gives O(1) edge checks
 * at O(V^2) space for dense graphs.
 *
 * Interview Scenario:
 * "Given a list of edges for a graph with V vertices, build both an adjacency
 * list and an adjacency matrix representation, then discuss the space/time
 * trade-offs of each when the interviewer asks you to check if two nodes are
 * directly connected."
 *
 * Example:
 *   Input:  V = 4, edges = [[0,1],[0,2],[1,2],[2,3]]
 *   Output: adjacencyList = { 0: [1,2], 1: [0,2], 2: [0,1,3], 3: [2] }
 *           adjacencyMatrix = [[0,1,1,0],[1,0,1,0],[1,1,0,1],[0,0,1,0]]
 */

// Approach 1: Adjacency List
// Time: O(V + E) build, O(deg) edge check | Space: O(V + E)

function buildAdjacencyList(V, edges) {
  const adj = {};
  for (let v = 0; v < V; v++) adj[v] = [];
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u); // undirected
  }
  return adj;
}

const adjList = buildAdjacencyList(4, [[0, 1], [0, 2], [1, 2], [2, 3]]);
console.log(JSON.stringify(adjList)); // {"0":[1,2],"1":[0,2],"2":[0,1,3],"3":[2]}
console.log(adjList[0].includes(3)); // false

// Approach 2: Adjacency Matrix
// Time: O(V^2) build, O(1) edge check | Space: O(V^2)

function buildAdjacencyMatrix(V, edges) {
  const matrix = Array.from({ length: V }, () => new Array(V).fill(0));
  for (const [u, v] of edges) {
    matrix[u][v] = 1;
    matrix[v][u] = 1;
  }
  return matrix;
}

const adjMatrix = buildAdjacencyMatrix(4, [[0, 1], [0, 2], [1, 2], [2, 3]]);
console.log(JSON.stringify(adjMatrix)); // [[0,1,1,0],[1,0,1,0],[1,1,0,1],[0,0,1,0]]
console.log(adjMatrix[2][3] === 1); // true
