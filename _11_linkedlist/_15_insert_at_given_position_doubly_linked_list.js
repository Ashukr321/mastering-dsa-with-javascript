// 15. Insert the node at given position in the doubly linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Traversal locates the node at the target position, then four pointers (new node's next/prev and the two neighbors' next/prev) are rewired to splice the node in while preserving both directions of traversal.
 *
 * Interview Scenario:
 * "A step up from the singly linked list version, used at interviews to check the candidate can manage four pointer updates correctly without breaking the list in either direction."
 *
 * Example:
 *   Input:  list: null<-1<->2<->4->null, insertAtPosition(3, index=2)
 *   Output: null<-1<->2<->3<->4->null
 */

// Approach 1: Splice In
// Time: O(n) | Space: O(1)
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

// index is 0-based; valid range is 0..length. Out-of-range leaves the list unchanged.
function insertAtPositionDoubly(head, data, index) {
  if (index < 0) return head;
  const node = new DNode(data);
  if (index === 0) {
    node.next = head;
    if (head) head.prev = node;
    return node;
  }
  let prev = head;
  for (let i = 0; prev && i < index - 1; i++) prev = prev.next;
  if (!prev) return head;
  node.prev = prev;
  node.next = prev.next;
  if (prev.next) prev.next.prev = node;
  prev.next = node;
  return head;
}

console.log(printDoubly(insertAtPositionDoubly(buildDoubly([1, 2, 4]), 3, 2))); // null<-1<->2<->3<->4->null
console.log(printDoubly(insertAtPositionDoubly(buildDoubly([1, 2]), 3, 2))); // null<-1<->2<->3->null
console.log(printDoubly(insertAtPositionDoubly(buildDoubly([1, 2]), 9, 5))); // null<-1<->2->null
