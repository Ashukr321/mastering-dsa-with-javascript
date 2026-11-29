// 6. Convert a BST into a Sorted Circular Doubly Linked List In-Place

/**
 * Pattern Used: BST Inorder Traversal Property (In-Place Pointer Rewiring)
 * Why this pattern: Performing an inorder traversal visits nodes in sorted
 * order, and by rewiring each node's left/right pointers to prev/next links
 * as you go (instead of allocating new nodes), the BST is transformed in
 * place into a sorted doubly linked list, finally closing it into a circle.
 *
 * Interview Scenario:
 * "A common 'flatten the tree' interview twist: given the root of a BST,
 * convert it in place into a sorted circular doubly linked list where left
 * acts as prev and right acts as next, without using extra node storage."
 *
 * Example:
 *   Input:  root = [4,2,5,1,3]
 *   Output: circular doubly linked list 1 <-> 2 <-> 3 <-> 4 <-> 5 <-> (back to 1)
 */

// Approach 1: Inorder Pointer Rewiring
// Time: O(n) | Space: O(h)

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

function treeToDoublyList(root) {
  if (!root) return null;
  let head = null;
  let prev = null;
  const inorder = (node) => {
    if (!node) return;
    inorder(node.left);
    if (prev) {
      prev.right = node;
      node.left = prev;
    } else {
      head = node;
    }
    prev = node;
    inorder(node.right);
  };
  inorder(root);
  // Close the circle: last <-> first.
  head.left = prev;
  prev.right = head;
  return head;
}

function circularToArray(head) {
  if (!head) return [];
  const values = [];
  let node = head;
  do {
    values.push(node.val);
    node = node.right;
  } while (node !== head);
  return values;
}

const dllHead = treeToDoublyList(buildTree([4, 2, 5, 1, 3]));
console.log(circularToArray(dllHead).join(' <-> ')); // 1 <-> 2 <-> 3 <-> 4 <-> 5
console.log(dllHead.left.val, dllHead.right.left.val); // 5 1 (circular prev links)
console.log(treeToDoublyList(null)); // null
