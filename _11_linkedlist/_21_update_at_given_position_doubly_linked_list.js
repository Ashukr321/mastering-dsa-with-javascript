// 21. Update the node at given position in the doubly linked list
/**
 * Pattern Used: Iterative Traversal
 * Why this pattern: Locating the node at the given index (walking from whichever end is closer) and mutating its data field in place — the prev/next links stay untouched.
 *
 * Interview Scenario:
 * "A minor variation used to check that candidates can pick the shorter traversal direction (from head or tail) when the list is doubly linked."
 *
 * Example:
 *   Input:  list: null<-1<->2<->3->null, updateAtPosition(9, index=1)
 *   Output: null<-1<->9<->3->null
 */

// Approach 1: Walk from Head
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

function updateAtPositionDoubly(head, data, index) {
  if (index < 0) return head;
  let node = head;
  for (let i = 0; node && i < index; i++) node = node.next;
  if (node) node.data = data;
  return head;
}

console.log(printDoubly(updateAtPositionDoubly(buildDoubly([1, 2, 3]), 9, 1))); // null<-1<->9<->3->null
console.log(printDoubly(updateAtPositionDoubly(buildDoubly([1, 2, 3]), 9, 7))); // null<-1<->2<->3->null

// Approach 2: Closer End
// Time: O(n/2) with known tail and size | Space: O(1)
class DoublyListWithTail {
  constructor(values = []) {
    this.head = null;
    this.tail = null;
    this.size = 0;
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
    this.size++;
    return this;
  }
}

// With head, tail and size known, walk from whichever end is nearer.
function updateFromCloserEnd(list, data, index) {
  if (index < 0 || index >= list.size) return list;
  let node;
  if (index < list.size / 2) {
    node = list.head;
    for (let i = 0; i < index; i++) node = node.next;
  } else {
    node = list.tail;
    for (let i = list.size - 1; i > index; i--) node = node.prev;
  }
  node.data = data;
  return list;
}

console.log(printDoubly(updateFromCloserEnd(new DoublyListWithTail([1, 2, 3]), 9, 1).head)); // null<-1<->9<->3->null
console.log(printDoubly(updateFromCloserEnd(new DoublyListWithTail([1, 2, 3, 4, 5]), 9, 4).head)); // null<-1<->2<->3<->4<->9->null
