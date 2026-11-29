// 10. Determine if Two Nodes in a BST Sum to a Given Target

/**
 * Pattern Used: Two Pointer on Inorder Sequence (BST Iterator from Both Ends)
 * Why this pattern: Running two BST iterators - one producing values in
 * ascending order, one in descending order - lets you apply the classic
 * two-pointer technique on what is effectively a sorted sequence without
 * materializing the whole array, moving the low pointer up or the high
 * pointer down based on the current sum versus the target.
 *
 * Interview Scenario:
 * "A BST-flavored twist on the classic Two Sum: given the root of a BST and
 * an integer target, determine if there exist two distinct nodes whose values
 * sum to target, ideally without converting the whole tree into an array
 * first."
 *
 * Example:
 *   Input:  root = [5,3,6,2,4,null,7], target = 9
 *   Output: true  (5 + 4 = 9)
 */

// Approach 1: Hash Set DFS
// Time: O(n) | Space: O(n)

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

function findTargetSet(root, target) {
  const seen = new Set();
  const dfs = (node) => {
    if (!node) return false;
    if (seen.has(target - node.val)) return true;
    seen.add(node.val);
    return dfs(node.left) || dfs(node.right);
  };
  return dfs(root);
}

console.log(findTargetSet(buildTree([5, 3, 6, 2, 4, null, 7]), 9)); // true

// Approach 2: Two BST Iterators
// Time: O(n) | Space: O(h)

function findTargetTwoPointers(root, target) {
  if (!root) return false;
  const lowStack = [];
  const highStack = [];
  const pushLeft = (node) => {
    for (; node; node = node.left) lowStack.push(node);
  };
  const pushRight = (node) => {
    for (; node; node = node.right) highStack.push(node);
  };
  pushLeft(root);
  pushRight(root);
  let low = lowStack.pop();
  let high = highStack.pop();
  // Distinct nodes: stop once the two pointers meet.
  while (low !== high) {
    const sum = low.val + high.val;
    if (sum === target) return true;
    if (sum < target) {
      pushLeft(low.right);
      low = lowStack.pop();
    } else {
      pushRight(high.left);
      high = highStack.pop();
    }
  }
  return false;
}

console.log(findTargetTwoPointers(buildTree([5, 3, 6, 2, 4, null, 7]), 9)); // true
console.log(findTargetTwoPointers(buildTree([5, 3, 6, 2, 4, null, 7]), 28)); // false
console.log(findTargetTwoPointers(buildTree([1]), 2)); // false
