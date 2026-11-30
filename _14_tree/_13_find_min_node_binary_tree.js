// 13. Find the min node of the binary tree

/**
 * Pattern Used: BST Leftmost-Node Traversal (Min via Structure)
 * Why this pattern: On an ordered tree, the minimum value always lives at the leftmost node, so the search follows left pointers until hitting null instead of comparing every node's value.
 *
 * Interview Scenario:
 * "Frequently asked as a precursor to BST deletion, since removing a node with two children requires finding the in-order successor via this exact leftmost-descent technique."
 *
 * Example:
 *   Input:      8
 *              / \
 *             3   10
 *            /
 *           1
 *   Output: 1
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

function minNodeTraversal(node) {
  if (!node) return null;
  let best = node;
  for (const child of [minNodeTraversal(node.left), minNodeTraversal(node.right)]) {
    if (child && child.val < best.val) best = child;
  }
  return best;
}

const root = new TreeNode(8, new TreeNode(3, new TreeNode(1)), new TreeNode(10));
console.log(minNodeTraversal(root).val); // 1

// Approach 2: Leftmost Descent
// Time: O(h) | Space: O(1)
function minNodeBst(root) {
  if (!root) return null;
  let node = root;
  while (node.left) node = node.left;
  return node;
}

console.log(minNodeBst(root).val); // 1
console.log(minNodeBst(null)); // null
