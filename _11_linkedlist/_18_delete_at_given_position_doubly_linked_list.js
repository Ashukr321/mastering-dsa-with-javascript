// 18. Delete the node at given position in doubly linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: After traversing to the target node, its prev and next neighbors are rewired to point at each other directly, bypassing the removed node in both directions.
 *
 * Interview Scenario:
 * "A common LRU-cache-style interview sub-problem: removing an arbitrary node from a doubly linked list in O(1) once you already hold a reference to it."
 *
 * Example:
 *   Input:  list: null<-1<->2<->3<->4->null, deleteAtPosition(index=2)
 *   Output: null<-1<->2<->4->null
 */

// Approach 1: Unlink Node
// Time: O(n) to find, O(1) to unlink | Space: O(1)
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

// index is 0-based; out-of-range leaves the list unchanged.
function deleteAtPositionDoubly(head, index) {
  if (!head || index < 0) return head;
  let node = head;
  for (let i = 0; node && i < index; i++) node = node.next;
  if (!node) return head;
  if (node.prev) node.prev.next = node.next;
  else head = node.next;
  if (node.next) node.next.prev = node.prev;
  node.prev = null;
  node.next = null;
  return head;
}

console.log(printDoubly(deleteAtPositionDoubly(buildDoubly([1, 2, 3, 4]), 2))); // null<-1<->2<->4->null
console.log(printDoubly(deleteAtPositionDoubly(buildDoubly([1, 2]), 0))); // null<-2->null
console.log(printDoubly(deleteAtPositionDoubly(buildDoubly([1, 2]), 5))); // null<-1<->2->null
