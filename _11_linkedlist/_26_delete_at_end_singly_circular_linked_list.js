// 26. Delete the node at end of the singly circular linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Deleting the last node requires traversing to the second-last node (the one whose next.next is head) and rewiring its next to point directly at head, preserving circularity.
 *
 * Interview Scenario:
 * "Used to check candidates can identify the 'last node' in a circular list, since there is no null terminator to stop at."
 *
 * Example:
 *   Input:  circular list: 1 -> 2 -> 3 -> (back to 1), deleteAtEnd()
 *   Output: circular list: 1 -> 2 -> (back to 1)
 */

// Approach 1: Find Second Last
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

function deleteAtEndCircular(head) {
  if (!head || head.next === head) return null;
  let prev = head;
  while (prev.next.next !== head) prev = prev.next;
  prev.next = head;
  return head;
}

console.log(printCircular(deleteAtEndCircular(buildCircular([1, 2, 3])))); // 1 -> 2 -> (back to 1)
console.log(printCircular(deleteAtEndCircular(buildCircular([1, 2])))); // 1 -> (back to 1)
console.log(printCircular(deleteAtEndCircular(buildCircular([1])))); // empty
