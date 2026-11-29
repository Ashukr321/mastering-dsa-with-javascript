// 10. Connect ropes with minimum cost
// LeetCode: https://leetcode.com/problems/minimum-cost-to-connect-sticks/ (Premium)
// GeeksforGeeks: https://www.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1

/**
 * Pattern Used: Min-Heap / Priority Queue Greedy
 * Why this pattern: Always combining the two currently shortest ropes first
 * (repeatedly popping the two smallest values off a min-heap, summing them,
 * and pushing the sum back) is the greedy choice that minimizes total
 * connection cost, similar in spirit to Huffman coding.
 *
 * Interview Scenario:
 * "Greedy-with-a-heap question: given the lengths of n ropes, connect them
 * all into a single rope where the cost of connecting two ropes equals the
 * sum of their lengths, and find the minimum total cost to connect all of
 * them, explaining why greedily merging the two smallest ropes is optimal."
 *
 * Example:
 *   Input:  ropes = [4, 3, 2, 6]
 *   Output: 29 (2+3=5, 5+4=9, 9+6=15, total cost = 5+9+15 = 29)
 */

// Approach 1: Re-sort Each Step
// Time: O(n^2 log n) | Space: O(n)

function connectRopesSort(ropes) {
  const arr = [...ropes];
  let cost = 0;
  while (arr.length > 1) {
    arr.sort((a, b) => a - b);
    const merged = arr.shift() + arr.shift();
    cost += merged;
    arr.push(merged);
  }
  return cost;
}

console.log(connectRopesSort([4, 3, 2, 6])); // 29

// Approach 2: Min-Heap Greedy
// Time: O(n log n) | Space: O(n)

class MinHeap {
  constructor(values = []) {
    this.h = [...values];
    for (let i = Math.floor(this.h.length / 2) - 1; i >= 0; i--) this.siftDown(i);
  }

  size() {
    return this.h.length;
  }

  push(v) {
    const h = this.h;
    h.push(v);
    let i = h.length - 1;
    while (i > 0 && h[(i - 1) >> 1] > h[i]) {
      const p = (i - 1) >> 1;
      [h[p], h[i]] = [h[i], h[p]];
      i = p;
    }
  }

  pop() {
    const h = this.h;
    const top = h[0];
    const last = h.pop();
    if (h.length) {
      h[0] = last;
      this.siftDown(0);
    }
    return top;
  }

  siftDown(i) {
    const h = this.h;
    while (true) {
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      let s = i;
      if (l < h.length && h[l] < h[s]) s = l;
      if (r < h.length && h[r] < h[s]) s = r;
      if (s === i) return;
      [h[s], h[i]] = [h[i], h[s]];
      i = s;
    }
  }
}

function connectRopesHeap(ropes) {
  const heap = new MinHeap(ropes);
  let cost = 0;
  while (heap.size() > 1) {
    const merged = heap.pop() + heap.pop();
    cost += merged;
    heap.push(merged);
  }
  return cost;
}

console.log(connectRopesHeap([4, 3, 2, 6])); // 29
console.log(connectRopesHeap([5])); // 0
console.log(connectRopesHeap([])); // 0
