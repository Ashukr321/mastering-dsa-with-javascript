// 1. Implement a Min-Heap from scratch (array-based)
// LeetCode: https://www.geeksforgeeks.org/problems/implement-a-maxheapmin-heap-using-arrays/1

/**
 * Pattern Used: Min-Heap / Priority Queue
 * Why this pattern: A binary min-heap can be represented compactly as an array
 * where parent/child relationships are derived from index arithmetic, giving
 * O(log n) insert/extract-min while keeping the smallest element always at
 * the root.
 *
 * Interview Scenario:
 * "Before you can use a priority queue you need to prove you understand what's
 * under the hood: implement a min-heap from scratch backed by a plain array,
 * supporting insert, peek, and extractMin, using heapifyUp/heapifyDown to
 * restore the heap property."
 *
 * Example:
 *   Input:  insert(5), insert(3), insert(8), insert(1), then extractMin()
 *   Output: extractMin() returns 1, heap now maintains 3 at the root
 */

// Approach 1: Array-Based Min-Heap
// Time: O(log n) insert/extractMin, O(1) peek | Space: O(n)

class MinHeap {
  constructor() {
    this.heap = [];
  }

  size() {
    return this.heap.length;
  }

  peek() {
    return this.heap.length ? this.heap[0] : null;
  }

  insert(value) {
    this.heap.push(value);
    this.heapifyUp(this.heap.length - 1);
  }

  extractMin() {
    if (!this.heap.length) return null;
    const min = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length) {
      this.heap[0] = last;
      this.heapifyDown(0);
    }
    return min;
  }

  // Parent of i is (i - 1) >> 1; children are 2i + 1 and 2i + 2.
  heapifyUp(i) {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.heap[parent] <= this.heap[i]) break;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
      i = parent;
    }
  }

  heapifyDown(i) {
    const n = this.heap.length;
    while (true) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      let smallest = i;
      if (left < n && this.heap[left] < this.heap[smallest]) smallest = left;
      if (right < n && this.heap[right] < this.heap[smallest]) smallest = right;
      if (smallest === i) break;
      [this.heap[smallest], this.heap[i]] = [this.heap[i], this.heap[smallest]];
      i = smallest;
    }
  }
}

const minHeap = new MinHeap();
[5, 3, 8, 1].forEach((v) => minHeap.insert(v));
console.log(minHeap.extractMin()); // 1
console.log(minHeap.peek()); // 3
console.log(new MinHeap().extractMin()); // null
