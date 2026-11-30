// 9. Bucket Sort
// LeetCode: https://leetcode.com/problems/top-k-frequent-elements/ (related)

/**
 * Pattern Used: Non-comparison Sort - Bucketing/Distribution
 * Why this pattern: Distributes elements into a fixed number of buckets based on their value range, sorts each bucket individually (commonly with insertion sort), then concatenates the buckets in order; this gives average O(n + k) time when input is uniformly distributed, but degrades toward O(n^2) if values cluster into few buckets.
 *
 * Interview Scenario:
 * "Asked when sorting uniformly distributed floating-point data (e.g., normalized scores in [0,1)) to test whether the candidate understands the distribution assumption bucket sort relies on and can compose it with a per-bucket comparison sort."
 *
 * Example:
 *   Input:  [0.42, 0.32, 0.75, 0.12, 0.9]
 *   Output: [0.12, 0.32, 0.42, 0.75, 0.9]
 */

// Approach 1: Bucket Sort
// Time: O(n + k) avg, O(n^2) worst | Space: O(n + k)
// Spread values into n buckets by their position in [min, max], insertion-sort each, concatenate.
function insertionSortInPlace(arr) {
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

function bucketSort(arr, bucketCount = arr.length) {
  if (arr.length <= 1) return [...arr];
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  if (min === max) return [...arr];
  const buckets = Array.from({ length: bucketCount }, () => []);
  for (const x of arr) {
    const idx = Math.min(bucketCount - 1, Math.floor(((x - min) / (max - min)) * bucketCount));
    buckets[idx].push(x);
  }
  return buckets.flatMap(insertionSortInPlace);
}

console.log(bucketSort([0.42, 0.32, 0.75, 0.12, 0.9])); // [0.12, 0.32, 0.42, 0.75, 0.9]
console.log(bucketSort([29, 3, 47, 11, 3])); // [3, 3, 11, 29, 47]
