// 2. Binary Search
// LeetCode: https://leetcode.com/problems/binary-search/

/**
 * Pattern Used: Binary Search (Divide and Conquer on Sorted Array)
 * Why this pattern: Repeatedly compares the target to the middle element and
 * discards the half of the search space that cannot contain it, exploiting the
 * sorted-order invariant to run in O(log n).
 *
 * Interview Scenario:
 * "Classic Google/Amazon warm-up question to test O(log n) thinking: given a
 * sorted array, find the index of a target value, then be ready to extend it
 * to lower/upper bound variants (first/last occurrence, insert position)."
 *
 * Example:
 *   Input:  arr = [1, 3, 5, 7, 9, 11], target = 7
 *   Output: 3 (index of 7)
 */

// Approach 1: Iterative Binary Search
// Time: O(log n) | Space: O(1)
function binarySearch(arr, target) {
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

console.log(binarySearch([1, 3, 5, 7, 9, 11], 7)); // 3
console.log(binarySearch([1, 3, 5, 7, 9, 11], 4)); // -1

// Approach 2: Lower Bound
// Time: O(log n) | Space: O(1)
// First index with arr[i] >= target: gives first occurrence and insert position in one routine.
function lowerBound(arr, target) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function binarySearchLowerBound(arr, target) {
  const i = lowerBound(arr, target);
  return arr[i] === target ? i : -1;
}

console.log(binarySearchLowerBound([1, 3, 5, 7, 9, 11], 7)); // 3
console.log(lowerBound([1, 3, 5, 7, 9, 11], 4)); // 2 (insert position)
console.log(binarySearchLowerBound([1, 2, 2, 2, 3], 2)); // 1 (first occurrence)
