// 2. Insert the node at end of the singly linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Insertion at the tail requires traversing to the last node (the one whose next is null) and rewiring its next pointer to the new node — an O(n) walk followed by an O(1) pointer update.
 *
 * Interview Scenario:
 * "Commonly asked at Microsoft to test whether a candidate naively re-traverses the whole list or maintains a tail pointer to make the append O(1)."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> null, insertAtEnd(3)
 *   Output: 1 -> 2 -> 3 -> null
 */

// Approach 1: Traverse to Tail
// Time: O(n) | Space: O(1)
class ListNode {
  constructor(data, next = null) {
    this.data = data;
    this.next = next;
  }
}

function buildList(values) {
  let head = null;
  for (let i = values.length - 1; i >= 0; i--) head = new ListNode(values[i], head);
  return head;
}

function printList(head) {
  const parts = [];
  for (let node = head; node; node = node.next) parts.push(node.data);
  parts.push('null');
  return parts.join(' -> ');
}

function insertAtEndTraverse(head, data) {
  const node = new ListNode(data);
  if (!head) return node;
  let curr = head;
  while (curr.next) curr = curr.next;
  curr.next = node;
  return head;
}

console.log(printList(insertAtEndTraverse(buildList([1, 2]), 3))); // 1 -> 2 -> 3 -> null
console.log(printList(insertAtEndTraverse(null, 3))); // 3 -> null

// Approach 2: Tail Pointer
// Time: O(1) per append | Space: O(1)
// Keeping a tail reference makes every append O(1).
class LinkedListWithTail {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  insertAtEnd(data) {
    const node = new ListNode(data);
    if (!this.tail) this.head = node;
    else this.tail.next = node;
    this.tail = node;
    return this;
  }
}

const listWithTail = new LinkedListWithTail().insertAtEnd(1).insertAtEnd(2);
listWithTail.insertAtEnd(3);
console.log(printList(listWithTail.head)); // 1 -> 2 -> 3 -> null
