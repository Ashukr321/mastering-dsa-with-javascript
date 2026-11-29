// 12. Find the midNode of the singly linked list
// LeetCode: https://leetcode.com/problems/middle-of-the-linked-list/
/**
 * Pattern Used: Fast & Slow Pointers (Floyd's Tortoise and Hare)
 * Why this pattern: Moving a fast pointer two steps for every one step of the slow pointer means that when fast reaches the end, slow lands exactly on the middle — found in a single pass instead of counting the length first.
 *
 * Interview Scenario:
 * "A very common interview question at Google/Amazon: 'find the middle of a linked list without knowing its length in advance and in a single traversal.'"
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> 4 -> 5 -> null
 *   Output: Node(3)
 */

// Approach 1: Count Length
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

// Two passes: count, then walk floor(n / 2) steps (second middle for even n).
function middleByCount(head) {
  let length = 0;
  for (let node = head; node; node = node.next) length++;
  let mid = head;
  for (let i = 0; i < Math.floor(length / 2); i++) mid = mid.next;
  return mid;
}

console.log(middleByCount(buildList([1, 2, 3, 4, 5])).data); // 3
console.log(middleByCount(buildList([1, 2, 3, 4, 5, 6])).data); // 4

// Approach 2: Fast & Slow Pointers
// Time: O(n) | Space: O(1)
function middleFastSlow(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

console.log(middleFastSlow(buildList([1, 2, 3, 4, 5])).data); // 3
console.log(middleFastSlow(buildList([1, 2, 3, 4, 5, 6])).data); // 4
console.log(middleFastSlow(null)); // null
