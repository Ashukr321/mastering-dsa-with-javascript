// 16. Delete the node at begin in doubly linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Removing the head means moving the head reference to head.next and setting that node's prev to null, an O(1) rewire enabled by the backward link.
 *
 * Interview Scenario:
 * "Used to confirm candidates remember to clear the new head's prev pointer, avoiding a dangling reference back to the removed node."
 *
 * Example:
 *   Input:  list: null<-1<->2<->3->null, deleteAtBegin()
 *   Output: null<-2<->3->null
 */

// Approach 1: Move Head
// Time: O(1) | Space: O(1)
class DNode {
  constructor(data) {
    this.data = data;
    this.prev = null;
    this.next = null;
  }
}

function buildDoubly(values) {
  let head = null;
  let tail = null;
  for (const value of values) {
    const node = new DNode(value);
    if (!tail) head = node;
    else {
      tail.next = node;
      node.prev = tail;
    }
    tail = node;
  }
  return head;
}

// Prints forwards and checks every prev link, so a missed back-pointer shows up.
function printDoubly(head) {
  if (!head) return 'null';
  if (head.prev !== null) return 'BROKEN: head.prev is not null';
  const parts = [];
  for (let node = head; node; node = node.next) {
    if (node.next && node.next.prev !== node) return 'BROKEN prev link at ' + node.next.data;
    parts.push(node.data);
  }
  return 'null<-' + parts.join('<->') + '->null';
}

function deleteAtBeginDoubly(head) {
  if (!head) return null;
  const newHead = head.next;
  if (newHead) newHead.prev = null;
  head.next = null;
  return newHead;
}

console.log(printDoubly(deleteAtBeginDoubly(buildDoubly([1, 2, 3])))); // null<-2<->3->null
console.log(printDoubly(deleteAtBeginDoubly(buildDoubly([1])))); // null
