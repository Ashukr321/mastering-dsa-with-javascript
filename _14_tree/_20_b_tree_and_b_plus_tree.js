// 20. What are the b tree and b+ tree and its applications

/**
 * Pattern Used: Multiway Search Tree (B-Tree / B+ Tree, Disk-Oriented Balancing)
 * Why this pattern: Generalizes BST balancing to nodes holding many keys/children (order m) so tree height stays extremely small even for huge datasets, minimizing disk/page reads which is the real bottleneck for on-disk indexes.
 *
 * Interview Scenario:
 * "Common systems-design-adjacent question: 'why do databases and filesystems use B/B+ trees instead of AVL or red-black trees for their indexes?' - tests understanding of I/O cost versus in-memory comparison cost."
 *
 * Example:
 *   Input:  A B-tree of order 4 (max 3 keys per node) storing keys [10,20,30,40,50]
 *   Output: Root splits to hold [30] with children [10,20] and [40,50], keeping tree height at 2 instead of a tall binary chain
 */

// Approach 1: B-Tree Insert With Splits
// Time: O(log n) insert/search | Space: O(n)
// Order m = max children per node, so a node holds at most m - 1 keys.
// Full nodes are split on the way back up, which is how the tree grows taller.
class BTreeNode {
  constructor(keys = [], children = []) {
    this.keys = keys;
    this.children = children; // empty for a leaf
  }

  get isLeaf() {
    return this.children.length === 0;
  }
}

class BTree {
  constructor(order) {
    this.order = order;
    this.root = new BTreeNode();
  }

  search(key, node = this.root) {
    let i = 0;
    while (i < node.keys.length && key > node.keys[i]) i++;
    if (node.keys[i] === key) return true;
    return node.isLeaf ? false : this.search(key, node.children[i]);
  }

  insert(key) {
    const split = this.insertAt(this.root, key);
    if (split) this.root = new BTreeNode([split.median], [this.root, split.right]);
  }

  // Returns { median, right } if node overflowed and was split.
  insertAt(node, key) {
    let i = 0;
    while (i < node.keys.length && key > node.keys[i]) i++;
    if (node.keys[i] === key) return null; // ignore duplicates

    if (node.isLeaf) {
      node.keys.splice(i, 0, key);
    } else {
      const split = this.insertAt(node.children[i], key);
      if (split) {
        node.keys.splice(i, 0, split.median);
        node.children.splice(i + 1, 0, split.right);
      }
    }

    if (node.keys.length < this.order) return null;
    const mid = Math.floor(node.keys.length / 2);
    const right = new BTreeNode(node.keys.slice(mid + 1), node.children.slice(mid + 1));
    const median = node.keys[mid];
    node.keys = node.keys.slice(0, mid);
    node.children = node.children.slice(0, mid + 1);
    return { median, right };
  }

  height(node = this.root) {
    return node.isLeaf ? 1 : 1 + this.height(node.children[0]);
  }

  describe(node = this.root) {
    if (node.isLeaf) return `[${node.keys.join(",")}]`;
    return `[${node.keys.join(",")}] -> ${node.children.map((c) => this.describe(c)).join(" ")}`;
  }
}

// order 4 = max 3 keys per node
const btree = new BTree(4);
[10, 20, 30, 40, 50].forEach((k) => btree.insert(k));
console.log(btree.describe()); // [30] -> [10,20] [40,50]
console.log(btree.height()); // 2
console.log(btree.search(40), btree.search(35)); // true false

// B+ tree difference: all values live in the leaves, internal keys are only
// signposts, and leaves are linked so range scans walk sideways.
for (let k = 1; k <= 1000; k++) btree.insert(k * 100);
console.log("height after 1005 keys:", btree.height()); // 6 (a balanced BST would need ~10)
