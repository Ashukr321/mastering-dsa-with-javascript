// 10. What are the binary search tree

/**
 * Pattern Used: Binary Search Tree Property (Conceptual Model)
 * Why this pattern: Defines the core BST invariant - every left subtree holds values less than the node and every right subtree holds values greater - which is what enables O(log n) search/insert/delete on a balanced instance.
 *
 * Interview Scenario:
 * "A conceptual checkpoint before coding: 'what property must hold for a binary tree to be a valid BST, and why does that give us logarithmic search time?'"
 *
 * Example:
 *   Input:      8
 *              / \
 *             3   10
 *            / \    \
 *           1   6    14
 *   Output: Valid BST - every left descendant < node < every right descendant, for all nodes
 */

// Approach 1: Range-Bounded Check
// Time: O(n) | Space: O(h)
// Every node must lie strictly inside the (min, max) range set by its ancestors,
// which is exactly "left descendants < node < right descendants".
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function isBstDefinition(node, min = -Infinity, max = Infinity) {
  if (!node) return true;
  if (node.val <= min || node.val >= max) return false;
  return isBstDefinition(node.left, min, node.val) && isBstDefinition(node.right, node.val, max);
}

// The invariant is what makes search O(h): each comparison discards one subtree.
function bstContains(node, target) {
  while (node) {
    if (target === node.val) return true;
    node = target < node.val ? node.left : node.right;
  }
  return false;
}

const root = new TreeNode(
  8,
  new TreeNode(3, new TreeNode(1), new TreeNode(6)),
  new TreeNode(10, null, new TreeNode(14)),
);
console.log(isBstDefinition(root)); // true
console.log(bstContains(root, 6)); // true
console.log(bstContains(root, 7)); // false

const notBst = new TreeNode(8, new TreeNode(3, null, new TreeNode(9)), new TreeNode(10));
console.log(isBstDefinition(notBst)); // false (9 is in 8's left subtree)
