// 19. Update the node at begin in the doubly linked list
/**
 * Pattern Used: Iterative Traversal (Direct Access)
 * Why this pattern: Updating the head's value is a direct O(1) mutation of head.data — no next/prev pointers change since the structure itself is untouched.
 *
 * Interview Scenario:
 * "Used to confirm candidates don't confuse a value update with a structural (insert/delete) operation on a doubly linked list."
 *
 * Example:
 *   Input:  list: null<-1<->2<->3->null, updateAtBegin(9)
 *   Output: null<-9<->2<->3->null
 */

// Approach 1: Direct Update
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

function updateAtBeginDoubly(head, data) {
  if (head) head.data = data;
  return head;
}

console.log(printDoubly(updateAtBeginDoubly(buildDoubly([1, 2, 3]), 9))); // null<-9<->2<->3->null
console.log(printDoubly(updateAtBeginDoubly(null, 9))); // null
