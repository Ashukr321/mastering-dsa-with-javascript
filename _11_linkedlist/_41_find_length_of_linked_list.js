// 41. Find the length of the linked list
/**
 * Pattern Used: Iterative Traversal
 * Why this pattern: A counter is incremented once per node while walking from head to null, since there is no length property maintained on the list itself.
 *
 * Interview Scenario:
 * "A simple building-block question, often a precursor to problems like finding the k-th node from the end or the intersection point of two lists."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> null
 *   Output: 3
 */

// Approach 1: Iterative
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

function lengthIterative(head) {
  let count = 0;
  for (let node = head; node; node = node.next) count++;
  return count;
}

console.log(lengthIterative(buildList([1, 2, 3]))); // 3
console.log(lengthIterative(null)); // 0

// Approach 2: Recursion
// Time: O(n) | Space: O(n) call stack
function lengthRecursive(head) {
  return head ? 1 + lengthRecursive(head.next) : 0;
}

console.log(lengthRecursive(buildList([1, 2, 3]))); // 3
