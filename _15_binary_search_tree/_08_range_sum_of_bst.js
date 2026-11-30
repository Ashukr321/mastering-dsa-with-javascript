// 8. Sum the Values of All BST Nodes Within a Given Range [low, high]

/**
 * Pattern Used: BST Pruned Traversal (Skip Subtrees Outside the Range)
 * Why this pattern: The BST ordering property lets you prune entire subtrees
 * that cannot contain values in [low, high] - skip the left child when the
 * current value is below low, skip the right child when it's above high -
 * avoiding a full O(n) visit of every node.
 *
 * Interview Scenario:
 * "Tests whether you'll just do a plain traversal or actually exploit the BST
 * structure to prune: given the root of a BST and a range [low, high], return
 * the sum of all node values that fall within that range."
 *
 * Example:
 *   Input:  root = [10,5,15,3,7,null,18], low = 7, high = 15
 *   Output: 32  (7 + 10 + 15)
 */

// Approach 1: Full Traversal
// Time: O(n) | Space: O(h)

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

function rangeSumFull(root, low, high) {
  if (!root) return 0;
  const self = root.val >= low && root.val <= high ? root.val : 0;
  return self + rangeSumFull(root.left, low, high) + rangeSumFull(root.right, low, high);
}

console.log(rangeSumFull(buildTree([10, 5, 15, 3, 7, null, 18]), 7, 15)); // 32

// Approach 2: Pruned Traversal
// Time: O(h + m), m = nodes in range | Space: O(h)

function rangeSumPruned(root, low, high) {
  if (!root) return 0;
  if (root.val < low) return rangeSumPruned(root.right, low, high);
  if (root.val > high) return rangeSumPruned(root.left, low, high);
  return root.val + rangeSumPruned(root.left, low, high) + rangeSumPruned(root.right, low, high);
}

console.log(rangeSumPruned(buildTree([10, 5, 15, 3, 7, null, 18]), 7, 15)); // 32
