// 22. Insert at begin in singly circular linked list
/**
 * Pattern Used: In-place Pointer Rewiring
 * Why this pattern: Inserting at the head of a circular list must also fix the last node's next pointer to point at the new head, otherwise the circular property (last node pointing back to head) breaks.
 *
 * Interview Scenario:
 * "A common trick question at interviews: candidates who forget to update the last node's next-to-head link produce a list that silently stops being circular."
 *
 * Example:
 *   Input:  circular list: 2 -> 3 -> (back to 2), insertAtBegin(1)
 *   Output: circular list: 1 -> 2 -> 3 -> (back to 1)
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

function insertAtBeginCircular(head, data) {
  const node = new CNode(data);
  if (!head) {
    node.next = node;
    return node;
  }
  let tail = head;
  while (tail.next !== head) tail = tail.next;
  node.next = head;
  tail.next = node; // keep the ring closed
  return node;
}

console.log(printCircular(insertAtBeginCircular(buildCircular([2, 3]), 1))); // 1 -> 2 -> 3 -> (back to 1)
console.log(printCircular(insertAtBeginCircular(null, 1))); // 1 -> (back to 1)

// Approach 2: Swap Trick
// Time: O(1) | Space: O(1)
// Insert a copy of head right after head, then overwrite head's data: no tail lookup needed.
function insertAtBeginCircularO1(head, data) {
  if (!head) {
    const node = new CNode(data);
    node.next = node;
    return node;
  }
  const copy = new CNode(head.data);
  copy.next = head.next;
  head.next = copy;
  head.data = data;
  return head;
}

console.log(printCircular(insertAtBeginCircularO1(buildCircular([2, 3]), 1))); // 1 -> 2 -> 3 -> (back to 1)
