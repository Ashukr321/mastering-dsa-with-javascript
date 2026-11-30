// 1. Bubble Sort
// LeetCode: https://leetcode.com/problems/sort-an-array/

/**
 * Pattern Used: Comparison Sort - Adjacent Swapping
 * Why this pattern: Repeatedly walks the array comparing adjacent pairs and swapping them when out of order, so the largest unsorted element "bubbles" to its correct position each pass; this yields O(n^2) time / O(1) space and is stable since equal elements are never swapped.
 *
 * Interview Scenario:
 * "Asked as a warm-up question to test basic nested-loop tracing and whether the candidate can add the early-exit 'no swaps this pass' optimization to make it adaptive on nearly-sorted input."
 *
 * Example:
 *   Input:  [5, 3, 8, 4, 2]
 *   Output: [2, 3, 4, 5, 8]
 */

// Approach 1: Basic Bubble Sort
// Time: O(n^2) | Space: O(1)
function bubbleSort(input) {
  const arr = [...input];
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
    }
  }
  return arr;
}

console.log(bubbleSort([5, 3, 8, 4, 2])); // [2, 3, 4, 5, 8]

// Approach 2: Early Exit
// Time: O(n^2) worst, O(n) already sorted | Space: O(1)
// A pass with no swaps means the array is sorted, so stop.
function bubbleSortOptimized(input) {
  const arr = [...input];
  for (let i = 0; i < arr.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}

console.log(bubbleSortOptimized([5, 3, 8, 4, 2])); // [2, 3, 4, 5, 8]
console.log(bubbleSortOptimized([])); // []
