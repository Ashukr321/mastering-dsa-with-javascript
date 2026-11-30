// 43. Merge two sorted linked list
// LeetCode: https://leetcode.com/problems/merge-two-sorted-lists/
/**
 * Pattern Used: Merge Technique (Two Pointer Merge)
 * Why this pattern: Two pointers walk the two sorted lists in tandem; at each step the smaller head node is spliced onto the result and only that pointer advances — the same merge step used in merge sort, but done via pointer rewiring instead of extra array storage.
 *
 * Interview Scenario:
 * "A very common interview question (LeetCode 21, Merge Two Sorted Lists) used to test whether candidates can merge in-place with O(1) extra space instead of copying values into a new array and re-sorting."
 *
 * Example:
 *   Input:  list1: 1 -> 3 -> 5 -> null, list2: 2 -> 4 -> 6 -> null
 *   Output: 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> null
 */

// Approach 1: Collect and Sort
// Time: O((n+m) log(n+m)) | Space: O(n+m)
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

function mergeBySorting(list1, list2) {
  const values = [];
  for (let node = list1; node; node = node.next) values.push(node.data);
  for (let node = list2; node; node = node.next) values.push(node.data);
  return buildList(values.sort((a, b) => a - b));
}

console.log(printList(mergeBySorting(buildList([1, 3, 5]), buildList([2, 4, 6])))); // 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> null

// Approach 2: Two Pointer Merge
// Time: O(n+m) | Space: O(1)
// Splice existing nodes onto a dummy head; no new nodes are created.
function mergeTwoSorted(list1, list2) {
  const dummy = new ListNode(0);
  let tail = dummy;
  let a = list1;
  let b = list2;
  while (a && b) {
    if (a.data <= b.data) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }
    tail = tail.next;
  }
  tail.next = a || b;
  return dummy.next;
}

console.log(printList(mergeTwoSorted(buildList([1, 3, 5]), buildList([2, 4, 6])))); // 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> null
console.log(printList(mergeTwoSorted(null, buildList([1, 2])))); // 1 -> 2 -> null
