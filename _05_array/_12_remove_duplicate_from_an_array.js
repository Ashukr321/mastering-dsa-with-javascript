// 12. Remove Duplicate from an array
// LeetCode: https://leetcode.com/problems/remove-duplicates-from-sorted-array/
/**
 * Pattern Used: Two Pointers (In-place Deduplication)
 * Why this pattern: For a sorted array, duplicates are adjacent, so a slow pointer marks the last unique position while a fast pointer scans ahead, enabling in-place removal in one pass.
 *
 * Interview Scenario:
 * "A staple LeetCode Easy asked at Amazon/Microsoft: 'Given a sorted array of log timestamps, remove duplicate entries in-place and return the new length.' Tests in-place array mutation without extra memory."
 *
 * Example:
 *   Input:  [1, 1, 2, 2, 3]
 *   Output: [1, 2, 3] (length 3)
 */

// Approach 1: Set
// Time: O(n) | Space: O(n)
function removeDuplicatesSet(arr) {
  return [...new Set(arr)];
}

console.log(removeDuplicatesSet([1, 1, 2, 2, 3])); // [1, 2, 3]

// Approach 2: Two Pointers
// Time: O(n) | Space: O(1)
// Assumes a sorted array (LeetCode 26): returns the new length, unique values sit in the prefix.
function removeDuplicatesInPlace(nums) {
  if (nums.length === 0) return 0;
  let write = 1;
  for (let read = 1; read < nums.length; read++) {
    if (nums[read] !== nums[write - 1]) nums[write++] = nums[read];
  }
  return write;
}

const dedupInput = [1, 1, 2, 2, 3];
const dedupLen = removeDuplicatesInPlace(dedupInput);
console.log(dedupInput.slice(0, dedupLen), dedupLen); // [1, 2, 3] 3
