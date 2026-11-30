// 10. Search the node in the singly linked list
/**
 * Pattern Used: Linear Search via Traversal
 * Why this pattern: Since a linked list has no random access/indexing, finding a value requires a sequential scan comparing each node's data to the target until a match or the end is reached.
 *
 * Interview Scenario:
 * "Asked to test whether candidates understand why binary search cannot be applied to a linked list even if the data is sorted."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> null, search(2)
 *   Output: true (found at index 1)
 */

// Approach 1: Linear Search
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

// Returns the 0-based index of target, or -1 if absent.
function searchList(head, target) {
  let index = 0;
  for (let node = head; node; node = node.next, index++) {
    if (node.data === target) return index;
  }
  return -1;
}

const foundAt = searchList(buildList([1, 2, 3]), 2);
console.log(foundAt !== -1, foundAt); // true 1
console.log(searchList(buildList([1, 2, 3]), 5) !== -1); // false
