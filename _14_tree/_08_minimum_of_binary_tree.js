// 8. Minimum of the binary tree

/**
 * Pattern Used: DFS Recursive Traversal (Min Reduction)
 * Why this pattern: Mirrors the maximum-finding logic but reduces to the smallest value across all nodes, again requiring a full traversal since the tree is not assumed to be ordered.
 *
 * Interview Scenario:
 * "Paired with the maximum question in interviews to see if the candidate recognizes the symmetry and reuses the same recursive skeleton instead of rewriting logic from scratch."
 *
 * Example:
 *   Input:      5
 *              / \
 *             9   3
 *                /
 *               12
 *   Output: 3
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

function minRecursive(node) {
  if (!node) return Infinity;
  return Math.min(node.val, minRecursive(node.left), minRecursive(node.right));
}

const root = new TreeNode(5, new TreeNode(9), new TreeNode(3, new TreeNode(12)));
console.log(minRecursive(root)); // 3
console.log(minRecursive(null)); // Infinity (empty tree)

// Approach 2: Iterative Stack
// Time: O(n) | Space: O(h)
function minIterative(root) {
  let min = Infinity;
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    min = Math.min(min, node.val);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  return min;
}

console.log(minIterative(root)); // 3
