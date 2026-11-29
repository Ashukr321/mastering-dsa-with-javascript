// 6. Heap Sort
// LeetCode: https://leetcode.com/problems/kth-largest-element-in-an-array/ (related)

/**
 * Pattern Used: Heap-based Selection (Binary Heap / Priority Queue)
 * Why this pattern: Builds a max-heap from the array (heapify) then repeatedly swaps the root max to the end and re-heapifies the remainder, giving a guaranteed O(n log n) time, in-place O(1) extra space sort that leverages the heap's O(log n) extract-max operation; swaps across the heap make it unstable.
 *
 * Interview Scenario:
 * "Asked as a follow-up to 'find the kth largest element' to test whether the candidate can derive heap sort from a priority-queue mental model and implement sift-down/heapify without extra memory."
 *
 * Example:
 *   Input:  [12, 11, 13, 5, 6, 7]
 *   Output: [5, 6, 7, 11, 12, 13]
 */

// Approach 1: In-place Heap Sort
// Time: O(n log n) | Space: O(1)
// Build a max-heap, then repeatedly swap the root (max) to the end and sift down the rest.
function heapSort(input) {
  const arr = [...input];
  const n = arr.length;
  const siftDown = (i, size) => {
    while (true) {
      let largest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < size && arr[l] > arr[largest]) largest = l;
      if (r < size && arr[r] > arr[largest]) largest = r;
      if (largest === i) return;
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      i = largest;
    }
  };
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(i, n);
  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]];
    siftDown(0, end);
  }
  return arr;
}

console.log(heapSort([12, 11, 13, 5, 6, 7])); // [5, 6, 7, 11, 12, 13]
