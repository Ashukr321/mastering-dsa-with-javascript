// 23. Implement merge sort algorithm using recursion
// LeetCode: https://leetcode.com/problems/sort-an-array/ (related)
/**
 * Pattern Used: Divide and Conquer
 * Why this pattern: The array is split in half, each half is sorted recursively, and the two sorted halves are merged, the canonical divide-and-conquer sorting algorithm with guaranteed O(n log n) performance.
 *
 * Interview Scenario:
 * "A staple algorithms interview question to test whether a candidate can implement a stable O(n log n) sort from scratch, frequently followed by 'how would you merge two sorted arrays/lists' as a sub-question."
 *
 * Example:
 *   Input:  arr = [5, 2, 9, 1, 5, 6]
 *   Output: [1, 2, 5, 5, 6, 9]
 */

// Approach 1: Recursion
// Time: O(n log n) | Space: O(n)
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));
}

// Two-pointer merge; "<=" keeps equal elements in order (stable).
function merge(left, right) {
  const out = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    out.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  while (i < left.length) out.push(left[i++]);
  while (j < right.length) out.push(right[j++]);
  return out;
}

console.log(mergeSort([5, 2, 9, 1, 5, 6])); // [1, 2, 5, 5, 6, 9]
