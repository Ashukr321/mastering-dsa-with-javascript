// 30. Update the node at the given position in singly circular linked list
/**
 * Pattern Used: Iterative Traversal
 * Why this pattern: Walking node-by-node for the given index (bounded so it doesn't wrap forever) locates the target node whose data is then mutated directly, with no pointer changes.
 *
 * Interview Scenario:
 * "A minor variant checking that candidates bound their loop correctly using a counter rather than relying on a null check that will never trigger."
 *
 * Example:
 *   Input:  circular list: 1 -> 2 -> 3 -> (back to 1), updateAtPosition(9, index=1)
 *   Output: circular list: 1 -> 9 -> 3 -> (back to 1)
 */

// Approach 1: Bounded Walk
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

// A counter plus a wrap check bounds the loop; a null check would never fire here.
function updateAtPositionCircular(head, data, index) {
  if (!head || index < 0) return head;
  let node = head;
  for (let i = 0; i < index; i++) {
    node = node.next;
    if (node === head) return head; // index >= length
  }
  node.data = data;
  return head;
}

console.log(printCircular(updateAtPositionCircular(buildCircular([1, 2, 3]), 9, 1))); // 1 -> 9 -> 3 -> (back to 1)
console.log(printCircular(updateAtPositionCircular(buildCircular([1, 2, 3]), 9, 3))); // 1 -> 2 -> 3 -> (back to 1)
