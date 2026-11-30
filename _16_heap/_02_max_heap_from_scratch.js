// 2. Implement a Max-Heap from scratch (array-based)
// LeetCode: https://www.geeksforgeeks.org/problems/implement-a-maxheapmin-heap-using-arrays/1

/**
 * Pattern Used: Max-Heap / Priority Queue
 * Why this pattern: Mirrors the min-heap but flips the comparison so the
 * largest element always stays at the root, letting insert/extract-max run
 * in O(log n) using the same array-indexed parent/child layout.
 *
 * Interview Scenario:
 * "Follow-up to the min-heap question: implement a max-heap from scratch
 * backed by a plain array, supporting insert, peek, and extractMax, and
 * explain how flipping a single comparison operator changes a min-heap into
 * a max-heap."
 *
 * Example:
 *   Input:  insert(5), insert(3), insert(8), insert(1), then extractMax()
 *   Output: extractMax() returns 8, heap now maintains 5 at the root
 */

// Approach 1: Array-Based Max-Heap
// Time: O(log n) insert/extractMax, O(1) peek | Space: O(n)

// Same layout as a min-heap; only the comparisons are flipped (> instead of <).
class MaxHeap {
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

  extractMax() {
    if (!this.heap.length) return null;
    const max = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length) {
      this.heap[0] = last;
      this.heapifyDown(0);
    }
    return max;
  }

  heapifyUp(i) {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.heap[parent] >= this.heap[i]) break;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
      i = parent;
    }
  }

  heapifyDown(i) {
    const n = this.heap.length;
    while (true) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      let largest = i;
      if (left < n && this.heap[left] > this.heap[largest]) largest = left;
      if (right < n && this.heap[right] > this.heap[largest]) largest = right;
      if (largest === i) break;
      [this.heap[largest], this.heap[i]] = [this.heap[i], this.heap[largest]];
      i = largest;
    }
  }
}

const maxHeap = new MaxHeap();
[5, 3, 8, 1].forEach((v) => maxHeap.insert(v));
console.log(maxHeap.extractMax()); // 8
console.log(maxHeap.peek()); // 5
console.log(new MaxHeap().extractMax()); // null
