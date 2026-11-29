// 45. Delete the loop in the linked list
// LeetCode: https://leetcode.com/problems/linked-list-cycle-ii/ (related - find cycle start)
/**
 * Pattern Used: Fast & Slow Pointers + Pointer Rewiring (Floyd's Cycle Detection & Removal)
 * Why this pattern: After the fast/slow pointers meet inside a cycle, one pointer is reset to head and both advance one step at a time until they meet again at the cycle's start node; the loop is then broken by rewiring the node just before the start to point to null.
 *
 * Interview Scenario:
 * "A harder follow-up to the cycle-detection question (related to LeetCode 142, Linked List Cycle II), often asked at Amazon/Microsoft to test if candidates can not only detect but also repair a corrupted list."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> 4 -> (4 points back to 2, forming a cycle)
 *   Output: 1 -> 2 -> 3 -> 4 -> null (cycle removed)
 */

// Approach 1: Hash Set
// Time: O(n) | Space: O(n)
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

// pos = index the tail links back to (-1 for no cycle).
function buildListWithCycle(values, pos) {
  const head = buildList(values);
  if (pos < 0 || !head) return head;
  let tail = head;
  let target = null;
  for (let i = 0; tail; i++) {
    if (i === pos) target = tail;
    if (!tail.next) break;
    tail = tail.next;
  }
  tail.next = target;
  return head;
}

function removeLoopHashSet(head) {
  const seen = new Set();
  let prev = null;
  for (let node = head; node; node = node.next) {
    if (seen.has(node)) {
      prev.next = null; // prev is the last node of the loop
      break;
    }
    seen.add(node);
    prev = node;
  }
  return head;
}

console.log(printList(removeLoopHashSet(buildListWithCycle([1, 2, 3, 4], 1)))); // 1 -> 2 -> 3 -> 4 -> null

// Approach 2: Floyd's Algorithm
// Time: O(n) | Space: O(1)
function removeLoopFloyd(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) break;
  }
  if (!fast || !fast.next) return head; // no loop
  // Pointers moving one step from head and from the meeting point meet at the loop start.
  let start = head;
  while (start !== slow) {
    start = start.next;
    slow = slow.next;
  }
  let last = start;
  while (last.next !== start) last = last.next;
  last.next = null;
  return head;
}

console.log(printList(removeLoopFloyd(buildListWithCycle([1, 2, 3, 4], 1)))); // 1 -> 2 -> 3 -> 4 -> null
console.log(printList(removeLoopFloyd(buildListWithCycle([1, 2, 3], 0)))); // 1 -> 2 -> 3 -> null
console.log(printList(removeLoopFloyd(buildListWithCycle([1, 2, 3], -1)))); // 1 -> 2 -> 3 -> null
