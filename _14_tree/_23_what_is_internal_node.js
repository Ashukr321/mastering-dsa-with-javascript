// 23. What is the internal nodes in the tree ?

/**
 * Pattern Used: Tree Node Classification (Internal vs Leaf Nodes)
 * Why this pattern: Defines internal nodes as any node with at least one child, as opposed to leaf nodes with none - a classification that later traversal-based questions (like printing only internal nodes) depend on.
 *
 * Interview Scenario:
 * "A quick definitional check interviewers use before asking a filtering traversal question, to make sure the candidate won't confuse 'internal' with 'root'."
 *
 * Example:
 *   Input:      1
 *              / \
 *             2   3
 *            /
 *           4
 *   Output: Internal nodes = {1, 2}; leaf nodes = {4, 3}
 */

// Approach 1: Classify Every Node
// Time: O(n) | Space: O(h)
// Internal = has at least one child (the root counts if it has children); leaf = no children.
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function classifyNodes(root) {
  const result = { internal: [], leaves: [] };
  const visit = (node) => {
    if (!node) return;
    if (node.left || node.right) result.internal.push(node.val);
    else result.leaves.push(node.val);
    visit(node.left);
    visit(node.right);
  };
  visit(root);
  return result;
}

const root = new TreeNode(1, new TreeNode(2, new TreeNode(4)), new TreeNode(3));
console.log(classifyNodes(root)); // { internal: [1, 2], leaves: [4, 3] }
console.log(classifyNodes(new TreeNode(7))); // { internal: [], leaves: [7] } (a lone root is a leaf)
