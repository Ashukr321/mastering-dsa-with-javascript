// 8. Update at end of the singly linked list
/**
 * Pattern Used: Iterative Traversal
 * Why this pattern: Updating the tail's value requires walking to the last node (next === null) and mutating its data field in place — no pointers are rewired, only the value changes.
 *
 * Interview Scenario:
 * "Used to check that candidates don't over-engineer a value update into a delete-and-reinsert operation."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> null, updateAtEnd(9)
 *   Output: 1 -> 2 -> 9 -> null
 */

// Approach 1: Walk to Tail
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

function updateAtEnd(head, data) {
  if (!head) return head;
  let tail = head;
  while (tail.next) tail = tail.next;
  tail.data = data;
  return head;
}

console.log(printList(updateAtEnd(buildList([1, 2, 3]), 9))); // 1 -> 2 -> 9 -> null
console.log(printList(updateAtEnd(buildList([1]), 9))); // 9 -> null
