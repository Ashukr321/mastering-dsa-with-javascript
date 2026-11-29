// 33. Insert the node at given position in the doubly circular linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Traversal (choosing the shorter direction thanks to the doubly circular structure) locates the target index, then next/prev pointers on the new node and its two neighbors are rewired to splice it in.
 *
 * Interview Scenario:
 * "A senior-level pointer manipulation question combining every complexity of linked lists: circularity, bidirectionality, and positional insertion."
 *
 * Example:
 *   Input:  circular list: 1<->2<->4<->(back to 1, doubly), insertAtPosition(3, index=2)
 *   Output: circular list: 1<->2<->3<->4<->(back to 1, doubly)
 */

// Approach 1: Closer Direction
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

// index is 0-based; valid range is 0..length. Out-of-range leaves the list unchanged.
function insertAtPositionDC(head, data, index) {
  const length = dcLength(head);
  if (index < 0 || index > length) return head;
  const node = new DCNode(data);
  if (!head) {
    node.next = node;
    node.prev = node;
    return node;
  }
  // Find the node that will follow the new one, walking from the nearer side.
  let successor = head;
  if (index <= length / 2) {
    for (let i = 0; i < index; i++) successor = successor.next;
  } else {
    for (let i = 0; i < length - index; i++) successor = successor.prev;
  }
  node.prev = successor.prev;
  node.next = successor;
  successor.prev.next = node;
  successor.prev = node;
  return index === 0 ? node : head;
}

console.log(printDoublyCircular(insertAtPositionDC(buildDoublyCircular([1, 2, 4]), 3, 2))); // 1<->2<->3<->4<->(back to 1, doubly)
console.log(printDoublyCircular(insertAtPositionDC(buildDoublyCircular([1, 2]), 0, 0))); // 0<->1<->2<->(back to 0, doubly)
console.log(printDoublyCircular(insertAtPositionDC(buildDoublyCircular([1, 2]), 3, 2))); // 1<->2<->3<->(back to 1, doubly)
console.log(printDoublyCircular(insertAtPositionDC(buildDoublyCircular([1, 2]), 9, 5))); // 1<->2<->(back to 1, doubly)
