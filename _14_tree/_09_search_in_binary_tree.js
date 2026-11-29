// 9. Search in the binary tree

/**
 * Pattern Used: DFS Recursive Traversal (Unordered Linear Search)
 * Why this pattern: Since a plain binary tree has no ordering guarantee, finding a target requires visiting every node in the worst case, typically via recursive pre-order DFS with early return on match.
 *
 * Interview Scenario:
 * "Often asked right before the BST-search variant so the interviewer can contrast O(n) unordered search with O(log n) ordered search and see if the candidate articulates the difference."
 *
 * Example:
 *   Input:      5
 *              / \
 *             9   3
 *                /
 *               12   ; search(7)
 *   Output: false (7 not found; would require visiting all 4 nodes to confirm)
 */

// Approach 1: Recursive DFS
// Time: O(n) | Space: O(h)
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function searchRecursive(node, target) {
  if (!node) return false;
  if (node.val === target) return true;
  // || short-circuits: the right subtree is skipped once the left finds it
  return searchRecursive(node.left, target) || searchRecursive(node.right, target);
}

const root = new TreeNode(5, new TreeNode(9), new TreeNode(3, new TreeNode(12)));
console.log(searchRecursive(root, 7)); // false
console.log(searchRecursive(root, 12)); // true

// Approach 2: Iterative BFS
// Time: O(n) | Space: O(w)
function searchBfs(root, target) {
  const queue = root ? [root] : [];
  let head = 0;
  while (head < queue.length) {
    const node = queue[head++];
    if (node.val === target) return true;
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return false;
}

console.log(searchBfs(root, 7)); // false
console.log(searchBfs(root, 12)); // true
