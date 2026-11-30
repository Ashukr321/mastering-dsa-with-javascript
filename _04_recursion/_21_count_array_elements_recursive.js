// 21. Recursive count the number of array element
/**
 * Pattern Used: Linear Recursion over Array (Shrink Input by One Element per Call)
 * Why this pattern: The array is processed by recursing on the sub-array minus the first (or last) element and adding 1 for the current element, reimplementing Array.length recursively to build intuition for recursive array traversal.
 *
 * Interview Scenario:
 * "A basic building-block question used to check if a candidate can traverse an array recursively (via index or slice) before moving on to harder array recursion problems like max/min/sum."
 *
 * Example:
 *   Input:  arr = [4, 8, 15, 16, 23]
 *   Output: 5
 */

// Approach 1: Slice Recursion
// Time: O(n^2) | Space: O(n^2)
// count([a, ...rest]) = 1 + count(rest); slice copies the array each call.
function countElements(arr) {
  if (arr.length === 0) return 0;
  return 1 + countElements(arr.slice(1));
}

console.log(countElements([4, 8, 15, 16, 23])); // 5

// Approach 2: Index Recursion
// Time: O(n) | Space: O(n)
// Walks with an index and stops when the slot is past the end (no .length or copies).
function countElementsIdx(arr, i = 0) {
  if (!(i in arr)) return 0;
  return 1 + countElementsIdx(arr, i + 1);
}

console.log(countElementsIdx([4, 8, 15, 16, 23])); // 5
console.log(countElementsIdx([])); // 0
