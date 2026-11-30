// 5. Delete the node at end of the singly linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Deleting the tail requires traversing to the second-last node and rewiring its next pointer to null, since a singly linked list cannot look backwards from the last node.
 *
 * Interview Scenario:
 * "Frequently used at Adobe/Amazon to test whether the candidate keeps a 'previous' pointer while walking, since the singly linked list offers no backward reference."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> null, deleteAtEnd()
 *   Output: 1 -> 2 -> null
 */

// Approach 1: Track Previous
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

function deleteAtEnd(head) {
  if (!head || !head.next) return null;
  let prev = head;
  while (prev.next.next) prev = prev.next;
  prev.next = null;
  return head;
}

console.log(printList(deleteAtEnd(buildList([1, 2, 3])))); // 1 -> 2 -> null
console.log(printList(deleteAtEnd(buildList([1])))); // null
