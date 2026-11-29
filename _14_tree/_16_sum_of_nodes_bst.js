// 16. Calculate the sum of node of the binary search tree

/**
 * Pattern Used: DFS Recursive Traversal (Sum Aggregation)
 * Why this pattern: Sums all node values via node.val + sum(left) + sum(right), the same aggregation template used for size/height but reducing with addition instead of count or max/min.
 *
 * Interview Scenario:
 * "Used to check if candidates can generalize a single recursive aggregation pattern across count, sum, max, min, and height questions instead of treating each as unrelated."
 *
 * Example:
 *   Input:      4
 *              / \
 *             2   7
 *            /
 *           1
 *   Output: 14
 */

// Approach 1: Recursion
// Time: O(n) | Space: O(h)
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function sumRecursive(node) {
  return node ? node.val + sumRecursive(node.left) + sumRecursive(node.right) : 0;
}

const root = new TreeNode(4, new TreeNode(2, new TreeNode(1)), new TreeNode(7));
console.log(sumRecursive(root)); // 14
console.log(sumRecursive(null)); // 0

// Approach 2: Iterative Stack
// Time: O(n) | Space: O(h)
function sumIterative(root) {
  let sum = 0;
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    sum += node.val;
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  return sum;
}

console.log(sumIterative(root)); // 14
