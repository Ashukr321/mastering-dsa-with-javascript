// 7. Update the node at begin of the singly linked list
/**
 * Pattern Used: Iterative Traversal (Direct Access)
 * Why this pattern: Updating the head's value requires no pointer rewiring at all — it is a direct O(1) mutation of head.data since the head reference is already available.
 *
 * Interview Scenario:
 * "A quick warm-up question interviewers use to distinguish 'value update' from 'structural update' (insert/delete) in a linked list."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> null, updateAtBegin(9)
 *   Output: 9 -> 2 -> 3 -> null
 */

// Approach 1: Direct Update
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

function updateAtBegin(head, data) {
  if (head) head.data = data;
  return head;
}

console.log(printList(updateAtBegin(buildList([1, 2, 3]), 9))); // 9 -> 2 -> 3 -> null
console.log(printList(updateAtBegin(null, 9))); // null
