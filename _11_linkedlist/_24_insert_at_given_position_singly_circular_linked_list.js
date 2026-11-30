// 24. Insert the node at the given position in the singly circular linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Two Pointer Traversal locates the node before the target index (looping until head is reached again as the stop condition), then the new node is spliced in via a next-pointer rewire.
 *
 * Interview Scenario:
 * "Tests whether a candidate can adapt the standard 'insert at position' pattern to a circular list, correctly bounding the traversal so it doesn't loop forever."
 *
 * Example:
 *   Input:  circular list: 1 -> 2 -> 4 -> (back to 1), insertAtPosition(3, index=2)
 *   Output: circular list: 1 -> 2 -> 3 -> 4 -> (back to 1)
 */

// Approach 1: Bounded Walk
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

// index is 0-based; valid range is 0..length. Out-of-range leaves the list unchanged.
function insertAtPositionCircular(head, data, index) {
  if (index < 0) return head;
  const node = new CNode(data);
  if (!head) {
    if (index !== 0) return head;
    node.next = node;
    return node;
  }
  if (index === 0) {
    let tail = head;
    while (tail.next !== head) tail = tail.next;
    node.next = head;
    tail.next = node;
    return node;
  }
  let prev = head;
  for (let i = 0; i < index - 1; i++) {
    prev = prev.next;
    if (prev === head) return head; // wrapped around: index > length
  }
  node.next = prev.next;
  prev.next = node;
  return head;
}

console.log(printCircular(insertAtPositionCircular(buildCircular([1, 2, 4]), 3, 2))); // 1 -> 2 -> 3 -> 4 -> (back to 1)
console.log(printCircular(insertAtPositionCircular(buildCircular([1, 2]), 0, 0))); // 0 -> 1 -> 2 -> (back to 0)
console.log(printCircular(insertAtPositionCircular(buildCircular([1, 2]), 3, 2))); // 1 -> 2 -> 3 -> (back to 1)
console.log(printCircular(insertAtPositionCircular(buildCircular([1, 2]), 9, 5))); // 1 -> 2 -> (back to 1)
