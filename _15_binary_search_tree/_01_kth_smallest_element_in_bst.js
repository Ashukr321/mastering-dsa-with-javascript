// 1. Find the Kth Smallest Element in a Binary Search Tree

/**
 * Pattern Used: BST Inorder Traversal Property
 * Why this pattern: An inorder traversal of a BST visits nodes in strictly
 * ascending sorted order, so counting nodes as they are visited lets you stop
 * exactly at the kth visit without sorting anything externally.
 *
 * Interview Scenario:
 * "A common BST follow-up to validate BST: given the root of a BST and an
 * integer k, return the kth smallest value in the tree. Be ready to discuss
 * how you'd optimize for repeated queries by augmenting nodes with subtree
 * counts."
 *
 * Example:
 *   Input:  root = [5,3,6,2,4,null,null,1], k = 3
 *   Output: 3
 */

// Approach 1: Inorder to Array
// Time: O(n) | Space: O(n)

class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// Builds a tree from a LeetCode-style level-order array (null = missing child).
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

function kthSmallestArray(root, k) {
  const sorted = [];
  const inorder = (node) => {
    if (!node) return;
    inorder(node.left);
    sorted.push(node.val);
    inorder(node.right);
  };
  inorder(root);
  return k >= 1 && k <= sorted.length ? sorted[k - 1] : null;
}

console.log(kthSmallestArray(buildTree([5, 3, 6, 2, 4, null, null, 1]), 3)); // 3

// Approach 2: Iterative Inorder
// Time: O(h + k) | Space: O(h)

// Stops as soon as the kth node is popped, no full traversal needed.
function kthSmallestIterative(root, k) {
  const stack = [];
  let node = root;
  while (node || stack.length) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    node = stack.pop();
    if (--k === 0) return node.val;
    node = node.right;
  }
  return null;
}

console.log(kthSmallestIterative(buildTree([5, 3, 6, 2, 4, null, null, 1]), 3)); // 3
