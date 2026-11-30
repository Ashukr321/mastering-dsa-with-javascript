// 27. Find missing number in the array
// LeetCode: https://leetcode.com/problems/missing-number/
/**
 * Pattern Used: Math (Gauss Sum Formula) / XOR Technique
 * Why this pattern: Comparing the expected sum of 1..n with the actual array sum (or using XOR to cancel matching pairs) finds the single missing number in O(n) time and O(1) space.
 *
 * Interview Scenario:
 * "A repeat favorite across MAANG interviews, phrased differently: 'An inventory scan should log crate IDs 1 to n but one is missing — identify it without extra memory.' Reinforces the arithmetic/XOR missing-number trick."
 *
 * Example:
 *   Input:  [3,0,1]
 *   Output: 2
 */

// Approach 1: Sorting
// Time: O(n log n) | Space: O(n)
function missingNumberSort(nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i] !== i) return i;
  }
  return sorted.length;
}

console.log(missingNumberSort([3, 0, 1])); // 2

// Approach 2: Gauss Sum
// Time: O(n) | Space: O(1)
function missingNumberGauss(nums) {
  const n = nums.length;
  return (n * (n + 1)) / 2 - nums.reduce((a, b) => a + b, 0);
}

console.log(missingNumberGauss([3, 0, 1])); // 2

// Approach 3: XOR
// Time: O(n) | Space: O(1)
function missingNumberXOR(nums) {
  // XOR every index 0..n with every value; pairs cancel, the missing number remains
  let xor = nums.length;
  for (let i = 0; i < nums.length; i++) xor ^= i ^ nums[i];
  return xor;
}

console.log(missingNumberXOR([3, 0, 1])); // 2
