// 11. Insertion of the node in the binary search tree
// LeetCode: https://leetcode.com/problems/insert-into-a-binary-search-tree/

/**
 * Pattern Used: Binary Search Tree Property (Ordered Insertion)
 * Why this pattern: Uses the BST invariant to decide at each step whether to recurse left or right, then attaches the new node at the first null slot found, keeping the ordering property intact.
 *
 * Interview Scenario:
 * "LeetCode 701-style question asked to confirm candidates can navigate a BST by comparison instead of scanning every node like in a plain binary tree."
 *
 * Example:
 *   Input:  BST: [4,2,7,1,3]; insert(5)
 *   Output: [4,2,7,1,3,5]  (5 attached as the left child of 7)
 */

// Approach 1: Recursion
// Time: O(h) | Space: O(h)
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function insertIntoBstRecursive(root, val) {
  if (!root) return new TreeNode(val);
  if (val < root.val) root.left = insertIntoBstRecursive(root.left, val);
  else root.right = insertIntoBstRecursive(root.right, val);
  return root;
}

// level-order array (null for missing children) for printing
function toLevelOrder(root) {
  const out = [];
  const queue = [root];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

function buildSampleBst() {
  return new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)), new TreeNode(7));
}

console.log(toLevelOrder(insertIntoBstRecursive(buildSampleBst(), 5))); // [4, 2, 7, 1, 3, 5]
console.log(toLevelOrder(insertIntoBstRecursive(null, 5))); // [5]

// Approach 2: Iterative
// Time: O(h) | Space: O(1)
function insertIntoBstIterative(root, val) {
  const node = new TreeNode(val);
  if (!root) return node;
  let current = root;
  while (true) {
    if (val < current.val) {
      if (!current.left) {
        current.left = node;
        break;
      }
      current = current.left;
    } else {
      if (!current.right) {
        current.right = node;
        break;
      }
      current = current.right;
    }
  }
  return root;
}

console.log(toLevelOrder(insertIntoBstIterative(buildSampleBst(), 5))); // [4, 2, 7, 1, 3, 5]
