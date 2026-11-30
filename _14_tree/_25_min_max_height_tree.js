// 25. Find the minimum and maximum height of the tree ?
// LeetCode: https://leetcode.com/problems/maximum-depth-of-binary-tree/
// LeetCode: https://leetcode.com/problems/minimum-depth-of-binary-tree/

/**
 * Pattern Used: DFS Recursive Traversal (Height / Depth Computation)
 * Why this pattern: Computes maximum depth as 1 + max(height(left), height(right)) and minimum depth similarly but taking the min along the shortest root-to-leaf path, both post-order style bottom-up recursions.
 *
 * Interview Scenario:
 * "LeetCode 104/111 pairing frequently asked together so interviewers can see if candidates notice minimum depth needs a special case when one child is null (it must not treat that side as depth 0)."
 *
 * Example:
 *   Input:      1
 *              / 
 *             2   
 *            /
 *           3
 *   Output: maxDepth = 3, minDepth = 3 (only path, since node 1 has no right child so minDepth must go through the left side)
 */

// Approach 1: Recursive DFS
// Time: O(n) | Space: O(h)
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function maxDepthDfs(node) {
  return node ? 1 + Math.max(maxDepthDfs(node.left), maxDepthDfs(node.right)) : 0;
}

function minDepthDfs(node) {
  if (!node) return 0;
  // a missing child is not a leaf path, so only follow the side that exists
  if (!node.left) return 1 + minDepthDfs(node.right);
  if (!node.right) return 1 + minDepthDfs(node.left);
  return 1 + Math.min(minDepthDfs(node.left), minDepthDfs(node.right));
}

const root = new TreeNode(1, new TreeNode(2, new TreeNode(3)));
console.log(maxDepthDfs(root), minDepthDfs(root)); // 3 3

const bushy = new TreeNode(1, new TreeNode(2, new TreeNode(4)), new TreeNode(3));
console.log(maxDepthDfs(bushy), minDepthDfs(bushy)); // 3 2

// Approach 2: Level Order BFS
// Time: O(n) | Space: O(w)
// BFS reaches the shallowest leaf first, so minDepth can stop early.
function depthsBfs(root) {
  if (!root) return { maxDepth: 0, minDepth: 0 };
  let level = [root];
  let depth = 0;
  let minDepth = 0;
  while (level.length) {
    depth++;
    const next = [];
    for (const node of level) {
      if (!node.left && !node.right && minDepth === 0) minDepth = depth;
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  return { maxDepth: depth, minDepth };
}

console.log(depthsBfs(root)); // { maxDepth: 3, minDepth: 3 }
console.log(depthsBfs(bushy)); // { maxDepth: 3, minDepth: 2 }
