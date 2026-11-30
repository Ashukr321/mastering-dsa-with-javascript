// 13. Find intersection of two array
// LeetCode: https://leetcode.com/problems/intersection-of-two-arrays/
/**
 * Pattern Used: Hashing / Set Intersection
 * Why this pattern: Storing one array's elements in a hash set allows O(1) average lookups while scanning the second array, yielding the common unique elements efficiently.
 *
 * Interview Scenario:
 * "Asked at Google/Adobe: 'Given two arrays of user IDs from two different marketing campaigns, find users who appear in both.' Tests set-based thinking over brute-force O(n*m) comparison."
 *
 * Example:
 *   Input:  nums1 = [1,2,2,1], nums2 = [2,2]
 *   Output: [2]
 */

// Approach 1: Nested Loops
// Time: O(n * m) | Space: O(min(n, m))
function intersectionBrute(nums1, nums2) {
  const result = [];
  for (const a of nums1) {
    if (nums2.includes(a) && !result.includes(a)) result.push(a);
  }
  return result;
}

console.log(intersectionBrute([1, 2, 2, 1], [2, 2])); // [2]

// Approach 2: Hash Set
// Time: O(n + m) | Space: O(n)
function intersectionSet(nums1, nums2) {
  const set1 = new Set(nums1);
  return [...new Set(nums2.filter((x) => set1.has(x)))];
}

console.log(intersectionSet([1, 2, 2, 1], [2, 2])); // [2]
