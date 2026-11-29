// 2. Implement a Queue Using a Linked List

/**
 * Pattern Used: Queue - FIFO Simulation (Linked List-Backed)
 * Why this pattern: Maintaining head and tail pointers lets enqueue and
 * dequeue both run in O(1) with no shifting of elements, unlike an
 * array-backed queue.
 *
 * Interview Scenario:
 * "Implement a Queue using a singly linked list with head and tail
 * references so both enqueue and dequeue are O(1) - a common ask when
 * comparing array vs. linked list trade-offs."
 *
 * Example:
 *   Input:  enqueue(1), enqueue(2), enqueue(3), dequeue()
 *   Output: 1 (removed), queue now holds 2 -> 3
 */

// Approach 1: Head and Tail Pointers
// Time: O(1) per op | Space: O(n)
class QueueNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedListQueue {
  constructor() {
    this.head = null; // front
    this.tail = null; // rear
    this.length = 0;
  }

  enqueue(value) {
    const node = new QueueNode(value);
    if (this.tail) this.tail.next = node;
    else this.head = node;
    this.tail = node;
    this.length++;
  }

  dequeue() {
    if (!this.head) throw new Error("Queue underflow");
    const { value } = this.head;
    this.head = this.head.next;
    if (!this.head) this.tail = null; // queue became empty
    this.length--;
    return value;
  }

  peek() {
    return this.head?.value;
  }

  isEmpty() {
    return this.length === 0;
  }

  toString() {
    const parts = [];
    for (let node = this.head; node; node = node.next) parts.push(node.value);
    return parts.join(" -> ");
  }
}

const listQueue = new LinkedListQueue();
listQueue.enqueue(1);
listQueue.enqueue(2);
listQueue.enqueue(3);
console.log(listQueue.dequeue()); // 1
console.log(listQueue.toString()); // 2 -> 3
