// 2. What are the keys terminologies of the tree

/**
 * Pattern Used: Tree Terminology & Structural Definitions (Conceptual Model)
 * Why this pattern: Establishes the vocabulary (root, leaf, height, depth, ancestor, descendant, subtree, degree) that every later recursive/iterative tree algorithm in this folder relies on to reason about correctness.
 *
 * Interview Scenario:
 * "Asked as a warm-up in junior/new-grad interviews: 'define height vs depth, and what makes a node a leaf vs an internal node' - sloppy terminology here is a red flag before any coding even starts."
 *
 * Example:
 *   Input:          1
 *                 /   \
 *                2     3
 *               /
 *              4
 *   Output: root=1, leaf nodes={4,3}, height(1)=2, depth(4)=2, node 2 is an internal node with degree 1
 */

// Approach 1: Compute Each Term
// Time: O(n) | Space: O(n)
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// height = edges on the longest downward path (a leaf has height 0)
function heightEdges(node) {
  if (!node) return -1;
  return 1 + Math.max(heightEdges(node.left), heightEdges(node.right));
}

// depth = edges from the root down to the node with this value
function depthOf(node, target, depth = 0) {
  if (!node) return -1;
  if (node.val === target) return depth;
  const left = depthOf(node.left, target, depth + 1);
  return left !== -1 ? left : depthOf(node.right, target, depth + 1);
}

function leafValues(node, out = []) {
  if (!node) return out;
  if (!node.left && !node.right) out.push(node.val);
  leafValues(node.left, out);
  leafValues(node.right, out);
  return out;
}

function findNode(node, target) {
  if (!node || node.val === target) return node;
  return findNode(node.left, target) || findNode(node.right, target);
}

function degreeOf(node) {
  return (node.left ? 1 : 0) + (node.right ? 1 : 0);
}

const root = new TreeNode(1, new TreeNode(2, new TreeNode(4)), new TreeNode(3));
const node2 = findNode(root, 2);

console.log("root =", root.val); // 1
console.log("leaf nodes =", leafValues(root)); // [4, 3]
console.log("height(1) =", heightEdges(root)); // 2
console.log("depth(4) =", depthOf(root, 4)); // 2
console.log("node 2 internal:", degreeOf(node2) > 0, "degree:", degreeOf(node2)); // true degree: 1
