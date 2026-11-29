// 47. Intersection of two sorted linked list
// LeetCode: https://leetcode.com/problems/intersection-of-two-linked-lists/ (related)
/**
 * Pattern Used: Two Pointer Traversal (Merge-style Comparison)
 * Why this pattern: Two pointers walk both sorted lists simultaneously; whichever pointer references the smaller value advances, and matching values are collected into the result — the same comparison strategy used to merge two sorted lists, adapted to only keep common elements.
 *
 * Interview Scenario:
 * "A follow-up to the merge-two-sorted-lists question, often asked to test whether candidates can adapt the merge pattern for intersection/union style problems instead of writing a nested O(n*m) loop."
 *
 * Example:
 *   Input:  list1: 1 -> 2 -> 3 -> 4 -> null, list2: 2 -> 4 -> 6 -> null
 *   Output: 2 -> 4 -> null
 */

// Approach 1: Hash Map
// Time: O(n+m) | Space: O(m)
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

// Counts make duplicates match the two-pointer version (each common copy kept once per pair).
function intersectionHashMap(list1, list2) {
  const counts = new Map();
  for (let node = list2; node; node = node.next) counts.set(node.data, (counts.get(node.data) || 0) + 1);
  const dummy = new ListNode(0);
  let tail = dummy;
  for (let node = list1; node; node = node.next) {
    if (counts.get(node.data) > 0) {
      counts.set(node.data, counts.get(node.data) - 1);
      tail.next = new ListNode(node.data);
      tail = tail.next;
    }
  }
  return dummy.next;
}

console.log(printList(intersectionHashMap(buildList([1, 2, 3, 4]), buildList([2, 4, 6])))); // 2 -> 4 -> null

// Approach 2: Two Pointers
// Time: O(n+m) | Space: O(1) extra
function intersectionSorted(list1, list2) {
  const dummy = new ListNode(0);
  let tail = dummy;
  let a = list1;
  let b = list2;
  while (a && b) {
    if (a.data < b.data) a = a.next;
    else if (a.data > b.data) b = b.next;
    else {
      tail.next = new ListNode(a.data);
      tail = tail.next;
      a = a.next;
      b = b.next;
    }
  }
  return dummy.next;
}

console.log(printList(intersectionSorted(buildList([1, 2, 3, 4]), buildList([2, 4, 6])))); // 2 -> 4 -> null
console.log(printList(intersectionSorted(buildList([1, 3]), buildList([2, 4])))); // null
