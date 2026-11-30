// 44. Check linked list is palindrome or not
// LeetCode: https://leetcode.com/problems/palindrome-linked-list/
/**
 * Pattern Used: Two Pointer Traversal + In-place Reversal
 * Why this pattern: Fast & Slow pointers find the middle in one pass, the second half is reversed in place (Recursion/Iteration on Linked Structures), and then two pointers walk from both ends comparing values — achieving O(1) extra space instead of copying the list into an array or stack.
 *
 * Interview Scenario:
 * "A frequently asked interview question (LeetCode 234, Palindrome Linked List) specifically used to test whether a candidate can avoid the O(n) space solution and instead reverse half the list in place."
 *
 * Example:
 *   Input:  list: 1 -> 2 -> 3 -> 2 -> 1 -> null
 *   Output: true (palindrome)
 */

// Approach 1: Array Copy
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

function isPalindromeArray(head) {
  const values = [];
  for (let node = head; node; node = node.next) values.push(node.data);
  for (let i = 0, j = values.length - 1; i < j; i++, j--) {
    if (values[i] !== values[j]) return false;
  }
  return true;
}

console.log(isPalindromeArray(buildList([1, 2, 3, 2, 1]))); // true
console.log(isPalindromeArray(buildList([1, 2]))); // false

// Approach 2: Reverse Second Half
// Time: O(n) | Space: O(1)
function reverseFrom(head) {
  let prev = null;
  while (head) {
    const next = head.next;
    head.next = prev;
    prev = head;
    head = next;
  }
  return prev;
}

function isPalindromeInPlace(head) {
  if (!head || !head.next) return true;
  // Find the end of the first half.
  let slow = head;
  let fast = head;
  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  const secondHalf = reverseFrom(slow.next);
  let result = true;
  for (let p = head, q = secondHalf; q; p = p.next, q = q.next) {
    if (p.data !== q.data) {
      result = false;
      break;
    }
  }
  slow.next = reverseFrom(secondHalf); // restore the original list
  return result;
}

const palindromeList = buildList([1, 2, 3, 2, 1]);
console.log(isPalindromeInPlace(palindromeList)); // true
console.log(printList(palindromeList)); // 1 -> 2 -> 3 -> 2 -> 1 -> null
console.log(isPalindromeInPlace(buildList([1, 2, 2, 1]))); // true
console.log(isPalindromeInPlace(buildList([1, 2]))); // false
