// 4. Implement a Queue Using Two Stacks

/**
 * Pattern Used: Two Stacks Simulating a Queue
 * Why this pattern: One stack absorbs incoming elements while the other
 * reverses order on demand for outgoing elements, turning a stack's LIFO
 * behavior into amortized O(1) FIFO behavior.
 *
 * Interview Scenario:
 * "Given only stack primitives (push/pop), implement a queue's enqueue and
 * dequeue operations - a classic 'convert one structure into another'
 * interview question."
 *
 * Example:
 *   Input:  enqueue(1), enqueue(2), dequeue(), enqueue(3), dequeue()
 *   Output: 1, then 2 (removed in FIFO order despite the underlying stacks)
 */

// Approach 1: Costly Enqueue
// Time: O(n) enqueue, O(1) dequeue | Space: O(n)
// Keep the oldest element on top of s1 by moving everything aside on each enqueue.
class QueueByCostlyEnqueue {
  constructor() {
    this.s1 = [];
    this.s2 = [];
  }

  enqueue(value) {
    while (this.s1.length) this.s2.push(this.s1.pop());
    this.s1.push(value);
    while (this.s2.length) this.s1.push(this.s2.pop());
  }

  dequeue() {
    if (!this.s1.length) throw new Error("Queue underflow");
    return this.s1.pop();
  }
}

const q1 = new QueueByCostlyEnqueue();
q1.enqueue(1);
q1.enqueue(2);
console.log(q1.dequeue()); // 1
q1.enqueue(3);
console.log(q1.dequeue()); // 2

// Approach 2: Lazy Transfer
// Time: O(1) amortized per op | Space: O(n)
// Each element moves from inStack to outStack at most once.
class QueueByLazyTransfer {
  constructor() {
    this.inStack = [];
    this.outStack = [];
  }

  enqueue(value) {
    this.inStack.push(value);
  }

  dequeue() {
    if (!this.outStack.length) {
      while (this.inStack.length) this.outStack.push(this.inStack.pop());
    }
    if (!this.outStack.length) throw new Error("Queue underflow");
    return this.outStack.pop();
  }
}

const q2 = new QueueByLazyTransfer();
q2.enqueue(1);
q2.enqueue(2);
console.log(q2.dequeue()); // 1
q2.enqueue(3);
console.log(q2.dequeue()); // 2
