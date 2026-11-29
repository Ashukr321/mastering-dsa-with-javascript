// 6. Delete the node at given position in the singly linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Deletion at an arbitrary index uses Two Pointer Traversal to locate the node before the target, then rewires its next pointer to skip over (bypass) the node being removed.
 *
 * Interview Scenario:
 * "A very common whiteboard question to test pointer manipulation without extra memory: delete the k-th node given only the head reference."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> 4 -> null, deleteAtPosition(index=2)
 *   Output: 1 -> 2 -> 4 -> null
 */

// Approach 1: Bypass Node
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

// index is 0-based; out-of-range leaves the list unchanged.
function deleteAtPosition(head, index) {
  if (!head || index < 0) return head;
  if (index === 0) return head.next;
  let prev = head;
  for (let i = 0; prev && i < index - 1; i++) prev = prev.next;
  if (!prev || !prev.next) return head;
  prev.next = prev.next.next;
  return head;
}

console.log(printList(deleteAtPosition(buildList([1, 2, 3, 4]), 2))); // 1 -> 2 -> 4 -> null
console.log(printList(deleteAtPosition(buildList([1, 2]), 0))); // 2 -> null
console.log(printList(deleteAtPosition(buildList([1, 2]), 7))); // 1 -> 2 -> null
