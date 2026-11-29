// 1. Types of the tree data structure

/**
 * Pattern Used: Tree Taxonomy (Conceptual Model)
 * Why this pattern: This file is a conceptual map of tree variants (general, binary, BST, AVL, red-black, B-tree, trie, segment tree) rather than an algorithm; understanding the taxonomy is the prerequisite for choosing the right traversal or balancing strategy later.
 *
 * Interview Scenario:
 * "Interviewers often open a tree round with 'walk me through the different kinds of trees and when you'd reach for each one' before diving into code, to gauge whether you pick structures deliberately instead of by memorized templates."
 *
 * Example:
 *   Input:  A generic hierarchy: general tree, binary tree, BST, AVL tree, red-black tree, B-tree, trie, segment/Fenwick tree
 *   Output: A classification list explaining the constraints and use-case of each variant (e.g. BST = ordered, AVL/red-black = self-balancing BST, B-tree = disk-oriented multiway tree, trie = prefix tree over strings)
 */

// Approach 1: Classify by Shape
// Time: O(n) | Space: O(h)
// Builds small examples of the common binary-tree variants and checks which
// structural properties each one satisfies.
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function heightOf(node) {
  return node ? 1 + Math.max(heightOf(node.left), heightOf(node.right)) : 0;
}

function isBstTree(node, min = -Infinity, max = Infinity) {
  if (!node) return true;
  if (node.val <= min || node.val >= max) return false;
  return isBstTree(node.left, min, node.val) && isBstTree(node.right, node.val, max);
}

function isHeightBalanced(node) {
  if (!node) return true;
  return (
    Math.abs(heightOf(node.left) - heightOf(node.right)) <= 1 &&
    isHeightBalanced(node.left) &&
    isHeightBalanced(node.right)
  );
}

// full: every node has 0 or 2 children
function isFullTree(node) {
  if (!node) return true;
  if (!node.left !== !node.right) return false;
  return isFullTree(node.left) && isFullTree(node.right);
}

function classifyTree(root) {
  return {
    binarySearchTree: isBstTree(root),
    balanced: isHeightBalanced(root),
    full: isFullTree(root),
    height: heightOf(root),
  };
}

const plainBinary = new TreeNode(1, new TreeNode(9, new TreeNode(4)), new TreeNode(3));
const bst = new TreeNode(8, new TreeNode(3, new TreeNode(1), new TreeNode(6)), new TreeNode(10));
const skewed = new TreeNode(1, null, new TreeNode(2, null, new TreeNode(3)));

console.log("plain binary:", classifyTree(plainBinary));
// { binarySearchTree: false, balanced: true, full: false, height: 3 }
console.log("BST:", classifyTree(bst));
// { binarySearchTree: true, balanced: true, full: true, height: 3 }
console.log("skewed BST:", classifyTree(skewed));
// { binarySearchTree: true, balanced: false, full: false, height: 3 }

// Where the other variants fit:
const treeTaxonomy = {
  "General tree": "any number of children per node (file systems, DOM)",
  "Binary tree": "at most 2 children per node",
  "BST": "binary tree with left < node < right ordering",
  "AVL / Red-Black": "self-balancing BSTs that keep height O(log n)",
  "B-tree / B+ tree": "multiway balanced trees for disk-based indexes",
  "Trie": "prefix tree over characters for string lookup",
  "Segment / Fenwick tree": "range-query trees over arrays",
};
console.table(treeTaxonomy);
