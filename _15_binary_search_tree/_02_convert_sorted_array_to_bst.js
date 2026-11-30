// 2. Convert a Sorted Array into a Height-Balanced Binary Search Tree

/**
 * Pattern Used: Recursive BST Construction (Divide and Conquer on the Middle Element)
 * Why this pattern: Picking the middle element of the sorted array as the root
 * and recursing on the left and right halves guarantees the resulting BST
 * stays height-balanced, since each recursive call splits the remaining
 * elements as evenly as possible.
 *
 * Interview Scenario:
 * "Frequently paired with the 'convert sorted array to BST' prompt: given an
 * array sorted in ascending order, build any height-balanced BST from it, and
 * explain why the choice of middle element matters for balance."
 *
 * Example:
 *   Input:  nums = [-10, -3, 0, 5, 9]
 *   Output: [0, -3, 9, -10, null, 5]  (one valid height-balanced BST)
 */

// Approach 1: Middle Element Recursion
// Time: O(n) | Space: O(log n)

class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// Serializes a tree to a LeetCode-style level-order array (trailing nulls trimmed).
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

// Upper middle (ceil) reproduces the Example's tree; floor gives another valid one.
function sortedArrayToBST(nums) {
  const build = (lo, hi) => {
    if (lo > hi) return null;
    const mid = Math.ceil((lo + hi) / 2);
    return new TreeNode(nums[mid], build(lo, mid - 1), build(mid + 1, hi));
  };
  return build(0, nums.length - 1);
}

console.log(treeToArray(sortedArrayToBST([-10, -3, 0, 5, 9]))); // [0, -3, 9, -10, null, 5]
console.log(treeToArray(sortedArrayToBST([]))); // []
