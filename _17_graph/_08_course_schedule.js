// 8. Determine If All Courses Can Be Finished Given Their Prerequisites

/**
 * Pattern Used: Topological Sort / DFS on Graph (Cycle Detection)
 * Why this pattern: Courses can only all be completed if their prerequisite
 * graph has no cycle, so the problem reduces to directed-cycle detection or
 * successfully producing a topological order covering every course.
 *
 * Interview Scenario:
 * "Given numCourses and a list of prerequisite pairs [course, prerequisite],
 * determine whether it is possible to finish all courses without running into
 * a circular dependency."
 *
 * Example:
 *   Input:  numCourses = 2, prerequisites = [[1,0]]
 *   Output: true (take course 0, then course 1)
 */

// Approach 1: DFS Cycle Detection
// Time: O(V + E) | Space: O(V + E)

function canFinishDFS(numCourses, prerequisites) {
  const adj = Array.from({ length: numCourses }, () => []);
  for (const [course, pre] of prerequisites) adj[pre].push(course);
  const state = new Array(numCourses).fill(0); // 0 = new, 1 = on path, 2 = done
  const hasCycle = (u) => {
    if (state[u] === 1) return true;
    if (state[u] === 2) return false;
    state[u] = 1;
    for (const v of adj[u]) if (hasCycle(v)) return true;
    state[u] = 2;
    return false;
  };
  for (let u = 0; u < numCourses; u++) if (hasCycle(u)) return false;
  return true;
}

console.log(canFinishDFS(2, [[1, 0]])); // true
console.log(canFinishDFS(2, [[1, 0], [0, 1]])); // false

// Approach 2: Kahn's Topological Sort
// Time: O(V + E) | Space: O(V + E)

function canFinishKahn(numCourses, prerequisites) {
  const adj = Array.from({ length: numCourses }, () => []);
  const inDegree = new Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    adj[pre].push(course);
    inDegree[course]++;
  }
  const queue = [];
  for (let u = 0; u < numCourses; u++) if (inDegree[u] === 0) queue.push(u);
  let taken = 0;
  while (queue.length) {
    const u = queue.pop();
    taken++;
    for (const v of adj[u]) if (--inDegree[v] === 0) queue.push(v);
  }
  return taken === numCourses;
}

console.log(canFinishKahn(2, [[1, 0]])); // true
console.log(canFinishKahn(2, [[1, 0], [0, 1]])); // false
