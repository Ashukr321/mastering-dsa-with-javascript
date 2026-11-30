// 1. Two Sum

/**
 * Pattern Used: Hashing / Complement Lookup
 * Why this pattern: Storing each visited value with its index in a hash map
 * lets you check whether the complement (target - current) has already been
 * seen in O(1), turning an O(n^2) brute-force pair search into one O(n) pass.
 *
 * Interview Scenario:
 * "The classic warm-up question: given an array of prices and a target
 * budget, find the indices of the two items that add up exactly to the
 * target, and explain why a hash map beats the nested-loop approach."
 *
 * Example:
 *   Input:  nums = [2, 7, 11, 15], target = 9
 *   Output: [0, 1] (nums[0] + nums[1] = 9)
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
  const seen = new Map(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) return [seen.get(complement), i];
    seen.set(nums[i], i);
  }
  return [];
}

console.log(twoSumHashMap([2, 7, 11, 15], 9)); // [0, 1]
console.log(twoSumHashMap([3, 3], 6)); // [0, 1]
