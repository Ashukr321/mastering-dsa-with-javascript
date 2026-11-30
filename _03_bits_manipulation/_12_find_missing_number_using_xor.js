// 12. Find the Missing Number in an Array Containing n Distinct Numbers from 0 to n

/**
 * Pattern Used: XOR Trick (Missing Element via Cancellation)
 * Why this pattern: XOR-ing every index/value from 0 to n together with every element in the array cancels out
 * all numbers that are present, leaving only the one number in the 0..n range that never appeared.
 *
 * Interview Scenario:
 * "A common alternative to the sum-formula approach (LeetCode 268): given an array containing n distinct
 * numbers taken from the range [0, n], find the one number missing from the array without extra space."
 *
 * Example:
 *   Input:  nums = [3, 0, 1]
 *   Output: 2
 */

// Approach 1: Sum Formula
// Time: O(n) | Space: O(1)
function missingNumberSum(nums) {
  const n = nums.length;
  let sum = (n * (n + 1)) / 2;
  for (const x of nums) sum -= x;
  return sum;
}

console.log(missingNumberSum([3, 0, 1])); // 2

// Approach 2: XOR
// Time: O(n) | Space: O(1)
// XOR every index 0..n with every value; matched pairs cancel, leaving the missing one.
function missingNumberXor(nums) {
  let result = nums.length;
  for (let i = 0; i < nums.length; i++) result ^= i ^ nums[i];
  return result;
}

console.log(missingNumberXor([3, 0, 1])); // 2
