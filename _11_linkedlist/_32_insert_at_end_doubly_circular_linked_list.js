// 32. Insert the node at end of the doubly circular linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Because the head's prev already points at the last node (circular + doubly), the tail is reached in O(1), and inserting after it only requires rewiring next/prev on three nodes.
 *
 * Interview Scenario:
 * "Tests whether candidates realize a doubly circular list gives O(1) access to the tail via head.prev, avoiding a full traversal."
 *
 * Example:
 *   Input:  circular list: 1<->2<->(back to 1, doubly), insertAtEnd(3)
 *   Output: circular list: 1<->2<->3<->(back to 1, doubly)
 */

// Approach 1: Tail via head.prev
// Time: O(1) | Space: O(1)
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

function insertAtEndDC(head, data) {
  const node = new DCNode(data);
  if (!head) {
    node.next = node;
    node.prev = node;
    return node;
  }
  const tail = head.prev;
  node.prev = tail;
  node.next = head;
  tail.next = node;
  head.prev = node;
  return head;
}

console.log(printDoublyCircular(insertAtEndDC(buildDoublyCircular([1, 2]), 3))); // 1<->2<->3<->(back to 1, doubly)
console.log(printDoublyCircular(insertAtEndDC(null, 3))); // 3<->(back to 3, doubly)
