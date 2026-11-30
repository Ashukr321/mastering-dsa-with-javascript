// 3. Insert the node at given position in the singly linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: This combines Two Pointer Traversal (walking to the node just before the target index) with pointer rewiring, redirecting the previous node's next to the new node and the new node's next to the old successor.
 *
 * Interview Scenario:
 * "A classic Amazon SDE-1 question used to check boundary-handling: inserting at index 0, at the last index, and at an out-of-range index."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 4 -> null, insertAtPosition(3, index=2)
 *   Output: 1 -> 2 -> 3 -> 4 -> null
 */

// Approach 1: Walk to Previous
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

// index is 0-based; valid range is 0..length. Out-of-range leaves the list unchanged.
function insertAtPosition(head, data, index) {
  if (index < 0) return head;
  if (index === 0) return new ListNode(data, head);
  let prev = head;
  for (let i = 0; prev && i < index - 1; i++) prev = prev.next;
  if (!prev) return head;
  prev.next = new ListNode(data, prev.next);
  return head;
}

console.log(printList(insertAtPosition(buildList([1, 2, 4]), 3, 2))); // 1 -> 2 -> 3 -> 4 -> null
console.log(printList(insertAtPosition(buildList([1, 2]), 3, 2))); // 1 -> 2 -> 3 -> null
console.log(printList(insertAtPosition(buildList([1, 2]), 9, 5))); // 1 -> 2 -> null
