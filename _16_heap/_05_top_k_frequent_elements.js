// 5. Top K frequent elements
// LeetCode: https://leetcode.com/problems/top-k-frequent-elements/

/**
 * Pattern Used: Top-K Elements via Heap
 * Why this pattern: Counting frequencies with a hash map and then keeping a
 * min-heap of size k (ordered by frequency) lets the k least-frequent of the
 * "top k so far" be evicted cheaply, yielding the k most frequent elements in
 * O(n log k) instead of sorting everything in O(n log n).
 *
 * Interview Scenario:
 * "Common Facebook/Amazon question: given an array of numbers, return the k
 * elements that occur most frequently, and be ready to discuss why a
 * size-limited heap beats sorting the full frequency list when k is much
 * smaller than n."
 *
 * Example:
 *   Input:  nums = [1, 1, 1, 2, 2, 3], k = 2
 *   Output: [1, 2]
 */

// Approach 1: Sort by Frequency
// Time: O(n log n) | Space: O(n)

function topKFrequentSort(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([num]) => num);
}

console.log(topKFrequentSort([1, 1, 1, 2, 2, 3], 2)); // [1, 2]

// Approach 2: Min-Heap of Size K
// Time: O(n log k) | Space: O(n)

// Generic binary heap ordered by a comparator (compare(a, b) < 0 means a goes on top).
class Heap {
  constructor(compare) {
    this.compare = compare;
    this.items = [];
  }

  size() {
    return this.items.length;
  }

  push(item) {
    const h = this.items;
    h.push(item);
    let i = h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.compare(h[i], h[p]) >= 0) break;
      [h[p], h[i]] = [h[i], h[p]];
      i = p;
    }
  }

  pop() {
    const h = this.items;
    const top = h[0];
    const last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        let s = i;
        if (l < h.length && this.compare(h[l], h[s]) < 0) s = l;
        if (r < h.length && this.compare(h[r], h[s]) < 0) s = r;
        if (s === i) break;
        [h[s], h[i]] = [h[i], h[s]];
        i = s;
      }
    }
    return top;
  }
}

function topKFrequentHeap(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);
  const heap = new Heap((a, b) => a[1] - b[1]); // least frequent on top, evicted first
  for (const entry of freq) {
    heap.push(entry);
    if (heap.size() > k) heap.pop();
  }
  const result = [];
  while (heap.size()) result.push(heap.pop()[0]);
  return result.reverse(); // most frequent first
}

console.log(topKFrequentHeap([1, 1, 1, 2, 2, 3], 2)); // [1, 2]
console.log(topKFrequentHeap([1], 1)); // [1]
