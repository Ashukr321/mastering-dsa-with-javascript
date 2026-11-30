// 23. Insert the node at end of the singly circular linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Appending requires traversing until the node whose next points back to head, then rewiring that node's next to the new node and the new node's next back to head to preserve circularity.
 *
 * Interview Scenario:
 * "Used to test whether candidates detect 'end of list' correctly in a circular structure, where the loop-terminating condition is node.next === head instead of node.next === null."
 *
 * Example:
 *   Input:  circular list: 1 -> 2 -> (back to 1), insertAtEnd(3)
 *   Output: circular list: 1 -> 2 -> 3 -> (back to 1)
 */

// Approach 1: Find Tail
// Time: O(n) | Space: O(1)
class CNode {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function buildCircular(values) {
  if (!values.length) return null;
  const head = new CNode(values[0]);
  let tail = head;
  for (let i = 1; i < values.length; i++) {
    tail.next = new CNode(values[i]);
    tail = tail.next;
  }
  tail.next = head;
  return head;
}

// do...while stops once we are back at head, so printing always terminates.
function printCircular(head) {
  if (!head) return 'empty';
  const parts = [];
  let node = head;
  do {
    parts.push(node.data);
    node = node.next;
    if (!node) return 'BROKEN: list is not circular';
  } while (node !== head);
  return parts.join(' -> ') + ' -> (back to ' + head.data + ')';
}

function insertAtEndCircular(head, data) {
  const node = new CNode(data);
  if (!head) {
    node.next = node;
    return node;
  }
  let tail = head;
  while (tail.next !== head) tail = tail.next;
  tail.next = node;
  node.next = head;
  return head;
}

console.log(printCircular(insertAtEndCircular(buildCircular([1, 2]), 3))); // 1 -> 2 -> 3 -> (back to 1)
console.log(printCircular(insertAtEndCircular(null, 3))); // 3 -> (back to 3)

// Approach 2: Swap Trick
// Time: O(1) | Space: O(1)
// Put a copy of head after head, write the new value into the old head node,
// and return the copy as the new head: the old head node is now the tail.
function insertAtEndCircularO1(head, data) {
  if (!head) {
    const node = new CNode(data);
    node.next = node;
    return node;
  }
  const copy = new CNode(head.data);
  copy.next = head.next;
  head.next = copy;
  head.data = data;
  return copy;
}

console.log(printCircular(insertAtEndCircularO1(buildCircular([1, 2]), 3))); // 1 -> 2 -> 3 -> (back to 1)
console.log(printCircular(insertAtEndCircularO1(buildCircular([1]), 3))); // 1 -> 3 -> (back to 1)
