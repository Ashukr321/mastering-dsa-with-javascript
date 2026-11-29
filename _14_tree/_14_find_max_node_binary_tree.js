// 14. Find the maximum of the binary tree

/**
 * Pattern Used: BST Rightmost-Node Traversal (Max via Structure)
 * Why this pattern: Mirrors the minimum search by following right pointers to the end, relying on the BST property that the largest value is always the rightmost node.
 *
 * Interview Scenario:
 * "Paired with min-node search in interviews to test if candidates see it as O(h) descent rather than an O(n) full-tree scan."
 *
 * Example:
 *   Input:      8
 *              / \
 *             3   10
 *                  \
 *                   14
 *   Output: 14
 */

// Approach 1: Full Traversal
// Time: O(n) | Space: O(h)
// Works on any binary tree, but ignores the BST ordering.
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function maxNodeTraversal(node) {
  if (!node) return null;
  let best = node;
  for (const child of [maxNodeTraversal(node.left), maxNodeTraversal(node.right)]) {
    if (child && child.val > best.val) best = child;
  }
  return best;
}

const root = new TreeNode(8, new TreeNode(3), new TreeNode(10, null, new TreeNode(14)));
console.log(maxNodeTraversal(root).val); // 14

// Approach 2: Rightmost Descent
// Time: O(h) | Space: O(1)
function maxNodeBst(root) {
  if (!root) return null;
  let node = root;
  while (node.right) node = node.right;
  return node;
}

console.log(maxNodeBst(root).val); // 14
console.log(maxNodeBst(null)); // null
