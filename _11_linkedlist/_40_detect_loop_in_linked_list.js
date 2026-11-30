// 40. Detect the loop in the linked list
// LeetCode: https://leetcode.com/problems/linked-list-cycle/
/**
 * Pattern Used: Fast & Slow Pointers (Floyd's Cycle Detection)
 * Why this pattern: Advancing a slow pointer by one and a fast pointer by two guarantees that if a cycle exists, the fast pointer eventually laps the slow pointer and they meet; if the list is acyclic, fast simply reaches null.
 *
 * Interview Scenario:
 * "A staple linked list question at nearly every FAANG interview: 'determine if a linked list has a cycle using O(1) extra space' (LeetCode 141, Linked List Cycle)."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> 4 -> (4 points back to 2, forming a cycle)
 *   Output: true (loop detected)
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

function hasCycleHashSet(head) {
  const seen = new Set();
  for (let node = head; node; node = node.next) {
    if (seen.has(node)) return true;
    seen.add(node);
  }
  return false;
}

console.log(hasCycleHashSet(buildListWithCycle([1, 2, 3, 4], 1))); // true
console.log(hasCycleHashSet(buildListWithCycle([1, 2, 3, 4], -1))); // false

// Approach 2: Fast & Slow Pointers
// Time: O(n) | Space: O(1)
function hasCycleFloyd(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

console.log(hasCycleFloyd(buildListWithCycle([1, 2, 3, 4], 1))); // true
console.log(hasCycleFloyd(buildListWithCycle([1, 2, 3, 4], -1))); // false
console.log(hasCycleFloyd(null)); // false
