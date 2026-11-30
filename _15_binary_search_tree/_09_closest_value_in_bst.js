// 9. Find the BST Node Value Closest to a Given Target

/**
 * Pattern Used: BST Ordering Property Walk (Greedy Single-Path Descent)
 * Why this pattern: At each node, comparing its value to the target tells you
 * which single child branch could possibly hold a closer value, so a plain
 * O(h) descent - updating a running "closest so far" - suffices instead of
 * inspecting every node in the tree.
 *
 * Interview Scenario:
 * "A warm-up BST question about approximate search: given the root of a BST
 * and a target float value, return the value in the tree that is closest to
 * the target, in better than O(n) time."
 *
 * Example:
 *   Input:  root = [4,2,5,1,3], target = 3.714286
 *   Output: 4
 */

// Approach 1: Greedy Descent
// Time: O(h) | Space: O(1)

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

function closestValue(root, target) {
  if (!root) return null;
  let closest = root.val;
  let node = root;
  while (node) {
    const diff = Math.abs(node.val - target);
    const best = Math.abs(closest - target);
    // Ties go to the smaller value.
    if (diff < best || (diff === best && node.val < closest)) closest = node.val;
    node = target < node.val ? node.left : node.right;
  }
  return closest;
}

console.log(closestValue(buildTree([4, 2, 5, 1, 3]), 3.714286)); // 4
console.log(closestValue(buildTree([1]), 4.428571)); // 1
