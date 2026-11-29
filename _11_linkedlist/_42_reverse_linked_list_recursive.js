// 42. Reverse the linked list using recursive
// LeetCode: https://leetcode.com/problems/reverse-linked-list/
/**
 * Pattern Used: Recursion on Linked Structures
 * Why this pattern: The function recurses to the end of the list first, then, unwinding back up the call stack, flips each node's next pointer to point at its predecessor instead of its successor — a post-order pointer rewire.
 *
 * Interview Scenario:
 * "One of the most asked interview questions overall (LeetCode 206, Reverse Linked List): candidates are usually asked to solve it both iteratively and recursively to show they understand the call-stack trade-off (O(n) space vs O(1))."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> null
 *   Output: 3 -> 2 -> 1 -> null
 */

// Approach 1: Recursion
// Time: O(n) | Space: O(n) call stack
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

// Reverse the rest first, then hang the current node after its old successor.
function reverseRecursive(head) {
  if (!head || !head.next) return head;
  const newHead = reverseRecursive(head.next);
  head.next.next = head;
  head.next = null;
  return newHead;
}

console.log(printList(reverseRecursive(buildList([1, 2, 3])))); // 3 -> 2 -> 1 -> null
console.log(printList(reverseRecursive(null))); // null

// Approach 2: Iterative
// Time: O(n) | Space: O(1)
function reverseIterative(head) {
  let prev = null;
  let curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}

console.log(printList(reverseIterative(buildList([1, 2, 3])))); // 3 -> 2 -> 1 -> null
