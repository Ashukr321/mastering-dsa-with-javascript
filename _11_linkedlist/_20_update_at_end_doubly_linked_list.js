// 20. Update the node at end of the doubly linked list
/**
 * Pattern Used: Iterative Traversal
 * Why this pattern: Because the tail is reachable directly (or via one backward step from a tail pointer), updating its value is an O(1)/O(n) traversal followed by a plain data mutation, with no pointer rewiring.
 *
 * Interview Scenario:
 * "Tests whether candidates leverage the doubly linked list's tail-adjacent prev pointer instead of walking the whole list from head."
 *
 * Example:
 *   Input:  list: null<-1<->2<->3->null, updateAtEnd(9)
 *   Output: null<-1<->2<->9->null
 */

// Approach 1: Walk to Tail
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

function updateAtEndDoubly(head, data) {
  if (!head) return head;
  let tail = head;
  while (tail.next) tail = tail.next;
  tail.data = data;
  return head;
}

console.log(printDoubly(updateAtEndDoubly(buildDoubly([1, 2, 3]), 9))); // null<-1<->2<->9->null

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

function updateTail(list, data) {
  if (list.tail) list.tail.data = data;
  return list;
}

console.log(printDoubly(updateTail(new DoublyListWithTail([1, 2, 3]), 9).head)); // null<-1<->2<->9->null
console.log(printDoubly(updateTail(new DoublyListWithTail(), 9).head)); // null
