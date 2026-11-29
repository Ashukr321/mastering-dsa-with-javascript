// 4. Delete the node at begin of the singly linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Deleting the head is an O(1) rewire: move the head reference to head.next and let the old head be garbage collected — no traversal is required.
 *
 * Interview Scenario:
 * "A quick sanity check at interviews to confirm the candidate does not forget to null out or lose the reference to the old head before reassigning."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> null, deleteAtBegin()
 *   Output: 2 -> 3 -> null
 */

// Approach 1: Move Head
// Time: O(1) | Space: O(1)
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

function deleteAtBegin(head) {
  if (!head) return null;
  const newHead = head.next;
  head.next = null; // detach old head
  return newHead;
}

console.log(printList(deleteAtBegin(buildList([1, 2, 3])))); // 2 -> 3 -> null
console.log(printList(deleteAtBegin(null))); // null
