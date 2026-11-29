// 11. Count The Number Of Subarrays That Sum To K

/**
 * Pattern Used: Hashing / Prefix Sum Frequency Map
 * Why this pattern: Tracking how many times each prefix sum has occurred in
 * a hash map lets you detect, at every index, how many earlier prefixes
 * differ from the current prefix by exactly k, counting all matching
 * subarrays in a single O(n) pass.
 *
 * Interview Scenario:
 * "Given a list of daily profit/loss values, count how many contiguous
 * day-ranges sum to exactly a target value k, for a financial reporting
 * tool."
 *
 * Example:
 *   Input:  nums = [1, 1, 1], k = 2
 *   Output: 2 (subarrays [1,1] at indices [0,1] and [1,2])
 */

// Approach 1: Brute Force
// Time: O(n^2) | Space: O(1)
function subarraySumBrute(nums, k) {
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    let sum = 0;
    for (let j = i; j < nums.length; j++) {
      sum += nums[j];
      if (sum === k) count++;
    }
  }
  return count;
}

console.log(subarraySumBrute([1, 1, 1], 2)); // 2

// Approach 2: Prefix Sum Map
// Time: O(n) | Space: O(n)
function subarraySum(nums, k) {
  const prefixCount = new Map([[0, 1]]); // empty prefix, so subarrays starting at 0 count
  let sum = 0;
  let count = 0;
  for (const num of nums) {
    sum += num;
    count += prefixCount.get(sum - k) || 0;
    prefixCount.set(sum, (prefixCount.get(sum) || 0) + 1);
  }
  return count;
}

console.log(subarraySum([1, 1, 1], 2)); // 2
console.log(subarraySum([1, -1, 0], 0)); // 3
