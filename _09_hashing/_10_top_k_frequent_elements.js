// 10. Find The Top K Frequent Elements In An Array

/**
 * Pattern Used: Hashing + Bucket Sort / Heap On Frequency Map
 * Why this pattern: A hash map first tallies the frequency of every element
 * in O(n), then bucketing frequencies by count (or using a heap) lets you
 * extract the k most frequent values without fully sorting all distinct
 * elements.
 *
 * Interview Scenario:
 * "Given a log of search queries, find the k most frequently searched terms
 * to power a 'trending searches' widget."
 *
 * Example:
 *   Input:  nums = [1, 1, 1, 2, 2, 3], k = 2
 *   Output: [1, 2] (1 appears 3 times, 2 appears 2 times)
 */

// Approach 1: Sort by Frequency
// Time: O(n log n) | Space: O(n)
function topKFrequentSort(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([num]) => num);
}

console.log(topKFrequentSort([1, 1, 1, 2, 2, 3], 2)); // [1, 2]

// Approach 2: Bucket Sort
// Time: O(n) | Space: O(n)
function topKFrequentBucket(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);
  // buckets[c] holds every number that appears exactly c times.
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, count] of freq) buckets[count].push(num);
  const result = [];
  for (let c = buckets.length - 1; c > 0 && result.length < k; c--) {
    for (const num of buckets[c]) {
      if (result.length === k) break;
      result.push(num);
    }
  }
  return result;
}

console.log(topKFrequentBucket([1, 1, 1, 2, 2, 3], 2)); // [1, 2]
console.log(topKFrequentBucket([1], 1)); // [1]
