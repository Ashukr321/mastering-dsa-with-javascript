// 28. find the diameter of the binary tree
// LeetCode: https://leetcode.com/problems/diameter-of-binary-tree/

/**
 * Pattern Used: DFS Recursive Traversal (Height + Diameter Combined Recursion)
 * Why this pattern: Computes each node's height bottom-up while simultaneously tracking the best diameter seen so far as left height + right height, avoiding the O(n^2) trap of recomputing height separately at every node.
 *
 * Interview Scenario:
 * "LeetCode 543, a classic 'combine two recursions into one pass' question used to test if the candidate spots the naive O(n^2) solution's inefficiency and optimizes to O(n)."
 *
 * Example:
 *   Input:      1
 *              / \
 *             2   3
 *            /  \
 *           4    5
 *   Output: 3 (the longest path is 4-2-1-3 or 5-2-1-3, i.e. 3 edges)
 */

// Approach 1: Height At Every Node
// Time: O(n^2) worst case | Space: O(h)
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function heightNodes(node) {
  return node ? 1 + Math.max(heightNodes(node.left), heightNodes(node.right)) : 0;
}

// longest path through node = height(left) + height(right) edges
function diameterNaive(node) {
  if (!node) return 0;
  const through = heightNodes(node.left) + heightNodes(node.right);
  return Math.max(through, diameterNaive(node.left), diameterNaive(node.right));
}

const root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));
console.log(diameterNaive(root)); // 3
console.log(diameterNaive(null)); // 0

// Approach 2: Single-Pass DFS
// Time: O(n) | Space: O(h)
// Return height upward while updating the best diameter on the way.
function diameterOnePass(root) {
  let best = 0;
  const height = (node) => {
    if (!node) return 0;
    const left = height(node.left);
    const right = height(node.right);
    best = Math.max(best, left + right);
    return 1 + Math.max(left, right);
  };
  height(root);
  return best;
}

console.log(diameterOnePass(root)); // 3
console.log(diameterOnePass(new TreeNode(1))); // 0
