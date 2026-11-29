// 17. Delete the node at end of the doubly linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Because each node has a prev pointer, the tail can be removed in O(1) by moving directly to tail.prev and setting its next to null — no forward traversal from head is needed, unlike a singly linked list.
 *
 * Interview Scenario:
 * "Interviewers use this to highlight the practical advantage of a doubly linked list: O(1) tail deletion versus O(n) for a singly linked list."
 *
 * Example:
 *   Input:  list: null<-1<->2<->3->null, deleteAtEnd()
 *   Output: null<-1<->2->null
 */

// Approach 1: Traverse to Tail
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

function deleteAtEndDoubly(head) {
  if (!head || !head.next) return null;
  let tail = head;
  while (tail.next) tail = tail.next;
  tail.prev.next = null;
  tail.prev = null;
  return head;
}

console.log(printDoubly(deleteAtEndDoubly(buildDoubly([1, 2, 3])))); // null<-1<->2->null
console.log(printDoubly(deleteAtEndDoubly(buildDoubly([1])))); // null

// Approach 2: Tail Pointer
// Time: O(1) | Space: O(1)
class DoublyListWithTail {
  constructor(values = []) {
    this.head = null;
    this.tail = null;
    for (const value of values) this.append(value);
  }

  append(data) {
    const node = new DNode(data);
    if (!this.tail) this.head = node;
    else {
      this.tail.next = node;
      node.prev = this.tail;
    }
    this.tail = node;
    return this;
  }
}

// The prev link lets us step back from the tail without walking from head.
function deleteTail(list) {
  if (!list.tail) return list;
  const oldTail = list.tail;
  list.tail = oldTail.prev;
  if (list.tail) list.tail.next = null;
  else list.head = null;
  oldTail.prev = null;
  return list;
}

console.log(printDoubly(deleteTail(new DoublyListWithTail([1, 2, 3])).head)); // null<-1<->2->null
console.log(printDoubly(deleteTail(new DoublyListWithTail([1])).head)); // null
