// 37. Find the intersection of the array
// LeetCode: https://leetcode.com/problems/intersection-of-two-arrays-ii/
/**
 * Pattern Used: Hashing / Frequency Map (Intersection with Duplicates)
 * Why this pattern: Unlike a simple set intersection, this variant must respect duplicate counts, so a frequency map of one array is decremented as matches are found in the other, in linear time.
 *
 * Interview Scenario:
 * "Asked at Facebook/Amazon: 'Given two arrays of item counts from two warehouses, find the items common to both, preserving how many times each appears.' Tests the distinction between set intersection and multiset (frequency-aware) intersection."
 *
 * Example:
 *   Input:  nums1 = [1,2,2,1], nums2 = [2,2]
 *   Output: [2, 2]
 */

// Approach 1: Sort + Two Pointers
// Time: O(n log n + m log m) | Space: O(n + m)
function intersectSorted(nums1, nums2) {
  const a = [...nums1].sort((x, y) => x - y);
  const b = [...nums2].sort((x, y) => x - y);
  const result = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] < b[j]) i++;
    else if (a[i] > b[j]) j++;
    else {
      result.push(a[i]);
      i++;
      j++;
    }
  }
  return result;
}

console.log(intersectSorted([1, 2, 2, 1], [2, 2])); // [2, 2]

// Approach 2: Frequency Map
// Time: O(n + m) | Space: O(n)
function intersectFreq(nums1, nums2) {
  const freq = new Map();
  for (const x of nums1) freq.set(x, (freq.get(x) || 0) + 1);
  const result = [];
  for (const x of nums2) {
    const c = freq.get(x) || 0;
    if (c > 0) {
      result.push(x);
      freq.set(x, c - 1);
    }
  }
  return result;
}

console.log(intersectFreq([1, 2, 2, 1], [2, 2])); // [2, 2]
