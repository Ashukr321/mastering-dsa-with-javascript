// 36. Delete the node at given position in the doubly circular linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: After locating the target node, its prev and next neighbors are directly rewired to reference each other, bypassing the removed node while preserving the circular, bidirectional chain.
 *
 * Interview Scenario:
 * "A common follow-up to the LRU cache doubly linked list question, extended to a circular structure."
 *
 * Example:
 *   Input:  circular list: 1<->2<->3<->4<->(back to 1, doubly), deleteAtPosition(index=2)
 *   Output: circular list: 1<->2<->4<->(back to 1, doubly)
 */

// Approach 1: Unlink Node
// Time: O(n) | Space: O(1)
class DCNode {
  constructor(data) {
    this.data = data;
    this.prev = null;
    this.next = null;
  }
}

function buildDoublyCircular(values) {
  if (!values.length) return null;
  const head = new DCNode(values[0]);
  head.prev = head;
  head.next = head;
  for (let i = 1; i < values.length; i++) {
    const node = new DCNode(values[i]);
    const tail = head.prev;
    tail.next = node;
    node.prev = tail;
    node.next = head;
    head.prev = node;
  }
  return head;
}

// Stops once we are back at head; also checks every prev link.
function printDoublyCircular(head) {
  if (!head) return 'empty';
  const parts = [];
  let node = head;
  do {
    if (node.next.prev !== node) return 'BROKEN prev link at ' + node.next.data;
    parts.push(node.data);
    node = node.next;
  } while (node !== head);
  return parts.join('<->') + '<->(back to ' + head.data + ', doubly)';
}

function dcLength(head) {
  if (!head) return 0;
  let count = 0;
  let node = head;
  do {
    count++;
    node = node.next;
  } while (node !== head);
  return count;
}

// index is 0-based; out-of-range leaves the list unchanged.
function deleteAtPositionDC(head, index) {
  const length = dcLength(head);
  if (index < 0 || index >= length) return head;
  if (length === 1) return null;
  let node = head;
  if (index <= length / 2) {
    for (let i = 0; i < index; i++) node = node.next;
  } else {
    for (let i = 0; i < length - index; i++) node = node.prev;
  }
  const newHead = index === 0 ? head.next : head;
  node.prev.next = node.next;
  node.next.prev = node.prev;
  node.next = null;
  node.prev = null;
  return newHead;
}

console.log(printDoublyCircular(deleteAtPositionDC(buildDoublyCircular([1, 2, 3, 4]), 2))); // 1<->2<->4<->(back to 1, doubly)
console.log(printDoublyCircular(deleteAtPositionDC(buildDoublyCircular([1, 2, 3, 4]), 0))); // 2<->3<->4<->(back to 2, doubly)
console.log(printDoublyCircular(deleteAtPositionDC(buildDoublyCircular([1]), 0))); // empty
