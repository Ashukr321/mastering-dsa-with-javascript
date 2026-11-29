// 27. Delete the node at given position in the singly circular linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Two Pointer Traversal reaches the node before the target index, then its next pointer is rewired to bypass (skip) the removed node, keeping the circular link intact.
 *
 * Interview Scenario:
 * "A step up from the linear-list delete-at-position question, testing safe loop bounds so the traversal correctly stops after one full pass."
 *
 * Example:
 *   Input:  circular list: 1 -> 2 -> 3 -> 4 -> (back to 1), deleteAtPosition(index=2)
 *   Output: circular list: 1 -> 2 -> 4 -> (back to 1)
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

// index is 0-based; out-of-range leaves the list unchanged.
function deleteAtPositionCircular(head, index) {
  if (!head || index < 0) return head;
  if (index === 0) {
    if (head.next === head) return null;
    let tail = head;
    while (tail.next !== head) tail = tail.next;
    tail.next = head.next;
    return head.next;
  }
  let prev = head;
  for (let i = 0; i < index - 1; i++) {
    if (prev.next === head) return head; // would wrap: index >= length
    prev = prev.next;
  }
  if (prev.next === head) return head;
  prev.next = prev.next.next;
  return head;
}

console.log(printCircular(deleteAtPositionCircular(buildCircular([1, 2, 3, 4]), 2))); // 1 -> 2 -> 4 -> (back to 1)
console.log(printCircular(deleteAtPositionCircular(buildCircular([1, 2, 3, 4]), 0))); // 2 -> 3 -> 4 -> (back to 2)
console.log(printCircular(deleteAtPositionCircular(buildCircular([1, 2, 3, 4]), 4))); // 1 -> 2 -> 3 -> 4 -> (back to 1)
