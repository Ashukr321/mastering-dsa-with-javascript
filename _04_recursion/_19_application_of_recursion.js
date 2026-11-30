// 19. Application of recursion make
/**
 * Pattern Used: Conceptual Notes (Theory) - Survey of Recursive Applications
 * Why this pattern: This file catalogs where recursion shows up in practice (tree/graph traversal, divide and conquer, backtracking, parsing) rather than solving one specific coding problem, so the 'pattern' is really a map of patterns.
 *
 * Interview Scenario:
 * "Interviewers often ask a conceptual question like 'where have you actually used recursion outside of textbook problems?' to gauge real-world understanding beyond rote factorial/Fibonacci answers."
 *
 * Example:
 *   Input:  Topics: tree traversal, DFS, divide & conquer, backtracking, parsers
 *   Output: A short list/explanation of real-world recursive use cases
 */

// Approach 1: Recursive Use Cases
// Time: O(n) each, n = total nodes/elements | Space: O(depth)
// Recursion fits whenever the data is self-similar: nested arrays, trees, folders, JSON.

// 1. Flatten arbitrarily nested arrays.
function flattenDeep(arr) {
  return arr.reduce((acc, x) => acc.concat(Array.isArray(x) ? flattenDeep(x) : x), []);
}

// 2. Tree DFS: total size of a folder tree.
function folderSize(node) {
  return (node.size || 0) + (node.children || []).reduce((s, c) => s + folderSize(c), 0);
}

// 3. Divide and conquer: max of an array by splitting it in halves.
function maxDivide(arr, lo = 0, hi = arr.length - 1) {
  if (lo === hi) return arr[lo];
  const mid = Math.floor((lo + hi) / 2);
  return Math.max(maxDivide(arr, lo, mid), maxDivide(arr, mid + 1, hi));
}

// 4. Backtracking: all subsets.
function subsets(nums, i = 0, curr = [], out = []) {
  if (i === nums.length) {
    out.push([...curr]);
    return out;
  }
  curr.push(nums[i]);
  subsets(nums, i + 1, curr, out);
  curr.pop();
  subsets(nums, i + 1, curr, out);
  return out;
}

// 5. Parsing: evaluate a nested expression tree.
function evaluate(expr) {
  if (typeof expr === 'number') return expr;
  const [op, a, b] = expr;
  const x = evaluate(a);
  const y = evaluate(b);
  return op === '+' ? x + y : op === '-' ? x - y : op === '*' ? x * y : x / y;
}

console.log(flattenDeep([1, [2, [3, [4]], 5]])); // [1, 2, 3, 4, 5]
console.log(folderSize({ size: 1, children: [{ size: 2 }, { size: 3, children: [{ size: 4 }] }] })); // 10
console.log(maxDivide([3, 7, 2, 9, 4])); // 9
console.log(subsets([1, 2]).map((s) => '[' + s.join(',') + ']').join(' ')); // [1,2] [1] [2] []
console.log(evaluate(['*', ['+', 2, 3], 4])); // 20
