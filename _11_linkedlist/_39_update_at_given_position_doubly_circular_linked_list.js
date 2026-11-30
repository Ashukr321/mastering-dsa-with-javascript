// 39. Update the node at given position in the doubly circular linked list
/**
 * Pattern Used: Iterative Traversal
 * Why this pattern: Traversal from whichever end is closer (using the doubly circular links) reaches the target index, then only its data field is mutated.
 *
 * Interview Scenario:
 * "A minor variant checking whether candidates optimize traversal direction using the available backward pointers."
 *
 * Example:
 *   Input:  circular list: 1<->2<->3<->(back to 1, doubly), updateAtPosition(9, index=1)
 *   Output: circular list: 1<->9<->3<->(back to 1, doubly)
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

function updateAtPositionDC(head, data, index) {
  const length = dcLength(head);
  if (index < 0 || index >= length) return head;
  let node = head;
  if (index <= length / 2) {
    for (let i = 0; i < index; i++) node = node.next;
  } else {
    for (let i = 0; i < length - index; i++) node = node.prev;
  }
  node.data = data;
  return head;
}

console.log(printDoublyCircular(updateAtPositionDC(buildDoublyCircular([1, 2, 3]), 9, 1))); // 1<->9<->3<->(back to 1, doubly)
console.log(printDoublyCircular(updateAtPositionDC(buildDoublyCircular([1, 2, 3, 4, 5]), 9, 4))); // 1<->2<->3<->4<->9<->(back to 1, doubly)
