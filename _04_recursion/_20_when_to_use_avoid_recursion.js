// 20. When to use recursion when to avoid to use recursion
/**
 * Pattern Used: Conceptual Notes (Theory) - Trade-off Analysis
 * Why this pattern: This file discusses trade-offs (readability vs. stack depth, call overhead, tail-call optimization support) instead of implementing an algorithm, so it documents decision criteria rather than a coding pattern.
 *
 * Interview Scenario:
 * "A common senior-level interview discussion question: 'When would you avoid recursion in production code, and how would you convert a recursive solution to an iterative one to avoid stack overflow?'"
 *
 * Example:
 *   Input:  Scenario: deeply nested recursion on large input (e.g. n = 10^6)
 *   Output: Explanation of stack overflow risk and iterative/tail-call alternatives
 */

// Approach 1: Recursion vs Iteration
// Time: O(n) both | Space: O(n) recursive call stack vs O(1) iterative
// Use recursion for naturally recursive data with shallow depth (trees, divide and conquer).
// Avoid it when depth grows with input size (n = 10^6): each call takes a stack frame and
// V8 has no tail-call optimization, so even tail-recursive code overflows.
function sumRecursive(n) {
  return n <= 0 ? 0 : n + sumRecursive(n - 1);
}

function sumIterative(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) total += i;
  return total;
}

// Generic fix: replace the call stack with an explicit stack (here, DFS over a deep chain).
function depthIterative(root) {
  let max = 0;
  const stack = root ? [[root, 1]] : [];
  while (stack.length) {
    const [node, d] = stack.pop();
    max = Math.max(max, d);
    for (const child of node.children) stack.push([child, d + 1]);
  }
  return max;
}

const n = 1e6;
try {
  console.log(sumRecursive(n));
} catch (e) {
  console.log('Recursive:', e.constructor.name); // RangeError (Maximum call stack size exceeded)
}
console.log('Iterative:', sumIterative(n)); // 500000500000

let deep = { children: [] };
const chainRoot = deep;
for (let i = 1; i < 1e5; i++) {
  const next = { children: [] };
  deep.children.push(next);
  deep = next;
}
console.log('Depth via explicit stack:', depthIterative(chainRoot)); // 100000
