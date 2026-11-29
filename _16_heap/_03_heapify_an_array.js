// 3. Heapify an array (build a valid heap from an arbitrary array)
// LeetCode: https://www.geeksforgeeks.org/problems/building-heap-from-array/1

/**
 * Pattern Used: Bottom-Up Heapify (Build-Heap in O(n))
 * Why this pattern: Calling sift-down starting from the last non-leaf node up
 * to the root converts an arbitrary array into a valid heap in linear time,
 * which is faster than inserting every element one by one (O(n log n)).
 *
 * Interview Scenario:
 * "Interviewer wants to see you know heap construction isn't naive: given an
 * arbitrary unsorted array, convert it in-place into a valid min-heap (or
 * max-heap) using the bottom-up heapify algorithm, and explain why it's
 * O(n) rather than O(n log n)."
 *
 * Example:
 *   Input:  arr = [4, 10, 3, 5, 1]
 *   Output: [1, 4, 3, 5, 10] (a valid min-heap arrangement of the same elements)
 */

// Approach 1: Insert One by One
// Time: O(n log n) | Space: O(n)

function heapifyByInsert(arr) {
  const heap = [];
  for (const value of arr) {
    heap.push(value);
    let i = heap.length - 1;
    while (i > 0 && heap[(i - 1) >> 1] > heap[i]) {
      const parent = (i - 1) >> 1;
      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  }
  return heap;
}

console.log(heapifyByInsert([4, 10, 3, 5, 1])); // [1, 3, 4, 10, 5] (also a valid min-heap)

// Approach 2: Bottom-Up Heapify
// Time: O(n) | Space: O(1) extra (in place)

// Sift-down from the last non-leaf to the root; most nodes are near the bottom, so total work is O(n).
function buildMinHeap(arr) {
  const n = arr.length;
  const siftDown = (i) => {
    while (true) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      let smallest = i;
      if (left < n && arr[left] < arr[smallest]) smallest = left;
      if (right < n && arr[right] < arr[smallest]) smallest = right;
      if (smallest === i) return;
      [arr[smallest], arr[i]] = [arr[i], arr[smallest]];
      i = smallest;
    }
  };
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(i);
  return arr;
}

console.log(buildMinHeap([4, 10, 3, 5, 1])); // [1, 4, 3, 5, 10]
console.log(buildMinHeap([])); // []
