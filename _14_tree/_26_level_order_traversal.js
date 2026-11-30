// 26. Print the tree node data using level order traversal ( uses queue Ds) ?
// LeetCode: https://leetcode.com/problems/binary-tree-level-order-traversal/

/**
 * Pattern Used: BFS Level Order Traversal (Queue)
 * Why this pattern: Visits nodes level by level using a FIFO queue: dequeue a node, record its value, enqueue its children, repeating until the queue empties - the standard breadth-first approach to trees.
 *
 * Interview Scenario:
 * "One of the most-asked tree questions overall (LeetCode 102); interviewers use it to confirm candidates default to a queue for breadth-first problems instead of trying to force recursion."
 *
 * Example:
 *   Input:      3
 *              / \
 *             9  20
 *                /  \
 *               15   7
 *   Output: [[3], [9, 20], [15, 7]]
 */

// Approach 1: DFS With Depth
// Time: O(n) | Space: O(h)
// Pre-order DFS that drops each value into the bucket for its depth.
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function levelOrderDfs(root) {
  const levels = [];
  const visit = (node, depth) => {
    if (!node) return;
    (levels[depth] ??= []).push(node.val);
    visit(node.left, depth + 1);
    visit(node.right, depth + 1);
  };
  visit(root, 0);
  return levels;
}

const root = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));
console.log(levelOrderDfs(root)); // [[3], [9, 20], [15, 7]]

// Approach 2: BFS Queue
// Time: O(n) | Space: O(w)
function levelOrderBfs(root) {
  const levels = [];
  const queue = root ? [root] : [];
  let head = 0;
  while (head < queue.length) {
    const levelEnd = queue.length; // everything currently queued is one level
    const level = [];
    while (head < levelEnd) {
      const node = queue[head++];
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    levels.push(level);
  }
  return levels;
}

console.log(levelOrderBfs(root)); // [[3], [9, 20], [15, 7]]
console.log(levelOrderBfs(null)); // []
