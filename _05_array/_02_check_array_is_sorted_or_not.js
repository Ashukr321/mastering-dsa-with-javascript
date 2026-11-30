// 2. Check array is sorted or not
/**
 * Pattern Used: Two Pointers (Adjacent Element Comparison)
 * Why this pattern: Determining sortedness only needs comparison of each element with its neighbor, which is a specialized single-pass, adjacent-pair variant of the two-pointer technique.
 *
 * Interview Scenario:
 * "Common in Amazon/Flipkart online assessments as a precursor question: 'Before running binary search on this array, verify it's actually sorted.' Tests whether a candidate reaches for O(n) traversal instead of sorting and comparing."
 *
 * Example:
 *   Input:  [1, 2, 3, 4, 5]
 *   Output: true
 */

// Approach 1: Sort and Compare
// Time: O(n log n) | Space: O(n)
function isSortedBySorting(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  return sorted.every((val, i) => val === arr[i]);
}

console.log(isSortedBySorting([1, 2, 3, 4, 5])); // true

// Approach 2: Adjacent Comparison
// Time: O(n) | Space: O(1)
function isSortedAdjacent(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) return false;
  }
  return true;
}

console.log(isSortedAdjacent([1, 2, 3, 4, 5])); // true
console.log(isSortedAdjacent([1, 3, 2])); // false
