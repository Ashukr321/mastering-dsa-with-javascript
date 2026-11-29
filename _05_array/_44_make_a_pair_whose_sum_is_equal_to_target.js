// 44. Make a pair of the array element whose sum is equal to target element
// LeetCode: https://leetcode.com/problems/two-sum/
/**
 * Pattern Used: Hashing (Complement Lookup) - Two Sum Pattern
 * Why this pattern: For each element, checking whether its complement (target - element) has already been seen via a hash map finds the matching pair in a single O(n) pass instead of the O(n^2) brute-force nested loop.
 *
 * Interview Scenario:
 * "The most famous interview question of all, asked everywhere from Amazon to Google phone screens: 'Given an array of prices and a budget, find two items whose prices sum exactly to the budget.' Tests the fundamental complement-lookup hashing pattern."
 *
 * Example:
 *   Input:  nums = [2, 7, 11, 15], target = 9
 *   Output: [0, 1] (indices of 2 and 7)
 */

// Approach 1: Brute Force
// Time: O(n^2) | Space: O(1)
function twoSumBrute(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
  return [];
}

console.log(twoSumBrute([2, 7, 11, 15], 9)); // [0, 1]

// Approach 2: Hash Map
// Time: O(n) | Space: O(n)
function twoSumHashMap(nums, target) {
  const indexOf = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (indexOf.has(complement)) return [indexOf.get(complement), i];
    indexOf.set(nums[i], i);
  }
  return [];
}

console.log(twoSumHashMap([2, 7, 11, 15], 9)); // [0, 1]
console.log(twoSumHashMap([3, 3], 6)); // [0, 1]
