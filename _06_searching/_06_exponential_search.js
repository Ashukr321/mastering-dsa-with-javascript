// 6. Exponential Search

/**
 * Pattern Used: Exponential Search (Range Doubling + Binary Search)
 * Why this pattern: Finds an upper bound range by repeatedly doubling the
 * index (1, 2, 4, 8, ...) until the target could plausibly lie inside it, then
 * runs binary search within that bounded range, giving O(log n) time without
 * needing to know the array size up front.
 *
 * Interview Scenario:
 * "Asked for unbounded or streaming sorted data where the size isn't known in
 * advance, e.g. searching a sorted, potentially infinite list or API-paginated
 * results: locate the target while minimizing probes into the unknown range."
 *
 * Example:
 *   Input:  arr = [1, 2, 3, ..., 1000] (sorted, size unknown upfront), target = 200
 *   Output: 199 (index of 200, found after doubling range to [128, 256] then binary search)
 */

// Approach 1: Exponential Search
// Time: O(log i) where i = target index | Space: O(1)
// Double the bound (1, 2, 4, ...) until arr[bound] >= target, then binary search [bound/2, bound].
function exponentialSearch(arr, target) {
  const n = arr.length;
  if (n === 0) return -1;
  if (arr[0] === target) return 0;
  let bound = 1;
  while (bound < n && arr[bound] < target) bound *= 2;
  let lo = Math.floor(bound / 2);
  let hi = Math.min(bound, n - 1);
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

const sorted1000 = Array.from({ length: 1000 }, (_, i) => i + 1);
console.log(exponentialSearch(sorted1000, 200)); // 199
console.log(exponentialSearch(sorted1000, 1001)); // -1
