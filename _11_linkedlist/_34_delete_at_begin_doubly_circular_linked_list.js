// 34. Delete the node the begin in the doubly circular linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Removing the head requires moving head to head.next, updating that node's prev, and rewiring the last node's next to point at the new head — keeping both the loop and backward links consistent.
 *
 * Interview Scenario:
 * "Used to test whether candidates handle the edge case of a single-node circular list correctly (where head, prev, and next should all resolve to the same node or become null)."
 *
 * Example:
 *   Input:  circular list: 1<->2<->3<->(back to 1, doubly), deleteAtBegin()
 *   Output: circular list: 2<->3<->(back to 2, doubly)
 */

// Approach 1: Rewire Tail and Head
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

function deleteAtBeginDC(head) {
  if (!head || head.next === head) return null; // single node -> empty list
  const tail = head.prev;
  const newHead = head.next;
  tail.next = newHead;
  newHead.prev = tail;
  head.next = null;
  head.prev = null;
  return newHead;
}

console.log(printDoublyCircular(deleteAtBeginDC(buildDoublyCircular([1, 2, 3])))); // 2<->3<->(back to 2, doubly)
console.log(printDoublyCircular(deleteAtBeginDC(buildDoublyCircular([1])))); // empty
