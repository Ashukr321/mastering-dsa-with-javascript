// 35. Delete the node at the end of the doubly circular linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: The last node is reached in O(1) via head.prev, so deletion only requires rewiring the new last node's next to head and head's prev to the new last node.
 *
 * Interview Scenario:
 * "Highlights the main advantage of a doubly circular list over a singly circular one: O(1) tail deletion without any traversal."
 *
 * Example:
 *   Input:  circular list: 1<->2<->3<->(back to 1, doubly), deleteAtEnd()
 *   Output: circular list: 1<->2<->(back to 1, doubly)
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

function deleteAtEndDC(head) {
  if (!head || head.next === head) return null;
  const oldTail = head.prev;
  const newTail = oldTail.prev;
  newTail.next = head;
  head.prev = newTail;
  oldTail.next = null;
  oldTail.prev = null;
  return head;
}

console.log(printDoublyCircular(deleteAtEndDC(buildDoublyCircular([1, 2, 3])))); // 1<->2<->(back to 1, doubly)
console.log(printDoublyCircular(deleteAtEndDC(buildDoublyCircular([1])))); // empty
