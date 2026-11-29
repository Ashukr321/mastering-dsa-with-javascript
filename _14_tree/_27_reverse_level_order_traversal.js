// 27. print reverse level order tree traversal using queue and stack Ds ?
// LeetCode: https://leetcode.com/problems/binary-tree-level-order-traversal-ii/

/**
 * Pattern Used: BFS Level Order Traversal (Queue) + Stack-Based Reversal
 * Why this pattern: Performs the same queue-driven level order BFS, then reverses the collected levels (via a stack or array reverse) so the deepest level is emitted first - combining two simple data structures for a new output order.
 *
 * Interview Scenario:
 * "LeetCode 107 variant asked to see if candidates realize they don't need a new traversal algorithm, just a reversal step layered on top of standard level order BFS."
 *
 * Example:
 *   Input:      3
 *              / \
 *             9  20
 *                /  \
 *               15   7
 *   Output: [[15, 7], [9, 20], [3]]
 */

// Approach 1: BFS + Stack
// Time: O(n) | Space: O(n)
// Standard level-order BFS; levels are pushed on a stack and popped deepest-first.
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function reverseLevelOrderStack(root) {
  const stack = [];
  const queue = root ? [root] : [];
  let head = 0;
  while (head < queue.length) {
    const levelEnd = queue.length;
    const level = [];
    while (head < levelEnd) {
      const node = queue[head++];
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    stack.push(level);
  }
  const result = [];
  while (stack.length) result.push(stack.pop());
  return result;
}

const root = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));
console.log(reverseLevelOrderStack(root)); // [[15, 7], [9, 20], [3]]
console.log(reverseLevelOrderStack(null)); // []

// Approach 2: Flat Reverse Order
// Time: O(n) | Space: O(n)
// Classic "print" variant: enqueue right child before left, then pop a stack of
// all visited nodes to emit values bottom-up, left-to-right, as one flat list.
function reverseLevelOrderFlat(root) {
  const stack = [];
  const queue = root ? [root] : [];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    stack.push(node.val);
    if (node.right) queue.push(node.right);
    if (node.left) queue.push(node.left);
  }
  return stack.reverse();
}

console.log(reverseLevelOrderFlat(root)); // [15, 7, 9, 20, 3]
