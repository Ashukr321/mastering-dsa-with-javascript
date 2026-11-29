// 7. Find median from a data stream
// LeetCode: https://leetcode.com/problems/find-median-from-data-stream/

/**
 * Pattern Used: Two Heaps Pattern
 * Why this pattern: Splitting numbers across a max-heap holding the smaller
 * half and a min-heap holding the larger half (kept balanced in size) lets
 * the median be read in O(1) from the heap tops, while each insert only
 * costs O(log n) to rebalance.
 *
 * Interview Scenario:
 * "Frequently asked streaming-data question: design a data structure that
 * supports addNum(num) and findMedian() where numbers arrive continuously
 * and the median must be available efficiently after every insertion,
 * without re-sorting the whole dataset each time."
 *
 * Example:
 *   Input:  addNum(1), addNum(2), findMedian(), addNum(3), findMedian()
 *   Output: findMedian() -> 1.5, then findMedian() -> 2
 */

// Approach 1: Sorted Insert
// Time: O(n) addNum, O(1) findMedian | Space: O(n)

class MedianFinderSorted {
  constructor() {
    this.nums = [];
  }

  addNum(num) {
    // Binary search for the insert position, then splice (the shift is O(n)).
    let lo = 0;
    let hi = this.nums.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.nums[mid] < num) lo = mid + 1;
      else hi = mid;
    }
    this.nums.splice(lo, 0, num);
  }

  findMedian() {
    const n = this.nums.length;
    if (!n) return null;
    const mid = n >> 1;
    return n % 2 ? this.nums[mid] : (this.nums[mid - 1] + this.nums[mid]) / 2;
  }
}

const mfSorted = new MedianFinderSorted();
mfSorted.addNum(1);
mfSorted.addNum(2);
console.log(mfSorted.findMedian()); // 1.5
mfSorted.addNum(3);
console.log(mfSorted.findMedian()); // 2

// Approach 2: Two Heaps
// Time: O(log n) addNum, O(1) findMedian | Space: O(n)

class Heap {
  constructor(compare) {
    this.compare = compare;
    this.items = [];
  }

  size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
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

// low = max-heap of the smaller half, high = min-heap of the larger half; low may hold one extra.
class MedianFinder {
  constructor() {
    this.low = new Heap((a, b) => b - a);
    this.high = new Heap((a, b) => a - b);
  }

  addNum(num) {
    this.low.push(num);
    this.high.push(this.low.pop());
    if (this.high.size() > this.low.size()) this.low.push(this.high.pop());
  }

  findMedian() {
    if (!this.low.size()) return null;
    if (this.low.size() > this.high.size()) return this.low.peek();
    return (this.low.peek() + this.high.peek()) / 2;
  }
}

const mf = new MedianFinder();
mf.addNum(1);
mf.addNum(2);
console.log(mf.findMedian()); // 1.5
mf.addNum(3);
console.log(mf.findMedian()); // 2
