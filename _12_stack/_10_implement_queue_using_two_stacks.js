// 10. Implement A Queue Using Two Stacks

/**
 * Pattern Used: Two Stacks Technique (Input/Output Stack Pair)
 * Why this pattern: Pushing always goes onto an "in" stack, and when the
 * "out" stack is empty its entire contents are refilled by popping "in"
 * once - reversing the order so the oldest element surfaces first, which
 * simulates FIFO behavior with amortized O(1) enqueue/dequeue.
 *
 * Interview Scenario:
 * "Classic data-structure-simulation question testing whether you can build
 * one ADT out of another: implement a Queue (enqueue/dequeue) using only two
 * Stack instances, and explain the amortized cost of the transfer step."
 *
 * Example:
 *   Input:  enqueue(1), enqueue(2), enqueue(3), dequeue(), dequeue()
 *   Output: dequeue() => 1, dequeue() => 2, remaining queue front => 3
 */

// Approach 1: Costly Enqueue
// Time: O(n) enqueue, O(1) dequeue | Space: O(n)
// Keep the oldest element on top of s1 by moving everything aside on each enqueue.
class QueueCostlyEnqueue {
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

  front() {
    return this.s1[this.s1.length - 1];
  }
}

const qa = new QueueCostlyEnqueue();
qa.enqueue(1);
qa.enqueue(2);
qa.enqueue(3);
console.log(qa.dequeue()); // 1
console.log(qa.dequeue()); // 2
console.log(qa.front()); // 3

// Approach 2: Amortized Two Stacks
// Time: O(1) amortized per op | Space: O(n)
class QueueTwoStacks {
  constructor() {
    this.inStack = [];
    this.outStack = [];
  }

  enqueue(value) {
    this.inStack.push(value);
  }

  transfer() {
    if (!this.outStack.length) {
      while (this.inStack.length) this.outStack.push(this.inStack.pop());
    }
  }

  dequeue() {
    this.transfer();
    if (!this.outStack.length) throw new Error("Queue underflow");
    return this.outStack.pop();
  }

  front() {
    this.transfer();
    return this.outStack[this.outStack.length - 1];
  }
}

const qb = new QueueTwoStacks();
qb.enqueue(1);
qb.enqueue(2);
qb.enqueue(3);
console.log(qb.dequeue()); // 1
console.log(qb.dequeue()); // 2
console.log(qb.front()); // 3
