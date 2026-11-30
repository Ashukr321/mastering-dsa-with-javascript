// 3. Tree traversal preorder, postOrder, inorder
// LeetCode: https://leetcode.com/problems/binary-tree-preorder-traversal/
// LeetCode: https://leetcode.com/problems/binary-tree-inorder-traversal/
// LeetCode: https://leetcode.com/problems/binary-tree-postorder-traversal/

/**
 * Pattern Used: DFS Recursive Traversal (Pre-order / In-order / Post-order)
 * Why this pattern: Each traversal is a depth-first walk that differs only in when the current node's value is visited relative to its left and right subtree recursive calls, which is the canonical way to linearize a tree.
 *
 * Interview Scenario:
 * "Nearly universal warm-up question at FAANG-style onsites: 'print the tree in in-order/pre-order/post-order' to check you understand recursion order and can adapt it to iterative stack-based versions on request."
 *
 * Example:
 *   Input:      1
 *              / \
 *             2   3
 *            /
 *           4
 *   Output: Pre-order: [1,2,4,3]  In-order: [4,2,1,3]  Post-order: [4,2,3,1]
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

function preorderRecursive(node, out = []) {
  if (!node) return out;
  out.push(node.val);
  preorderRecursive(node.left, out);
  preorderRecursive(node.right, out);
  return out;
}

function inorderRecursive(node, out = []) {
  if (!node) return out;
  inorderRecursive(node.left, out);
  out.push(node.val);
  inorderRecursive(node.right, out);
  return out;
}

function postorderRecursive(node, out = []) {
  if (!node) return out;
  postorderRecursive(node.left, out);
  postorderRecursive(node.right, out);
  out.push(node.val);
  return out;
}

const root = new TreeNode(1, new TreeNode(2, new TreeNode(4)), new TreeNode(3));
console.log(preorderRecursive(root)); // [1, 2, 4, 3]
console.log(inorderRecursive(root)); // [4, 2, 1, 3]
console.log(postorderRecursive(root)); // [4, 2, 3, 1]

// Approach 2: Iterative Stack
// Time: O(n) | Space: O(h)
function preorderIterative(root) {
  const out = [];
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    out.push(node.val);
    if (node.right) stack.push(node.right); // right first so left is processed first
    if (node.left) stack.push(node.left);
  }
  return out;
}

function inorderIterative(root) {
  const out = [];
  const stack = [];
  let node = root;
  while (node || stack.length) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    node = stack.pop();
    out.push(node.val);
    node = node.right;
  }
  return out;
}

// root-right-left preorder, reversed, is left-right-root postorder
function postorderIterative(root) {
  const out = [];
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    out.push(node.val);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  return out.reverse();
}

console.log(preorderIterative(root)); // [1, 2, 4, 3]
console.log(inorderIterative(root)); // [4, 2, 1, 3]
console.log(postorderIterative(root)); // [4, 2, 3, 1]
console.log(inorderIterative(null)); // []
