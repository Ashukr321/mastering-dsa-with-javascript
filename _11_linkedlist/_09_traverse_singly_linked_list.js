// 9. Traverse the singly linked list
/**
 * Pattern Used: Iterative Traversal
 * Why this pattern: Visiting every node exactly once by following next references from head until null is the foundational access pattern every other linked list operation builds on.
 *
 * Interview Scenario:
 * "The very first linked list question in almost every interview: 'print all elements of the list' — used to confirm the candidate understands the next-pointer chain."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> null
 *   Output: printed sequence: 1 2 3
 */

// Approach 1: Iterative
// Time: O(n) | Space: O(1) extra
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

function traverseIterative(head) {
  const values = [];
  for (let node = head; node; node = node.next) values.push(node.data);
  return values.join(' ');
}

console.log(traverseIterative(buildList([1, 2, 3]))); // 1 2 3

// Approach 2: Recursion
// Time: O(n) | Space: O(n) call stack
function traverseRecursive(head) {
  if (!head) return '';
  const rest = traverseRecursive(head.next);
  return rest ? head.data + ' ' + rest : String(head.data);
}

console.log(traverseRecursive(buildList([1, 2, 3]))); // 1 2 3
