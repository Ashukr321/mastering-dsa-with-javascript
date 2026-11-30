// 4. Find the Kth largest element in an array / a stream
// LeetCode: https://leetcode.com/problems/kth-largest-element-in-an-array/
// LeetCode: https://leetcode.com/problems/kth-largest-element-in-a-stream/

/**
 * Pattern Used: Min-Heap of Size K / Top-K Elements via Heap
 * Why this pattern: Maintaining a min-heap capped at size k keeps the k
 * largest elements seen so far, with the smallest of them at the root, so the
 * kth largest is always a O(1) peek away and each new element only costs
 * O(log k) to process - efficient for both a fixed array and an unbounded
 * stream.
 *
 * Interview Scenario:
 * "Classic top-k warm-up: given an unsorted array, find the kth largest
 * element without fully sorting it. Follow-up: now the numbers arrive one at
 * a time as a stream and you must support add(val) that always returns the
 * current kth largest efficiently."
 *
 * Example:
 *   Input:  nums = [3, 2, 1, 5, 6, 4], k = 2
 *   Output: 5 (the 2nd largest element)
 */

// Approach 1: Sort
// Time: O(n log n) | Space: O(n)

function findKthLargestSort(nums, k) {
  if (k < 1 || k > nums.length) return null;
  return [...nums].sort((a, b) => b - a)[k - 1];
}

console.log(findKthLargestSort([3, 2, 1, 5, 6, 4], 2)); // 5

// Approach 2: Min-Heap of Size K
// Time: O(n log k) | Space: O(k)

class MinHeap {
  constructor() {
    this.heap = [];
  }

  size() {
    return this.heap.length;
  }

  peek() {
    return this.heap[0];
  }

  push(value) {
    const h = this.heap;
    h.push(value);
    let i = h.length - 1;
    while (i > 0 && h[(i - 1) >> 1] > h[i]) {
      const p = (i - 1) >> 1;
      [h[p], h[i]] = [h[i], h[p]];
      i = p;
    }
  }

  pop() {
    const h = this.heap;
    const top = h[0];
    const last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        let s = i;
        if (l < h.length && h[l] < h[s]) s = l;
        if (r < h.length && h[r] < h[s]) s = r;
        if (s === i) break;
        [h[s], h[i]] = [h[i], h[s]];
        i = s;
      }
    }
    return top;
  }
}

// The heap keeps the k largest seen so far; its root is the kth largest.
function findKthLargestHeap(nums, k) {
  if (k < 1 || k > nums.length) return null;
  const heap = new MinHeap();
  for (const num of nums) {
    heap.push(num);
    if (heap.size() > k) heap.pop();
  }
  return heap.peek();
}

console.log(findKthLargestHeap([3, 2, 1, 5, 6, 4], 2)); // 5

// Stream follow-up: same idea, the heap persists across add() calls.
class KthLargest {
  constructor(k, nums) {
    this.k = k;
    this.heap = new MinHeap();
    nums.forEach((n) => this.add(n));
  }

  add(val) {
    this.heap.push(val);
    if (this.heap.size() > this.k) this.heap.pop();
    return this.heap.peek();
  }
}

const stream = new KthLargest(3, [4, 5, 8, 2]);
console.log(stream.add(3), stream.add(5), stream.add(10), stream.add(9), stream.add(4)); // 4 5 5 8 8
