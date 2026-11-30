// 12. Search in the binary search tree
// LeetCode: https://leetcode.com/problems/search-in-a-binary-search-tree/

/**
 * Pattern Used: Binary Search Tree Property (Ordered Search / Elimination)
 * Why this pattern: Exploits the BST ordering to discard an entire subtree at every step (go left if target is smaller, right if larger), giving O(log n) average search versus O(n) in an unordered tree.
 *
 * Interview Scenario:
 * "Classic 'binary search on a tree' question (LeetCode 700) used to test if the candidate connects binary search array logic to tree structures."
 *
 * Example:
 *   Input:  BST: [4,2,7,1,3]; search(2)
 *   Output: {val: 2, left: {val:1}, right: {val:3}}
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

function searchBstRecursive(root, val) {
  if (!root || root.val === val) return root;
  return val < root.val ? searchBstRecursive(root.left, val) : searchBstRecursive(root.right, val);
}

const root = new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)), new TreeNode(7));
console.log(JSON.stringify(searchBstRecursive(root, 2)));
// {"val":2,"left":{"val":1,"left":null,"right":null},"right":{"val":3,"left":null,"right":null}}
console.log(searchBstRecursive(root, 5)); // null

// Approach 2: Iterative
// Time: O(h) | Space: O(1)
function searchBstIterative(root, val) {
  let node = root;
  while (node && node.val !== val) {
    node = val < node.val ? node.left : node.right;
  }
  return node;
}

console.log(JSON.stringify(searchBstIterative(root, 2)));
// {"val":2,"left":{"val":1,"left":null,"right":null},"right":{"val":3,"left":null,"right":null}}
console.log(searchBstIterative(root, 5)); // null
