// 19. What are the red black tree

/**
 * Pattern Used: Self-Balancing Tree via Color-Based Invariants (Red-Black Tree)
 * Why this pattern: Maintains approximate balance using coloring rules (root is black, no two consecutive red nodes, equal black-height on every root-to-null path) fixed up with recoloring and rotations, trading strict balance for cheaper rebalancing than AVL.
 *
 * Interview Scenario:
 * "Asked in senior/staff interviews or when discussing language internals (Java TreeMap, Linux CFS scheduler) to test understanding of why red-black trees favor faster insert/delete over AVL's stricter search speed."
 *
 * Example:
 *   Input:  Insert 10(black), 20(red) then 30(red) - two consecutive reds detected under 10
 *   Output: Recolor/rotate fix-up applied so no two consecutive red nodes remain and black-height stays equal on all paths
 */

// Approach 1: Red-Black Insert
// Time: O(log n) insert/search | Space: O(n)
// Insert as in a BST, colour the new node red, then fix any red-red violation
// by recolouring (red uncle) or rotating (black uncle).
const RED = "red";
const BLACK = "black";

class RbNode {
  constructor(val) {
    this.val = val;
    this.color = RED;
    this.left = null;
    this.right = null;
    this.parent = null;
  }
}

class RedBlackTree {
  constructor() {
    this.root = null;
  }

  rotateLeft(x) {
    const y = x.right;
    x.right = y.left;
    if (y.left) y.left.parent = x;
    y.parent = x.parent;
    if (!x.parent) this.root = y;
    else if (x === x.parent.left) x.parent.left = y;
    else x.parent.right = y;
    y.left = x;
    x.parent = y;
  }

  rotateRight(x) {
    const y = x.left;
    x.left = y.right;
    if (y.right) y.right.parent = x;
    y.parent = x.parent;
    if (!x.parent) this.root = y;
    else if (x === x.parent.right) x.parent.right = y;
    else x.parent.left = y;
    y.right = x;
    x.parent = y;
  }

  insert(val) {
    const node = new RbNode(val);
    let parent = null;
    let current = this.root;
    while (current) {
      parent = current;
      if (val === current.val) return; // ignore duplicates
      current = val < current.val ? current.left : current.right;
    }
    node.parent = parent;
    if (!parent) this.root = node;
    else if (val < parent.val) parent.left = node;
    else parent.right = node;
    this.fixInsert(node);
  }

  fixInsert(node) {
    while (node.parent && node.parent.color === RED) {
      const parent = node.parent;
      const grand = parent.parent; // exists: a red parent is never the root
      const parentIsLeft = parent === grand.left;
      const uncle = parentIsLeft ? grand.right : grand.left;

      if (uncle && uncle.color === RED) {
        // case 1: recolour and continue from the grandparent
        parent.color = BLACK;
        uncle.color = BLACK;
        grand.color = RED;
        node = grand;
        continue;
      }
      // case 2: node is an "inner" grandchild -> rotate it to the outside
      if (parentIsLeft && node === parent.right) {
        this.rotateLeft(parent);
        node = parent;
      } else if (!parentIsLeft && node === parent.left) {
        this.rotateRight(parent);
        node = parent;
      }
      // case 3: outer grandchild -> rotate grandparent and swap colours
      node.parent.color = BLACK;
      grand.color = RED;
      if (parentIsLeft) this.rotateRight(grand);
      else this.rotateLeft(grand);
    }
    this.root.color = BLACK;
  }

  // Returns the black-height, or -1 if any red-black rule is broken.
  static check(node) {
    if (!node) return 1;
    if (node.color === RED && ((node.left && node.left.color === RED) || (node.right && node.right.color === RED))) {
      return -1;
    }
    const left = RedBlackTree.check(node.left);
    const right = RedBlackTree.check(node.right);
    if (left === -1 || right === -1 || left !== right) return -1;
    return left + (node.color === BLACK ? 1 : 0);
  }

  describe() {
    const out = [];
    const queue = this.root ? [this.root] : [];
    for (let i = 0; i < queue.length; i++) {
      out.push(`${queue[i].val}(${queue[i].color})`);
      if (queue[i].left) queue.push(queue[i].left);
      if (queue[i].right) queue.push(queue[i].right);
    }
    return out.join(" ");
  }
}

const rb = new RedBlackTree();
[10, 20, 30].forEach((v) => rb.insert(v));
console.log(rb.describe()); // 20(black) 10(red) 30(red)
console.log(RedBlackTree.check(rb.root) !== -1); // true

for (let v = 1; v <= 100; v++) rb.insert(v);
console.log(RedBlackTree.check(rb.root) !== -1); // true (all rules still hold)
