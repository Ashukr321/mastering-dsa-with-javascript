// 28. Update the node at begin in the singly circular linked list
/**
 * Pattern Used: Iterative Traversal (Direct Access)
 * Why this pattern: Updating the head's value in a circular list is still a direct O(1) mutation of head.data — the circular next-pointer chain is untouched.
 *
 * Interview Scenario:
 * "Confirms candidates don't overcomplicate a value update in a circular structure by touching any pointers."
 *
 * Example:
 *   Input:  circular list: 1 -> 2 -> 3 -> (back to 1), updateAtBegin(9)
 *   Output: circular list: 9 -> 2 -> 3 -> (back to 9)
 */

// Approach 1: Direct Update
// Time: O(1) | Space: O(1)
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

function updateAtBeginCircular(head, data) {
  if (head) head.data = data;
  return head;
}

console.log(printCircular(updateAtBeginCircular(buildCircular([1, 2, 3]), 9))); // 9 -> 2 -> 3 -> (back to 9)
console.log(printCircular(updateAtBeginCircular(null, 9))); // empty
