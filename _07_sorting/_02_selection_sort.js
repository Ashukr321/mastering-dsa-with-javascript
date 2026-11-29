// 2. Selection Sort
// LeetCode: https://leetcode.com/problems/sort-an-array/

/**
 * Pattern Used: Comparison Sort - Selection (Min-Finding)
 * Why this pattern: On each pass it scans the remaining unsorted subarray to find the minimum and swaps it into place, giving O(n^2) comparisons but only O(n) swaps total; it is in-place but unstable since a swap can move an equal element past another.
 *
 * Interview Scenario:
 * "Asked when minimizing the number of writes matters (e.g., sorting data on flash memory or EEPROM) to test whether the candidate can justify selection sort's low swap count versus bubble/insertion sort."
 *
 * Example:
 *   Input:  [64, 25, 12, 22, 11]
 *   Output: [11, 12, 22, 25, 64]
 */

// Approach 1: Selection Sort
// Time: O(n^2) | Space: O(1), at most n - 1 swaps
function selectionSort(input) {
  const arr = [...input];
  for (let i = 0; i < arr.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[min]) min = j;
    }
    if (min !== i) [arr[i], arr[min]] = [arr[min], arr[i]];
  }
  return arr;
}

console.log(selectionSort([64, 25, 12, 22, 11])); // [11, 12, 22, 25, 64]
