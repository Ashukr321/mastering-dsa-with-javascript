// 37. Update the node at the begin in the doubly circular linked list
/**
 * Pattern Used: Iterative Traversal (Direct Access)
 * Why this pattern: Updating the head's value is an O(1) data mutation; none of the circular or bidirectional pointers are touched.
 *
 * Interview Scenario:
 * "Confirms candidates isolate value updates from structural changes even in the most complex list variant."
 *
 * Example:
 *   Input:  circular list: 1<->2<->3<->(back to 1, doubly), updateAtBegin(9)
 *   Output: circular list: 9<->2<->3<->(back to 9, doubly)
 */

// Approach 1: Direct Update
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

function updateAtBeginDC(head, data) {
  if (head) head.data = data;
  return head;
}

console.log(printDoublyCircular(updateAtBeginDC(buildDoublyCircular([1, 2, 3]), 9))); // 9<->2<->3<->(back to 9, doubly)
