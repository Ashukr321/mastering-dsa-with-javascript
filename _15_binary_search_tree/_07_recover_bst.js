// 7. Recover a BST Where Exactly Two Nodes Were Swapped by Mistake

/**
 * Pattern Used: BST Inorder Traversal Property (Detecting Out-of-Order Pairs)
 * Why this pattern: A correct BST's inorder traversal is strictly increasing,
 * so swapped nodes reveal themselves as one or two places where a value is
 * followed by a smaller one; tracking the previous node during traversal lets
 * you identify the two misplaced nodes and swap their values back in O(1)
 * extra space.
 *
 * Interview Scenario:
 * "A tricky 'find the bug in the data structure' style question: two nodes of
 * a BST were swapped by mistake, recover the tree without changing its
 * structure, ideally in O(1) extra space using Morris traversal."
 *
 * Example:
 *   Input:  root = [1,3,null,null,2]
 *   Output: [3,1,null,null,2]  (values of the two swapped nodes are fixed)
 */

// Approach 1: Inorder Sort and Rewrite
// Time: O(n log n) | Space: O(n)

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

function recoverTreeSort(root) {
  const nodes = [];
  const inorder = (node) => {
    if (!node) return;
    inorder(node.left);
    nodes.push(node);
    inorder(node.right);
  };
  inorder(root);
  const sortedValues = nodes.map((n) => n.val).sort((a, b) => a - b);
  nodes.forEach((n, i) => {
    n.val = sortedValues[i];
  });
  return root;
}

console.log(treeToArray(recoverTreeSort(buildTree([1, 3, null, null, 2])))); // [3, 1, null, null, 2]

// Approach 2: Morris Inorder
// Time: O(n) | Space: O(1)

// Morris threading walks inorder without a stack; out-of-order pairs mark the swapped nodes.
function recoverTreeMorris(root) {
  let first = null;
  let second = null;
  let prev = null;
  let node = root;
  const visit = (cur) => {
    if (prev && prev.val > cur.val) {
      if (!first) first = prev;
      second = cur;
    }
    prev = cur;
  };
  while (node) {
    if (!node.left) {
      visit(node);
      node = node.right;
    } else {
      let pred = node.left;
      while (pred.right && pred.right !== node) pred = pred.right;
      if (!pred.right) {
        pred.right = node;
        node = node.left;
      } else {
        pred.right = null;
        visit(node);
        node = node.right;
      }
    }
  }
  if (first && second) [first.val, second.val] = [second.val, first.val];
  return root;
}

console.log(treeToArray(recoverTreeMorris(buildTree([1, 3, null, null, 2])))); // [3, 1, null, null, 2]
console.log(treeToArray(recoverTreeMorris(buildTree([3, 1, 4, null, null, 2])))); // [2, 1, 4, null, null, 3]
