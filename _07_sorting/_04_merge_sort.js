// 4. Merge Sort
// LeetCode: https://leetcode.com/problems/sort-list/ (linked list version)

/**
 * Pattern Used: Divide and Conquer
 * Why this pattern: Recursively splits the array into halves until single elements remain, then merges sorted halves in linear time, guaranteeing O(n log n) regardless of input order at the cost of O(n) auxiliary space; the merge step preserves order of equal keys, making it stable.
 *
 * Interview Scenario:
 * "Asked to implement merge sort from scratch to test recursion and the two-pointer merge step, and to explain when its guaranteed O(n log n) and stability make it preferable to quicksort (e.g., external sorting, linked lists)."
 *
 * Example:
 *   Input:  [38, 27, 43, 3, 9, 82, 10]
 *   Output: [3, 9, 10, 27, 38, 43, 82]
 */

// Approach 1: Top-down Recursion
// Time: O(n log n) | Space: O(n)
function mergeSorted(left, right) {
  const out = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    out.push(left[i] <= right[j] ? left[i++] : right[j++]); // <= keeps it stable
  }
  while (i < left.length) out.push(left[i++]);
  while (j < right.length) out.push(right[j++]);
  return out;
}

function mergeSortTopDown(arr) {
  if (arr.length <= 1) return [...arr];
  const mid = Math.floor(arr.length / 2);
  return mergeSorted(mergeSortTopDown(arr.slice(0, mid)), mergeSortTopDown(arr.slice(mid)));
}

console.log(mergeSortTopDown([38, 27, 43, 3, 9, 82, 10])); // [3, 9, 10, 27, 38, 43, 82]

// Approach 2: Bottom-up Iterative
// Time: O(n log n) | Space: O(n)
// Merge runs of size 1, 2, 4, ... with no recursion (no call-stack depth).
function mergeSortBottomUp(input) {
  let arr = [...input];
  for (let size = 1; size < arr.length; size *= 2) {
    const next = [];
    for (let lo = 0; lo < arr.length; lo += 2 * size) {
      next.push(...mergeSorted(arr.slice(lo, lo + size), arr.slice(lo + size, lo + 2 * size)));
    }
    arr = next;
  }
  return arr;
}

console.log(mergeSortBottomUp([38, 27, 43, 3, 9, 82, 10])); // [3, 9, 10, 27, 38, 43, 82]
