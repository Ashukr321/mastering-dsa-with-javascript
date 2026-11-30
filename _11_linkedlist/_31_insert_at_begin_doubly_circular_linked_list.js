// 31. Insert the node at begin in the doubly circular linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Inserting at the head requires four pointer updates: the new node's next/prev, the old head's prev, and the last node's next — all while preserving both the circularity and the backward links.
 *
 * Interview Scenario:
 * "One of the trickiest pointer-rewiring interview questions: candidates must juggle both circular wrap-around and bidirectional links at once."
 *
 * Example:
 *   Input:  circular list: 2<->3<->(back to 2, doubly), insertAtBegin(1)
 *   Output: circular list: 1<->2<->3<->(back to 1, doubly)
 */

// Approach 1: Splice Before Head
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

function insertAtBeginDC(head, data) {
  const node = new DCNode(data);
  if (!head) {
    node.next = node;
    node.prev = node;
    return node;
  }
  const tail = head.prev;
  node.next = head;
  node.prev = tail;
  tail.next = node;
  head.prev = node;
  return node;
}

console.log(printDoublyCircular(insertAtBeginDC(buildDoublyCircular([2, 3]), 1))); // 1<->2<->3<->(back to 1, doubly)
console.log(printDoublyCircular(insertAtBeginDC(null, 1))); // 1<->(back to 1, doubly)
