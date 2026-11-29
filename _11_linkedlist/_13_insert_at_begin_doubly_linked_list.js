// 13. Insert the node at doubly linked list at begin
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Inserting at the head of a doubly linked list requires rewiring both the new node's next (to the old head) and the old head's prev (back to the new node), an O(1) operation using the extra backward link.
 *
 * Interview Scenario:
 * "Asked to see if candidates remember doubly linked lists need twice the pointer updates of a singly linked list — missing the prev update is the classic bug interviewers look for."
 *
 * Example:
 *   Input:  list: null<-2<->3->null, insertAtBegin(1)
 *   Output: null<-1<->2<->3->null
 */

// Approach 1: Head Insert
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

function insertAtBeginDoubly(head, data) {
  const node = new DNode(data);
  node.next = head;
  if (head) head.prev = node;
  return node;
}

console.log(printDoubly(insertAtBeginDoubly(buildDoubly([2, 3]), 1))); // null<-1<->2<->3->null
console.log(printDoubly(insertAtBeginDoubly(null, 1))); // null<-1->null
