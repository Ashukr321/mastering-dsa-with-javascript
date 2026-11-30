// 17. What are the balance binary search tree and its types avl and red-black

/**
 * Pattern Used: Self-Balancing Tree Taxonomy (Conceptual Model)
 * Why this pattern: Surveys the strategies (AVL's strict height balance via rotations, red-black's relaxed color-based balance) used to keep BST height at O(log n) and prevent the degenerate linked-list worst case.
 *
 * Interview Scenario:
 * "A frequently asked systems-flavored question: 'why would you pick a red-black tree over an AVL tree for a language's TreeMap/std::map implementation?' testing trade-off reasoning, not just code recall."
 *
 * Example:
 *   Input:  A skewed insertion order like [1,2,3,4,5] into a plain BST
 *   Output: Plain BST degenerates to a height-5 linked list; AVL/red-black rebalance to keep height ~O(log 5) = 3
 */

// Approach 1: Plain vs Balanced Insert
// Time: O(n^2) plain worst case vs O(n log n) balanced | Space: O(n)
// Inserts the same skewed sequence into a plain BST and into an AVL tree
// (the stricter of the two balanced variants) and compares heights.
class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

function plainInsert(node, val) {
  if (!node) return new TreeNode(val);
  if (val < node.val) node.left = plainInsert(node.left, val);
  else node.right = plainInsert(node.right, val);
  return node;
}

function treeHeight(node) {
  return node ? 1 + Math.max(treeHeight(node.left), treeHeight(node.right)) : 0;
}

const h = (node) => (node ? node.height : 0);
const update = (node) => {
  node.height = 1 + Math.max(h(node.left), h(node.right));
  return node;
};

function rotateRight(y) {
  const x = y.left;
  y.left = x.right;
  x.right = y;
  update(y);
  return update(x);
}

function rotateLeft(x) {
  const y = x.right;
  x.right = y.left;
  y.left = x;
  update(x);
  return update(y);
}

function avlInsert(node, val) {
  if (!node) return new TreeNode(val);
  if (val < node.val) node.left = avlInsert(node.left, val);
  else if (val > node.val) node.right = avlInsert(node.right, val);
  else return node;
  update(node);
  const balance = h(node.left) - h(node.right);
  if (balance > 1) {
    if (val > node.left.val) node.left = rotateLeft(node.left);
    return rotateRight(node);
  }
  if (balance < -1) {
    if (val < node.right.val) node.right = rotateRight(node.right);
    return rotateLeft(node);
  }
  return node;
}

let plainRoot = null;
let avlRoot = null;
for (const v of [1, 2, 3, 4, 5]) {
  plainRoot = plainInsert(plainRoot, v);
  avlRoot = avlInsert(avlRoot, v);
}
console.log("plain BST height:", treeHeight(plainRoot)); // 5 (a linked list)
console.log("AVL height:", treeHeight(avlRoot)); // 3

// AVL vs Red-Black trade-off:
console.table({
  AVL: { balance: "|h(L) - h(R)| <= 1", lookups: "faster (shorter)", updates: "more rotations" },
  "Red-Black": { balance: "colour rules, h <= 2 log n", lookups: "slightly slower", updates: "fewer rotations" },
});
