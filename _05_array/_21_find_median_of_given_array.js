// 21. Find median of given array
// LeetCode: https://leetcode.com/problems/median-of-two-sorted-arrays/ (related)
/**
 * Pattern Used: Sorting / Middle Element Selection
 * Why this pattern: The median of an array is found by sorting it (or using a selection algorithm) and picking the middle element(s), averaging them when the length is even.
 *
 * Interview Scenario:
 * "Asked at Flipkart/Adobe: 'Given a list of exam scores, find the median score to decide the passing cutoff.' Tests understanding of odd/even length edge cases when locating the middle."
 *
 * Example:
 *   Input:  [3, 1, 2, 4, 5]
 *   Output: 3
 */

// Approach 1: Sort and Pick Middle
// Time: O(n log n) | Space: O(n)
function findMedian(arr) {
  if (arr.length === 0) return undefined;
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  // even length: average the two middle values
  return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

console.log(findMedian([3, 1, 2, 4, 5])); // 3
console.log(findMedian([4, 1, 3, 2])); // 2.5
