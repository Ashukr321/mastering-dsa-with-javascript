// 3. Insertion Sort
// LeetCode: https://leetcode.com/problems/insertion-sort-list/ (linked list version)

/**
 * Pattern Used: Comparison Sort - Incremental Insertion
 * Why this pattern: Builds a sorted prefix one element at a time, shifting larger elements right to insert the current element into its correct spot; this is O(n^2) worst case but O(n) on nearly-sorted data, stable, in-place, and adaptive.
 *
 * Interview Scenario:
 * "Asked to explain why insertion sort is used as the base case inside hybrid sorts like Timsort/Introsort for small subarrays, and to implement the shift-and-insert loop from scratch."
 *
 * Example:
 *   Input:  [12, 11, 13, 5, 6]
 *   Output: [5, 6, 11, 12, 13]
 */

// Approach 1: Insertion Sort
// Time: O(n^2) worst, O(n) nearly sorted | Space: O(1)
// Shift larger elements of the sorted prefix right, then drop the current element into the gap.
function insertionSort(input) {
  const arr = [...input];
  for (let i = 1; i < arr.length; i++) {
    const curr = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > curr) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = curr;
  }
  return arr;
}

console.log(insertionSort([12, 11, 13, 5, 6])); // [5, 6, 11, 12, 13]
