// 4. Insert the node at left of the tree

/**
 * Pattern Used: Recursive Tree Construction (Manual Node Linking)
 * Why this pattern: Builds a tree by directly wiring a new node onto an existing node's left pointer, the foundational operation every higher-level insert (BST, AVL) is eventually built on top of.
 *
 * Interview Scenario:
 * "Used to test whether a candidate understands that a 'tree' in JS is just linked objects with left/right references, before they attempt BST insert or balancing logic."
 *
 * Example:
 *   Input:  root = {val: 1, left: null, right: null}; insertLeft(root, 2)
 *   Output: root = {val: 1, left: {val: 2, left: null, right: null}, right: null}
 */

// Approach 1: Direct Linking
// Time: O(1) | Space: O(1)
// If a left child already exists, push it down as the new node's left child
// instead of overwriting (and losing) that subtree.
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function insertLeft(parent, val) {
  if (!parent) throw new Error("Parent node is required");
  parent.left = new TreeNode(val, parent.left);
  return parent.left;
}

const root = new TreeNode(1);
insertLeft(root, 2);
console.log(JSON.stringify(root));
// {"val":1,"left":{"val":2,"left":null,"right":null},"right":null}

insertLeft(root, 5); // existing 2 moves down under 5
console.log(JSON.stringify(root));
// {"val":1,"left":{"val":5,"left":{"val":2,"left":null,"right":null},"right":null},"right":null}
