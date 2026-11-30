// 1. Implement a Queue Using an Array

/**
 * Pattern Used: Queue - FIFO Simulation (Array-Backed)
 * Why this pattern: An array natively supports push/shift, so wrapping it in
 * an enqueue/dequeue API demonstrates the core FIFO (first-in-first-out)
 * contract before optimizing for the O(n) shift cost with pointers or a
 * circular buffer.
 *
 * Interview Scenario:
 * "Build a Queue class from scratch using only a plain array - implement
 * enqueue, dequeue, peek, isEmpty - and be ready to discuss why shift() is
 * O(n) and how you'd fix it."
 *
 * Example:
 *   Input:  enqueue(10), enqueue(20), enqueue(30), dequeue()
 *   Output: 10 (removed), queue now holds [20, 30]
 */

// Approach 1: Array With Shift
// Time: O(1) enqueue, O(n) dequeue | Space: O(n)
class ShiftQueue {
  constructor() {
    this.items = [];
  }

  enqueue(value) {
    this.items.push(value);
  }

  dequeue() {
    if (this.isEmpty()) throw new Error("Queue underflow");
    return this.items.shift(); // shifts every remaining element left
  }

  peek() {
    return this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

const shiftQueue = new ShiftQueue();
shiftQueue.enqueue(10);
shiftQueue.enqueue(20);
shiftQueue.enqueue(30);
console.log(shiftQueue.dequeue()); // 10
console.log(shiftQueue.items); // [20, 30]

// Approach 2: Array With Head Pointer
// Time: O(1) amortized per op | Space: O(n)
// Advance a head index instead of shifting; compact once half the array is dead space.
class PointerQueue {
  constructor() {
    this.items = [];
    this.head = 0;
  }

  enqueue(value) {
    this.items.push(value);
  }

  dequeue() {
    if (this.isEmpty()) throw new Error("Queue underflow");
    const value = this.items[this.head++];
    if (this.head * 2 >= this.items.length) {
      this.items = this.items.slice(this.head);
      this.head = 0;
    }
    return value;
  }

  peek() {
    return this.items[this.head];
  }

  isEmpty() {
    return this.size() === 0;
  }

  size() {
    return this.items.length - this.head;
  }

  toArray() {
    return this.items.slice(this.head);
  }
}

const pointerQueue = new PointerQueue();
pointerQueue.enqueue(10);
pointerQueue.enqueue(20);
pointerQueue.enqueue(30);
console.log(pointerQueue.dequeue()); // 10
console.log(pointerQueue.toArray()); // [20, 30]
