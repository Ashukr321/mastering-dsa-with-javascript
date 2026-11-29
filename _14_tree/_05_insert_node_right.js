// 5. Insert the node at the right of the tree

/**
 * Pattern Used: Recursive Tree Construction (Manual Node Linking)
 * Why this pattern: Mirrors left-insertion but wires the new node onto the right pointer, reinforcing that binary tree shape is fully controlled by explicit left/right references rather than any ordering rule.
 *
 * Interview Scenario:
 * "Common lead-in exercise before BST questions, used to confirm a candidate can manipulate raw node references without accidentally overwriting existing subtrees."
 *
 * Example:
 *   Input:  root = {val: 1, left: null, right: null}; insertRight(root, 3)
 *   Output: root = {val: 1, left: null, right: {val: 3, left: null, right: null}}
 */

// Approach 1: Direct Linking
// Time: O(1) | Space: O(1)
// If a right child already exists, push it down as the new node's right child
// instead of overwriting (and losing) that subtree.
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function insertRight(parent, val) {
  if (!parent) throw new Error("Parent node is required");
  parent.right = new TreeNode(val, null, parent.right);
  return parent.right;
}

const root = new TreeNode(1);
insertRight(root, 3);
console.log(JSON.stringify(root));
// {"val":1,"left":null,"right":{"val":3,"left":null,"right":null}}

insertRight(root, 7); // existing 3 moves down under 7
console.log(JSON.stringify(root));
// {"val":1,"left":null,"right":{"val":7,"left":null,"right":{"val":3,"left":null,"right":null}}}
