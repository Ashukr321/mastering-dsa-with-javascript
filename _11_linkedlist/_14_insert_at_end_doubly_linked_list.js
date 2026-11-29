// 14. Insert the node at end of the doubly linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Appending requires walking to the tail (or using a maintained tail reference) and rewiring the old tail's next and the new node's prev, keeping the backward chain consistent.
 *
 * Interview Scenario:
 * "A common follow-up to the singly-linked-list append question, testing whether the candidate correctly wires the prev pointer as well as next."
 *
 * Example:
 *   Input:  list: null<-1<->2->null, insertAtEnd(3)
 *   Output: null<-1<->2<->3->null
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

function insertAtEndDoubly(head, data) {
  const node = new DNode(data);
  if (!head) return node;
  let tail = head;
  while (tail.next) tail = tail.next;
  tail.next = node;
  node.prev = tail;
  return head;
}

console.log(printDoubly(insertAtEndDoubly(buildDoubly([1, 2]), 3))); // null<-1<->2<->3->null
console.log(printDoubly(insertAtEndDoubly(null, 3))); // null<-3->null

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

const doublyWithTail = new DoublyListWithTail([1, 2]);
doublyWithTail.append(3);
console.log(printDoubly(doublyWithTail.head)); // null<-1<->2<->3->null
