// 7. Counting Sort
// LeetCode: https://leetcode.com/problems/sort-colors/ (related)

/**
 * Pattern Used: Non-comparison Sort - Counting
 * Why this pattern: Tallies the frequency of each distinct value within a known, bounded range, then reconstructs the sorted output directly from the cumulative counts without ever comparing two elements; this achieves O(n + k) time (k = range of values), is stable when built with cumulative offsets, but needs O(k) extra space.
 *
 * Interview Scenario:
 * "Asked as a follow-up to 'Sort Colors' to test whether the candidate recognizes that a small, known value range lets you beat the O(n log n) comparison-sort lower bound with a counting-based approach."
 *
 * Example:
 *   Input:  [4, 2, 2, 8, 3, 3, 1]
 *   Output: [1, 2, 2, 3, 3, 4, 8]
 */

// Approach 1: Frequency Count
// Time: O(n + k) | Space: O(k), k = max - min + 1
// Count each value (offset by min so negatives work), then write values back in order.
function countingSortSimple(arr) {
  if (arr.length === 0) return [];
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const count = new Array(max - min + 1).fill(0);
  for (const x of arr) count[x - min]++;
  const out = [];
  count.forEach((c, i) => {
    for (let k = 0; k < c; k++) out.push(i + min);
  });
  return out;
}

console.log(countingSortSimple([4, 2, 2, 8, 3, 3, 1])); // [1, 2, 2, 3, 3, 4, 8]

// Approach 2: Stable Prefix Sums
// Time: O(n + k) | Space: O(n + k)
// Prefix sums give each value's final end position; filling right-to-left keeps equal keys in order.
function countingSortStable(arr, key = (x) => x) {
  if (arr.length === 0) return [];
  const keys = arr.map(key);
  const min = Math.min(...keys);
  const max = Math.max(...keys);
  const count = new Array(max - min + 1).fill(0);
  for (const k of keys) count[k - min]++;
  for (let i = 1; i < count.length; i++) count[i] += count[i - 1];
  const out = new Array(arr.length);
  for (let i = arr.length - 1; i >= 0; i--) {
    out[--count[keys[i] - min]] = arr[i];
  }
  return out;
}

console.log(countingSortStable([4, 2, 2, 8, 3, 3, 1])); // [1, 2, 2, 3, 3, 4, 8]
console.log(countingSortStable([-2, 0, -5, 3])); // [-5, -2, 0, 3]
