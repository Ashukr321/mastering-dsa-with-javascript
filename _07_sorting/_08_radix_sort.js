// 8. Radix Sort
// LeetCode: https://leetcode.com/problems/maximum-gap/ (related)

/**
 * Pattern Used: Non-comparison Sort - Radix/Bucketing (Digit-based)
 * Why this pattern: Sorts integers digit-by-digit (typically least-significant to most-significant) using a stable per-digit bucketing pass (often counting sort internally), giving O(d * (n + b)) time where d is the number of digits and b is the base/bucket count; it never compares whole elements directly, and stability of the digit pass keeps the overall sort stable.
 *
 * Interview Scenario:
 * "Asked in the context of 'Maximum Gap' to test understanding of how digit-wise bucketing on bounded integers can achieve near-linear time and to justify picking radix sort over quicksort/mergesort for that constraint."
 *
 * Example:
 *   Input:  [170, 45, 75, 90, 802, 24, 2, 66]
 *   Output: [2, 24, 45, 66, 75, 90, 170, 802]
 */

// Approach 1: LSD Radix Sort
// Time: O(d * (n + b)) | Space: O(n + b), b = 10
// Stable counting sort on each digit, least significant first.
function countingPassByDigit(arr, exp) {
  const count = new Array(10).fill(0);
  for (const x of arr) count[Math.floor(x / exp) % 10]++;
  for (let i = 1; i < 10; i++) count[i] += count[i - 1];
  const out = new Array(arr.length);
  for (let i = arr.length - 1; i >= 0; i--) {
    out[--count[Math.floor(arr[i] / exp) % 10]] = arr[i];
  }
  return out;
}

function radixSortNonNegative(arr) {
  if (arr.length === 0) return [];
  const max = Math.max(...arr);
  let out = [...arr];
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) out = countingPassByDigit(out, exp);
  return out;
}

// Integers only. Negatives: sort their absolute values separately, reverse, and put them first.
function radixSort(arr) {
  const neg = radixSortNonNegative(arr.filter((x) => x < 0).map((x) => -x)).reverse().map((x) => -x);
  return [...neg, ...radixSortNonNegative(arr.filter((x) => x >= 0))];
}

console.log(radixSort([170, 45, 75, 90, 802, 24, 2, 66])); // [2, 24, 45, 66, 75, 90, 170, 802]
console.log(radixSort([3, -10, 0, -2, 25])); // [-10, -2, 0, 3, 25]
