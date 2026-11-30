// 2. Implement Stack Using Linked List

/**
 * Pattern Used: Stack - LIFO Simulation (Linked-List-Backed)
 * Why this pattern: Inserting/removing at the head of a singly linked list is
 * O(1) with no resizing or shifting involved, making it a natural backing
 * store for a stack that must grow and shrink without a fixed capacity.
 *
 * Interview Scenario:
 * "Follow-up to the array-based stack question: reimplement push, pop, peek
 * and isEmpty using a singly linked list where the head node represents the
 * top of the stack, and explain why this avoids the resize cost of a
 * dynamic array."
 *
 * Example:
 *   Input:  push(1), push(2), push(3), pop()
 *   Output: 3 removed, list head now points to node(2) -> node(1) -> null
 */

// Approach 1: Linked List Stack
// Time: O(1) per op | Space: O(n)
class StackNode {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

class LinkedListStack {
  constructor() {
    this.head = null; // head is the top
    this.length = 0;
  }

  push(value) {
    this.head = new StackNode(value, this.head);
    this.length++;
  }

  pop() {
    if (this.isEmpty()) throw new Error("Stack underflow");
    const { value } = this.head;
    this.head = this.head.next;
    this.length--;
    return value;
  }

  peek() {
    return this.head ? this.head.value : undefined;
  }

  isEmpty() {
    return this.head === null;
  }

  toString() {
    const parts = [];
    for (let node = this.head; node; node = node.next) parts.push(`node(${node.value})`);
    return [...parts, "null"].join(" -> ");
  }
}

const listStack = new LinkedListStack();
listStack.push(1);
listStack.push(2);
listStack.push(3);
console.log(listStack.pop()); // 3
console.log(listStack.toString()); // node(2) -> node(1) -> null
