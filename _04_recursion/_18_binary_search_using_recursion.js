// 18. Implement binary search using recursion
// LeetCode: https://leetcode.com/problems/binary-search/
/**
 * Pattern Used: Divide and Conquer
 * Why this pattern: Binary search repeatedly halves the search space and recurses into only the relevant half, the textbook divide-and-conquer algorithm with O(log n) time complexity.
 *
 * Interview Scenario:
 * "Asked in virtually every interview loop as a baseline algorithm question, often as a lead-in to trickier variants like 'search in rotated sorted array' or 'find first/last occurrence'."
 *
 * Example:
 *   Input:  arr = [1,3,5,7,9,11], target = 7
 *   Output: 3  (index of 7)
 */

// Approach 1: Recursion
// Time: O(log n) | Space: O(log n)
function binarySearchRecursive(arr, target, lo = 0, hi = arr.length - 1) {
  if (lo > hi) return -1;
  const mid = lo + Math.floor((hi - lo) / 2);
  if (arr[mid] === target) return mid;
  if (arr[mid] < target) return binarySearchRecursive(arr, target, mid + 1, hi);
  return binarySearchRecursive(arr, target, lo, mid - 1);
}

console.log(binarySearchRecursive([1, 3, 5, 7, 9, 11], 7)); // 3
console.log(binarySearchRecursive([1, 3, 5, 7, 9, 11], 4)); // -1
console.log(binarySearchRecursive([], 4)); // -1
