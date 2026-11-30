// 15. Check the tree is bst or not invalid bst
// LeetCode: https://leetcode.com/problems/validate-binary-search-tree/

/**
 * Pattern Used: Binary Search Tree Property (Range-Bounded DFS Validation)
 * Why this pattern: Validates the BST invariant recursively by passing down a shrinking (min, max) bound for each subtree, catching violations a simple 'compare with immediate children only' check would miss.
 *
 * Interview Scenario:
 * "One of the most commonly asked tree questions (LeetCode 98) precisely because the naive local-comparison solution is wrong; interviewers use it to see if you catch the bug yourself."
 *
 * Example:
 *   Input:      5
 *              / \
 *             1   4
 *                / \
 *               3   6
 *   Output: false (node 4's left child 3 is less than 4 but the whole right subtree of 5 must be > 5, and 3 < 5 violates it)
 */

// Approach 1: In-order Traversal
// Time: O(n) | Space: O(h)
// A tree is a BST iff its in-order traversal is strictly increasing.
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function isValidBstInorder(root) {
  let prev = -Infinity;
  const stack = [];
  let node = root;
  while (node || stack.length) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    node = stack.pop();
    if (node.val <= prev) return false;
    prev = node.val;
    node = node.right;
  }
  return true;
}

const invalid = new TreeNode(5, new TreeNode(1), new TreeNode(4, new TreeNode(3), new TreeNode(6)));
const valid = new TreeNode(2, new TreeNode(1), new TreeNode(3));
console.log(isValidBstInorder(invalid)); // false
console.log(isValidBstInorder(valid)); // true

// Approach 2: Range-Bounded DFS
// Time: O(n) | Space: O(h)
function isValidBstRange(node, min = -Infinity, max = Infinity) {
  if (!node) return true;
  if (node.val <= min || node.val >= max) return false;
  return isValidBstRange(node.left, min, node.val) && isValidBstRange(node.right, node.val, max);
}

console.log(isValidBstRange(invalid)); // false
console.log(isValidBstRange(valid)); // true
// a parent-vs-child check would wrongly accept this: 6 > 3 locally, but 6 sits in 5's left subtree
const sneaky = new TreeNode(5, new TreeNode(3, null, new TreeNode(6)), new TreeNode(8));
console.log(isValidBstRange(sneaky)); // false
