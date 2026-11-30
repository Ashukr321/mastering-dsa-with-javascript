// 46. Remove duplicate in the sorted linked list
// LeetCode: https://leetcode.com/problems/remove-duplicates-from-sorted-list/
/**
 * Pattern Used: In-place Pointer Rewiring (Two Pointer Traversal)
 * Why this pattern: Because the list is sorted, duplicate values are always adjacent, so a single traversal pointer only needs to compare the current node to the next one and rewire next to skip over any repeats.
 *
 * Interview Scenario:
 * "A common warm-up question (LeetCode 83, Remove Duplicates from Sorted List) used to check that candidates exploit the sorted property instead of using a hash set, which would need extra space."
 *
 * Example:
 *   Input:  list: 1 -> 1 -> 2 -> 3 -> 3 -> null
 *   Output: 1 -> 2 -> 3 -> null
 */

// Approach 1: Skip Duplicates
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

function removeDuplicatesSorted(head) {
  let curr = head;
  while (curr && curr.next) {
    if (curr.data === curr.next.data) curr.next = curr.next.next;
    else curr = curr.next;
  }
  return head;
}

console.log(printList(removeDuplicatesSorted(buildList([1, 1, 2, 3, 3])))); // 1 -> 2 -> 3 -> null
console.log(printList(removeDuplicatesSorted(buildList([2, 2, 2])))); // 2 -> null
