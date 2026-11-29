// 5. Implement a Stack Using Two Queues

/**
 * Pattern Used: Two Queues Simulating a Stack
 * Why this pattern: By rotating elements between two queues so the most
 * recently added item ends up at the front, FIFO structures can be made to
 * expose LIFO (push/pop) behavior.
 *
 * Interview Scenario:
 * "The inverse of the classic problem: given only queue primitives
 * (enqueue/dequeue), implement a stack's push and pop, and discuss whether
 * push or pop should carry the O(n) cost."
 *
 * Example:
 *   Input:  push(1), push(2), push(3), pop()
 *   Output: 3 (removed, last one pushed, simulating LIFO order)
 */

// Approach 1: Costly Pop
// Time: O(1) push, O(n) pop | Space: O(n)
// Arrays used strictly as queues: push() = enqueue, shift() = dequeue.
class StackCostlyPop {
  constructor() {
    this.q1 = [];
    this.q2 = [];
  }

  push(value) {
    this.q1.push(value);
  }

  pop() {
    if (!this.q1.length) throw new Error("Stack underflow");
    // move all but the last element to q2, the last one is the top
    while (this.q1.length > 1) this.q2.push(this.q1.shift());
    const top = this.q1.shift();
    [this.q1, this.q2] = [this.q2, this.q1];
    return top;
  }
}

const sa = new StackCostlyPop();
sa.push(1);
sa.push(2);
sa.push(3);
console.log(sa.pop()); // 3

// Approach 2: Costly Push
// Time: O(n) push, O(1) pop | Space: O(n)
// After each push, q1's front is always the most recent element.
class StackCostlyPush {
  constructor() {
    this.q1 = [];
    this.q2 = [];
  }

  push(value) {
    this.q2.push(value);
    while (this.q1.length) this.q2.push(this.q1.shift());
    [this.q1, this.q2] = [this.q2, this.q1];
  }

  pop() {
    if (!this.q1.length) throw new Error("Stack underflow");
    return this.q1.shift();
  }

  top() {
    return this.q1[0];
  }
}

const sb = new StackCostlyPush();
sb.push(1);
sb.push(2);
sb.push(3);
console.log(sb.pop()); // 3
console.log(sb.top()); // 2
