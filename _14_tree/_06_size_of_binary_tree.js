// 6. Calculate the size of the binary tree

/**
 * Pattern Used: DFS Recursive Traversal (Count Aggregation)
 * Why this pattern: Counts nodes by recursively summing 1 + size(left) + size(right), the standard divide-and-conquer template for aggregating a value across an entire tree.
 *
 * Interview Scenario:
 * "A frequent 'can you write recursion from scratch' filter question, often followed by 'now do it iteratively with a stack/queue' to test flexibility beyond the recursive base case."
 *
 * Example:
 *   Input:      1
 *              / \
 *             2   3
 *            /
 *           4
 *   Output: 4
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

function sizeRecursive(node) {
  return node ? 1 + sizeRecursive(node.left) + sizeRecursive(node.right) : 0;
}

const root = new TreeNode(1, new TreeNode(2, new TreeNode(4)), new TreeNode(3));
console.log(sizeRecursive(root)); // 4
console.log(sizeRecursive(null)); // 0

// Approach 2: Iterative BFS
// Time: O(n) | Space: O(w) where w = max width
function sizeIterative(root) {
  if (!root) return 0;
  const queue = [root];
  let head = 0;
  while (head < queue.length) {
    const node = queue[head++];
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return queue.length; // every node was enqueued exactly once
}

console.log(sizeIterative(root)); // 4
console.log(sizeIterative(null)); // 0
