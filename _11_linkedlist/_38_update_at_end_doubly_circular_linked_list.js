// 38. Update the node at end of the doubly circular linked list
/**
 * Pattern Used: Iterative Traversal
 * Why this pattern: The last node is reached in O(1) via head.prev, and its data field is mutated directly with no pointer changes.
 *
 * Interview Scenario:
 * "Tests whether candidates exploit the head.prev shortcut instead of walking the entire circular list to find the tail."
 *
 * Example:
 *   Input:  circular list: 1<->2<->3<->(back to 1, doubly), updateAtEnd(9)
 *   Output: circular list: 1<->2<->9<->(back to 1, doubly)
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

function updateAtEndDC(head, data) {
  if (head) head.prev.data = data;
  return head;
}

console.log(printDoublyCircular(updateAtEndDC(buildDoublyCircular([1, 2, 3]), 9))); // 1<->2<->9<->(back to 1, doubly)
console.log(printDoublyCircular(updateAtEndDC(null, 9))); // empty
