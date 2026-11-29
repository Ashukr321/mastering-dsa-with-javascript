// 3. Implement a Circular Queue

/**
 * Pattern Used: Circular Buffer / Modulo Indexing
 * Why this pattern: Wrapping the front and rear pointers around a fixed-size
 * array using modulo arithmetic reuses freed slots, avoiding the wasted space
 * left behind by a simple linear queue.
 *
 * Interview Scenario:
 * "Design a fixed-capacity circular queue (like LeetCode's MyCircularQueue)
 * supporting enqueue, dequeue, front, rear, isEmpty, isFull in O(1) without
 * shifting elements."
 *
 * Example:
 *   Input:  capacity = 3; enqueue(1), enqueue(2), enqueue(3), dequeue(), enqueue(4)
 *   Output: queue holds [2, 3, 4] (slot 0 reused after wrap-around)
 */

// Approach 1: Circular Buffer
// Time: O(1) per op | Space: O(k)
class CircularQueue {
  constructor(capacity) {
    this.buffer = new Array(capacity);
    this.capacity = capacity;
    this.front = 0;
    this.count = 0; // tracking count disambiguates empty vs full
  }

  enqueue(value) {
    if (this.isFull()) return false;
    this.buffer[(this.front + this.count) % this.capacity] = value;
    this.count++;
    return true;
  }

  dequeue() {
    if (this.isEmpty()) return undefined;
    const value = this.buffer[this.front];
    this.buffer[this.front] = undefined;
    this.front = (this.front + 1) % this.capacity;
    this.count--;
    return value;
  }

  getFront() {
    return this.isEmpty() ? -1 : this.buffer[this.front];
  }

  getRear() {
    return this.isEmpty() ? -1 : this.buffer[(this.front + this.count - 1) % this.capacity];
  }

  isEmpty() {
    return this.count === 0;
  }

  isFull() {
    return this.count === this.capacity;
  }

  toArray() {
    return Array.from({ length: this.count }, (_, i) => this.buffer[(this.front + i) % this.capacity]);
  }
}

const circular = new CircularQueue(3);
circular.enqueue(1);
circular.enqueue(2);
circular.enqueue(3);
circular.dequeue();
circular.enqueue(4); // lands in slot 0
console.log(circular.toArray()); // [2, 3, 4]
console.log(circular.buffer); // [4, 2, 3]
console.log(circular.getFront(), circular.getRear()); // 2 4
