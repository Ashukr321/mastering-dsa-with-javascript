// 18. What are the avl tree and its operation implement

/**
 * Pattern Used: Self-Balancing Tree Rotation (AVL)
 * Why this pattern: After every insert/delete, computes each node's balance factor (height(left) - height(right)) and applies left/right/left-right/right-left rotations whenever it exceeds +-1 to restore O(log n) height.
 *
 * Interview Scenario:
 * "A harder onsite/senior-level question ('implement AVL insert with rotations') used to see if candidates can track balance factors and pick the correct rotation case under pressure."
 *
 * Example:
 *   Input:  Insert order [10, 20, 30] into an empty AVL tree
 *   Output: Left-left case detected at root 10 -> left rotation applied -> balanced tree with 20 as root, 10 and 30 as children
 */

// Approach 1: AVL With Rotations
// Time: O(log n) insert/delete/search | Space: O(n)
class AvlNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

class AvlTree {
  constructor() {
    this.root = null;
  }

  static height(node) {
    return node ? node.height : 0;
  }

  static update(node) {
    node.height = 1 + Math.max(AvlTree.height(node.left), AvlTree.height(node.right));
    return node;
  }

  static balanceFactor(node) {
    return AvlTree.height(node.left) - AvlTree.height(node.right);
  }

  static rotateRight(y) {
    const x = y.left;
    y.left = x.right;
    x.right = y;
    AvlTree.update(y);
    return AvlTree.update(x);
  }

  static rotateLeft(x) {
    const y = x.right;
    x.right = y.left;
    y.left = x;
    AvlTree.update(x);
    return AvlTree.update(y);
  }

  // Restores balance at node; covers LL, LR, RR and RL cases.
  static rebalance(node) {
    AvlTree.update(node);
    const bf = AvlTree.balanceFactor(node);
    if (bf > 1) {
      if (AvlTree.balanceFactor(node.left) < 0) node.left = AvlTree.rotateLeft(node.left); // LR
      return AvlTree.rotateRight(node); // LL
    }
    if (bf < -1) {
      if (AvlTree.balanceFactor(node.right) > 0) node.right = AvlTree.rotateRight(node.right); // RL
      return AvlTree.rotateLeft(node); // RR
    }
    return node;
  }

  insert(val) {
    const insertAt = (node) => {
      if (!node) return new AvlNode(val);
      if (val < node.val) node.left = insertAt(node.left);
      else if (val > node.val) node.right = insertAt(node.right);
      else return node; // ignore duplicates
      return AvlTree.rebalance(node);
    };
    this.root = insertAt(this.root);
  }

  delete(val) {
    const deleteAt = (node, target) => {
      if (!node) return null;
      if (target < node.val) node.left = deleteAt(node.left, target);
      else if (target > node.val) node.right = deleteAt(node.right, target);
      else {
        if (!node.left || !node.right) return node.left || node.right;
        let successor = node.right;
        while (successor.left) successor = successor.left;
        node.val = successor.val;
        node.right = deleteAt(node.right, successor.val);
      }
      return AvlTree.rebalance(node);
    };
    this.root = deleteAt(this.root, val);
  }

  contains(val) {
    let node = this.root;
    while (node) {
      if (val === node.val) return true;
      node = val < node.val ? node.left : node.right;
    }
    return false;
  }

  levelOrder() {
    const out = [];
    const queue = this.root ? [this.root] : [];
    for (let i = 0; i < queue.length; i++) {
      out.push(queue[i].val);
      if (queue[i].left) queue.push(queue[i].left);
      if (queue[i].right) queue.push(queue[i].right);
    }
    return out;
  }
}

const avl = new AvlTree();
[10, 20, 30].forEach((v) => avl.insert(v));
console.log(avl.levelOrder()); // [20, 10, 30] (RR case -> left rotation at 10)
console.log(AvlTree.height(avl.root)); // 2

[40, 50, 25].forEach((v) => avl.insert(v));
console.log(avl.levelOrder()); // [30, 20, 40, 10, 25, 50]
avl.delete(40);
console.log(avl.levelOrder()); // [30, 20, 50, 10, 25]
console.log(avl.contains(25), avl.contains(40)); // true false
