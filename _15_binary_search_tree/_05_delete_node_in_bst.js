// 5. Delete a Node with a Given Key from a BST

/**
 * Pattern Used: Recursive BST Search-and-Splice (Inorder Successor Replacement)
 * Why this pattern: Finding the node recursively via BST comparisons, then
 * replacing a two-child node's value with its inorder successor (the min of
 * the right subtree) before deleting that successor, keeps the BST property
 * intact while handling all three deletion cases (leaf, one child, two
 * children).
 *
 * Interview Scenario:
 * "A step up from basic BST insert/search: given the root of a BST and a key,
 * delete the node with that key and return the new root, making sure the tree
 * remains a valid BST afterward."
 *
 * Example:
 *   Input:  root = [5,3,6,2,4,null,7], key = 3
 *   Output: [5,4,6,2,null,null,7]  (one valid resulting BST)
 */

// Approach 1: Recursive Successor Replace
// Time: O(h) | Space: O(h)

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

function treeToArray(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

function deleteNode(root, key) {
  if (!root) return null;
  if (key < root.val) {
    root.left = deleteNode(root.left, key);
  } else if (key > root.val) {
    root.right = deleteNode(root.right, key);
  } else {
    if (!root.left) return root.right;
    if (!root.right) return root.left;
    // Two children: copy the inorder successor, then delete it from the right subtree.
    let successor = root.right;
    while (successor.left) successor = successor.left;
    root.val = successor.val;
    root.right = deleteNode(root.right, successor.val);
  }
  return root;
}

console.log(treeToArray(deleteNode(buildTree([5, 3, 6, 2, 4, null, 7]), 3))); // [5, 4, 6, 2, null, null, 7]
console.log(treeToArray(deleteNode(buildTree([5, 3, 6, 2, 4, null, 7]), 0))); // [5, 3, 6, 2, 4, null, 7] (key missing)
console.log(treeToArray(deleteNode(null, 0))); // []
