// 24. Print all the internal nodes of the tree ?

/**
 * Pattern Used: DFS Recursive Traversal (Node Classification Filter)
 * Why this pattern: Walks the tree recursively and collects a node only when it has at least one child, combining a standard DFS traversal with a filtering condition applied at each visit.
 *
 * Interview Scenario:
 * "Used to test whether a candidate can bolt a conditional filter onto a traversal template rather than needing an entirely new algorithm for every small variant of 'print nodes matching X'."
 *
 * Example:
 *   Input:      1
 *              / \
 *             2   3
 *            /
 *           4
 *   Output: [1, 2]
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

function internalNodesDfs(node, out = []) {
  if (!node) return out;
  if (node.left || node.right) out.push(node.val);
  internalNodesDfs(node.left, out);
  internalNodesDfs(node.right, out);
  return out;
}

const root = new TreeNode(1, new TreeNode(2, new TreeNode(4)), new TreeNode(3));
console.log(internalNodesDfs(root)); // [1, 2]
console.log(internalNodesDfs(null)); // []

// Approach 2: Level Order BFS
// Time: O(n) | Space: O(w)
function internalNodesBfs(root) {
  const out = [];
  const queue = root ? [root] : [];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    if (node.left || node.right) out.push(node.val);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return out;
}

console.log(internalNodesBfs(root)); // [1, 2]
