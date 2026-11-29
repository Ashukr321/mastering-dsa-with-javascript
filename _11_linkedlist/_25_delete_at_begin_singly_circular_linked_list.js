// 25. Delete the node at the begin of the singly circular linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Removing the head requires moving head to head.next and also rewiring the last node's next to point at the new head, so the circular chain is not broken.
 *
 * Interview Scenario:
 * "A favorite trick question: interviewers check whether the candidate remembers to re-point the last node when the head of a circular list changes."
 *
 * Example:
 *   Input:  circular list: 1 -> 2 -> 3 -> (back to 1), deleteAtBegin()
 *   Output: circular list: 2 -> 3 -> (back to 2)
 */

// Approach 1: Find Tail
// Time: O(n) | Space: O(1)
class CNode {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function buildCircular(values) {
  if (!values.length) return null;
  const head = new CNode(values[0]);
  let tail = head;
  for (let i = 1; i < values.length; i++) {
    tail.next = new CNode(values[i]);
    tail = tail.next;
  }
  tail.next = head;
  return head;
}

// do...while stops once we are back at head, so printing always terminates.
function printCircular(head) {
  if (!head) return 'empty';
  const parts = [];
  let node = head;
  do {
    parts.push(node.data);
    node = node.next;
    if (!node) return 'BROKEN: list is not circular';
  } while (node !== head);
  return parts.join(' -> ') + ' -> (back to ' + head.data + ')';
}

function deleteAtBeginCircular(head) {
  if (!head || head.next === head) return null;
  let tail = head;
  while (tail.next !== head) tail = tail.next;
  tail.next = head.next;
  return head.next;
}

console.log(printCircular(deleteAtBeginCircular(buildCircular([1, 2, 3])))); // 2 -> 3 -> (back to 2)
console.log(printCircular(deleteAtBeginCircular(buildCircular([1])))); // empty

// Approach 2: Copy Next Trick
// Time: O(1) | Space: O(1)
// Copy the second node's data into head and unlink the second node instead.
function deleteAtBeginCircularO1(head) {
  if (!head || head.next === head) return null;
  head.data = head.next.data;
  head.next = head.next.next;
  return head;
}

console.log(printCircular(deleteAtBeginCircularO1(buildCircular([1, 2, 3])))); // 2 -> 3 -> (back to 2)
console.log(printCircular(deleteAtBeginCircularO1(buildCircular([1, 2])))); // 2 -> (back to 2)
