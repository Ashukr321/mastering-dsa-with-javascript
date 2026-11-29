// 8. Priority Queue Concept

/**
 * Pattern Used: Priority Queue via (Binary) Heap
 * Why this pattern: A binary heap keeps the highest (or lowest) priority
 * element accessible at the root, giving O(log n) insert/extract instead of
 * scanning the whole queue to find the highest-priority item every time.
 *
 * Interview Scenario:
 * "Explain how a priority queue differs from a regular FIFO queue, then
 * implement a min-priority-queue backed by a binary heap array supporting
 * insert and extractMin."
 *
 * Example:
 *   Input:  insert(5), insert(1), insert(3), extractMin()
 *   Output: 1 (removed, smallest priority value, not the first one inserted)
 */

// Approach 1: Unsorted Array
// Time: O(1) insert, O(n) extractMin | Space: O(n)
class ArrayPriorityQueue {
  constructor() {
    this.items = [];
  }

  insert(value) {
    this.items.push(value);
  }

  extractMin() {
    if (!this.items.length) return undefined;
    let minIndex = 0;
    for (let i = 1; i < this.items.length; i++) {
      if (this.items[i] < this.items[minIndex]) minIndex = i;
    }
    return this.items.splice(minIndex, 1)[0];
  }
}

const arrayPq = new ArrayPriorityQueue();
arrayPq.insert(5);
arrayPq.insert(1);
arrayPq.insert(3);
console.log(arrayPq.extractMin()); // 1

// Approach 2: Binary Min-Heap
// Time: O(log n) insert/extractMin | Space: O(n)
// Children of index i live at 2i+1 and 2i+2; parent at (i-1)>>1.
class MinHeapPriorityQueue {
  constructor() {
    this.heap = [];
  }

  size() {
    return this.heap.length;
  }

  peek() {
    return this.heap[0];
  }

  insert(value) {
    const heap = this.heap;
    heap.push(value);
    let i = heap.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (heap[parent] <= heap[i]) break;
      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  }

  extractMin() {
    const heap = this.heap;
    if (!heap.length) return undefined;
    const min = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        const left = 2 * i + 1;
        const right = left + 1;
        let smallest = i;
        if (left < heap.length && heap[left] < heap[smallest]) smallest = left;
        if (right < heap.length && heap[right] < heap[smallest]) smallest = right;
        if (smallest === i) break;
        [heap[smallest], heap[i]] = [heap[i], heap[smallest]];
        i = smallest;
      }
    }
    return min;
  }
}

const heapPq = new MinHeapPriorityQueue();
heapPq.insert(5);
heapPq.insert(1);
heapPq.insert(3);
console.log(heapPq.extractMin()); // 1
console.log(heapPq.extractMin()); // 3
