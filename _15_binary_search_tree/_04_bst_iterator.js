// 4. Design an Iterator Over a BST That Returns Values in Ascending Order

/**
 * Pattern Used: BST Iterator Pattern (Controlled Inorder Traversal via Explicit Stack)
 * Why this pattern: Simulating the recursive inorder traversal with an
 * explicit stack lets the traversal be paused and resumed on demand, so
 * next() and hasNext() each run in average O(1) instead of materializing the
 * entire sorted sequence up front.
 *
 * Interview Scenario:
 * "Asked to design a class BSTIterator that behaves like a database cursor
 * over a BST: implement next() and hasNext() so values come out in ascending
 * order using O(h) memory instead of flattening the whole tree first."
 *
 * Example:
 *   Input:  BSTIterator it = new BSTIterator([7,3,15,null,null,9,20]);
 *           it.next(); it.next(); it.hasNext(); it.next(); it.hasNext()
 *   Output: 3, 7, true, 9, true
 */

// Approach 1: Flatten to Array
// Time: O(n) build, O(1) per call | Space: O(n)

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

class BSTIteratorArray {
  constructor(root) {
    this.values = [];
    this.index = 0;
    const inorder = (node) => {
      if (!node) return;
      inorder(node.left);
      this.values.push(node.val);
      inorder(node.right);
    };
    inorder(root);
  }

  next() {
    return this.values[this.index++];
  }

  hasNext() {
    return this.index < this.values.length;
  }
}

const itA = new BSTIteratorArray(buildTree([7, 3, 15, null, null, 9, 20]));
console.log(itA.next(), itA.next(), itA.hasNext(), itA.next(), itA.hasNext()); // 3 7 true 9 true

// Approach 2: Controlled Stack
// Time: O(1) amortized per call | Space: O(h)

class BSTIterator {
  constructor(root) {
    this.stack = [];
    this.pushLeft(root);
  }

  // Push a node and its whole left spine; the top is always the next smallest.
  pushLeft(node) {
    while (node) {
      this.stack.push(node);
      node = node.left;
    }
  }

  next() {
    const node = this.stack.pop();
    this.pushLeft(node.right);
    return node.val;
  }

  hasNext() {
    return this.stack.length > 0;
  }
}

const it = new BSTIterator(buildTree([7, 3, 15, null, null, 9, 20]));
console.log(it.next(), it.next(), it.hasNext(), it.next(), it.hasNext()); // 3 7 true 9 true
