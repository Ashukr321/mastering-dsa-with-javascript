// 7. Check If a Queue Is Empty or Full

/**
 * Pattern Used: Queue - FIFO Simulation (Boundary/State Checks)
 * Why this pattern: Tracking size (or front/rear pointers plus capacity) lets
 * isEmpty and isFull answer in O(1), which is essential before every enqueue
 * or dequeue call to avoid underflow/overflow errors.
 *
 * Interview Scenario:
 * "Add isEmpty() and isFull() guards to a fixed-capacity queue implementation,
 * and explain how you'd detect these states correctly in a circular queue
 * where front and rear can collide for both conditions."
 *
 * Example:
 *   Input:  capacity = 3; queue = [], then after enqueue(1), enqueue(2), enqueue(3)
 *   Output: isEmpty() -> true then false; isFull() -> false then true
 */

// Approach 1: Size Counter
// Time: O(1) per op | Space: O(k)
class BoundedQueueCounter {
  constructor(capacity) {
    this.buffer = new Array(capacity);
    this.capacity = capacity;
    this.front = 0;
    this.size = 0;
  }

  isEmpty() {
    return this.size === 0;
  }

  isFull() {
    return this.size === this.capacity;
  }

  enqueue(value) {
    if (this.isFull()) throw new Error("Queue overflow");
    this.buffer[(this.front + this.size) % this.capacity] = value;
    this.size++;
  }

  dequeue() {
    if (this.isEmpty()) throw new Error("Queue underflow");
    const value = this.buffer[this.front];
    this.front = (this.front + 1) % this.capacity;
    this.size--;
    return value;
  }
}

const counterQueue = new BoundedQueueCounter(3);
console.log(counterQueue.isEmpty(), counterQueue.isFull()); // true false
counterQueue.enqueue(1);
counterQueue.enqueue(2);
counterQueue.enqueue(3);
console.log(counterQueue.isEmpty(), counterQueue.isFull()); // false true

// Approach 2: One Wasted Slot
// Time: O(1) per op | Space: O(k)
// Without a counter, front === rear means empty; keeping one slot unused
// makes "rear just behind front" mean full, so the two states never collide.
class BoundedQueueSlot {
  constructor(capacity) {
    this.size = capacity + 1;
    this.buffer = new Array(this.size);
    this.front = 0;
    this.rear = 0; // next write position
  }

  isEmpty() {
    return this.front === this.rear;
  }

  isFull() {
    return (this.rear + 1) % this.size === this.front;
  }

  enqueue(value) {
    if (this.isFull()) throw new Error("Queue overflow");
    this.buffer[this.rear] = value;
    this.rear = (this.rear + 1) % this.size;
  }

  dequeue() {
    if (this.isEmpty()) throw new Error("Queue underflow");
    const value = this.buffer[this.front];
    this.front = (this.front + 1) % this.size;
    return value;
  }
}

const slotQueue = new BoundedQueueSlot(3);
console.log(slotQueue.isEmpty(), slotQueue.isFull()); // true false
slotQueue.enqueue(1);
slotQueue.enqueue(2);
slotQueue.enqueue(3);
console.log(slotQueue.isEmpty(), slotQueue.isFull()); // false true
