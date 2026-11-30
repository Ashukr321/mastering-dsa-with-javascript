// 3. Find the Lowest Common Ancestor of Two Nodes in a BST

/**
 * Pattern Used: BST Ordering Property Walk (Single-Pass Divergence Point)
 * Why this pattern: Because every node's left subtree is smaller and right
 * subtree is larger, you can walk down from the root and the first node where
 * the two target values fall on different sides (or match the node) is
 * guaranteed to be their lowest common ancestor, avoiding a full binary-tree
 * LCA search.
 *
 * Interview Scenario:
 * "Asked to test whether you'll blindly reuse the generic binary tree LCA
 * algorithm or notice the BST property lets you solve it in O(h) time with no
 * extra recursion into both subtrees: given a BST and two node values, find
 * their lowest common ancestor."
 *
 * Example:
 *   Input:  root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8
 *   Output: 6
 */

// Approach 1: Recursive BST Walk
// Time: O(h) | Space: O(h)

class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function buildTree(values) {
  if (!values.length || values[0] === null) return null;
  const root = new TreeNode(values[0]);
  const queue = [root];
  let i = 1;
  while (i < values.length) {
    const node = queue.shift();
    if (i < values.length && values[i] !== null) queue.push((node.left = new TreeNode(values[i])));
    i++;
    if (i < values.length && values[i] !== null) queue.push((node.right = new TreeNode(values[i])));
    i++;
  }
  return root;
}

function lcaRecursive(root, p, q) {
  if (!root) return null;
  if (p < root.val && q < root.val) return lcaRecursive(root.left, p, q);
  if (p > root.val && q > root.val) return lcaRecursive(root.right, p, q);
  return root;
}

console.log(lcaRecursive(buildTree([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5]), 2, 8).val); // 6

// Approach 2: Iterative BST Walk
// Time: O(h) | Space: O(1)

function lcaIterative(root, p, q) {
  let node = root;
  while (node) {
    if (p < node.val && q < node.val) node = node.left;
    else if (p > node.val && q > node.val) node = node.right;
    else return node; // values split here (or one equals node)
  }
  return null;
}

const lcaRoot = buildTree([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5]);
console.log(lcaIterative(lcaRoot, 2, 8).val); // 6
console.log(lcaIterative(lcaRoot, 2, 4).val); // 2
