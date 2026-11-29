// 29. Update the node at end of the singly circular linked list
/**
 * Pattern Used: Iterative Traversal
 * Why this pattern: Updating the last node's value requires traversing until next points back to head (the circular 'end' condition), then mutating that node's data in place.
 *
 * Interview Scenario:
 * "Tests whether the candidate correctly identifies the terminating condition (next === head) rather than looking for a null."
 *
 * Example:
 *   Input:  circular list: 1 -> 2 -> 3 -> (back to 1), updateAtEnd(9)
 *   Output: circular list: 1 -> 2 -> 9 -> (back to 1)
 */

// Approach 1: Walk to Tail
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

function updateAtEndCircular(head, data) {
  if (!head) return head;
  let tail = head;
  while (tail.next !== head) tail = tail.next; // circular end condition, not null
  tail.data = data;
  return head;
}

console.log(printCircular(updateAtEndCircular(buildCircular([1, 2, 3]), 9))); // 1 -> 2 -> 9 -> (back to 1)
console.log(printCircular(updateAtEndCircular(buildCircular([1]), 9))); // 9 -> (back to 9)
