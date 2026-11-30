// 6. Move zero to end in array
// LeetCode: https://leetcode.com/problems/move-zeroes/
/**
 * Pattern Used: Two Pointers (Read/Write Pointer)
 * Why this pattern: A slow (write) pointer tracks the next non-zero slot while a fast (read) pointer scans the array, allowing an in-place rearrangement in a single pass.
 *
 * Interview Scenario:
 * "Asked at Google/Amazon phone screens: 'Given an array of sensor readings where 0 means no signal, move all zeros to the end while preserving the order of non-zero readings, in-place.' Tests in-place array manipulation without extra memory."
 *
 * Example:
 *   Input:  [0, 1, 0, 3, 12]
 *   Output: [1, 3, 12, 0, 0]
 */

// Approach 1: Extra Array
// Time: O(n) | Space: O(n)
function moveZerosExtra(nums) {
  const nonZero = nums.filter((n) => n !== 0);
  return [...nonZero, ...Array(nums.length - nonZero.length).fill(0)];
}

console.log(moveZerosExtra([0, 1, 0, 3, 12])); // [1, 3, 12, 0, 0]

// Approach 2: Two Pointers
// Time: O(n) | Space: O(1)
function moveZerosInPlace(nums) {
  // write marks the next slot for a non-zero; swapping keeps relative order
  let write = 0;
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      [nums[write], nums[read]] = [nums[read], nums[write]];
      write++;
    }
  }
  return nums;
}

console.log(moveZerosInPlace([0, 1, 0, 3, 12])); // [1, 3, 12, 0, 0]
