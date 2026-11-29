// 11. Print the sum of the all the node data
/**
 * Pattern Used: Iterative Traversal / Accumulator Pattern
 * Why this pattern: A single pass through the list accumulates a running total in a variable, since there is no indexed access to sum values in bulk.
 *
 * Interview Scenario:
 * "A simple aggregation question used as a lead-in before harder problems, checking comfort with traversal plus an accumulator."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> null
 *   Output: 6
 */

// Approach 1: Accumulator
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

function sumOfList(head) {
  let sum = 0;
  for (let node = head; node; node = node.next) sum += node.data;
  return sum;
}

console.log(sumOfList(buildList([1, 2, 3]))); // 6
console.log(sumOfList(null)); // 0
