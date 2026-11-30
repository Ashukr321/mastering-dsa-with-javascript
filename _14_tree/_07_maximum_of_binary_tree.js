// 7. Maximum of the binary tree

/**
 * Pattern Used: DFS Recursive Traversal (Max Reduction)
 * Why this pattern: Finds the largest value by recursively reducing max(node.val, max(left), max(right)) over an unordered binary tree, since there is no BST property to prune the search.
 *
 * Interview Scenario:
 * "Interviewers use this to check candidates don't assume BST ordering when the prompt only says 'binary tree' - a classic trap that leads to wrong shortcut solutions."
 *
 * Example:
 *   Input:      5
 *              / \
 *             9   3
 *                /
 *               12
 *   Output: 12
 */

// Approach 1: Recursion
// Time: O(n) | Space: O(h)
// No BST ordering, so every node must be visited.
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function maxRecursive(node) {
  if (!node) return -Infinity;
  return Math.max(node.val, maxRecursive(node.left), maxRecursive(node.right));
}

const root = new TreeNode(5, new TreeNode(9), new TreeNode(3, new TreeNode(12)));
console.log(maxRecursive(root)); // 12
console.log(maxRecursive(null)); // -Infinity (empty tree)

// Approach 2: Iterative Stack
// Time: O(n) | Space: O(h)
function maxIterative(root) {
  let max = -Infinity;
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    max = Math.max(max, node.val);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  return max;
}

console.log(maxIterative(root)); // 12
