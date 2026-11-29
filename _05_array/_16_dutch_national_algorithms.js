// 16. Dutch national algorithms
// LeetCode: https://leetcode.com/problems/sort-colors/
/**
 * Pattern Used: Dutch National Flag
 * Why this pattern: Partitioning an array of three distinct values (0, 1, 2) in-place is efficiently solved with the three-pointer (low/mid/high) Dutch National Flag technique in a single pass.
 *
 * Interview Scenario:
 * "Asked at Google/Microsoft: 'Sort an array containing only red, white, and blue balls (represented as 0, 1, 2) in-place in one pass.' Tests the three-way partitioning pattern over a generic sort."
 *
 * Example:
 *   Input:  [2,0,2,1,1,0]
 *   Output: [0,0,1,1,2,2]
 */

// Approach 1: Counting Sort
// Time: O(n) | Space: O(1)
function sortColorsCounting(nums) {
  const count = [0, 0, 0];
  for (const n of nums) count[n]++;
  let idx = 0;
  for (let v = 0; v < 3; v++) {
    for (let c = 0; c < count[v]; c++) nums[idx++] = v;
  }
  return nums;
}

console.log(sortColorsCounting([2, 0, 2, 1, 1, 0])); // [0, 0, 1, 1, 2, 2]

// Approach 2: Dutch National Flag
// Time: O(n) | Space: O(1)
function sortColorsDNF(nums) {
  // [0, low) = 0s, [low, mid) = 1s, (high, end] = 2s
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++;
      mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;
    }
  }
  return nums;
}

console.log(sortColorsDNF([2, 0, 2, 1, 1, 0])); // [0, 0, 1, 1, 2, 2]
