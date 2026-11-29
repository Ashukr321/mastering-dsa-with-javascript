// 5. Quick Sort
// LeetCode: https://leetcode.com/problems/sort-an-array/

/**
 * Pattern Used: Divide and Conquer - In-place Partitioning (Quicksort)
 * Why this pattern: Chooses a pivot and partitions the array in-place so smaller elements land left and larger ones right, then recurses on each partition; average case is O(n log n) with O(log n) stack space, but a poor pivot choice on already-sorted input degrades it to O(n^2), and swaps make it unstable.
 *
 * Interview Scenario:
 * "Asked to implement the partition routine (Lomuto or Hoare scheme) from scratch at a systems-focused interview to test understanding of in-place partitioning, pivot selection strategies, and why naive pivot choice causes worst-case behavior on sorted arrays."
 *
 * Example:
 *   Input:  [10, 7, 8, 9, 1, 5]
 *   Output: [1, 5, 7, 8, 9, 10]
 */

// Approach 1: Lomuto Partition
// Time: O(n log n) avg, O(n^2) on sorted input | Space: O(log n) avg
// Last element is the pivot; everything smaller is swapped to the left of index i.
function quickSortLomuto(input) {
  const arr = [...input];
  const partition = (lo, hi) => {
    const pivot = arr[hi];
    let i = lo;
    for (let j = lo; j < hi; j++) {
      if (arr[j] < pivot) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        i++;
      }
    }
    [arr[i], arr[hi]] = [arr[hi], arr[i]];
    return i;
  };
  const sort = (lo, hi) => {
    if (lo >= hi) return;
    const p = partition(lo, hi);
    sort(lo, p - 1);
    sort(p + 1, hi);
  };
  sort(0, arr.length - 1);
  return arr;
}

console.log(quickSortLomuto([10, 7, 8, 9, 1, 5])); // [1, 5, 7, 8, 9, 10]

// Approach 2: Hoare Random Pivot
// Time: O(n log n) expected | Space: O(log n) expected
// Random pivot avoids the sorted-input worst case; Hoare does fewer swaps and handles duplicates well.
function quickSortHoare(input) {
  const arr = [...input];
  const partition = (lo, hi) => {
    const pivot = arr[lo + Math.floor(Math.random() * (hi - lo + 1))];
    let i = lo - 1;
    let j = hi + 1;
    while (true) {
      do i++; while (arr[i] < pivot);
      do j--; while (arr[j] > pivot);
      if (i >= j) return j;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  };
  const sort = (lo, hi) => {
    if (lo >= hi) return;
    const p = partition(lo, hi);
    sort(lo, p);
    sort(p + 1, hi);
  };
  sort(0, arr.length - 1);
  return arr;
}

console.log(quickSortHoare([10, 7, 8, 9, 1, 5])); // [1, 5, 7, 8, 9, 10]
console.log(quickSortHoare([3, 3, 1, 3, 2, 1])); // [1, 1, 2, 3, 3, 3]
