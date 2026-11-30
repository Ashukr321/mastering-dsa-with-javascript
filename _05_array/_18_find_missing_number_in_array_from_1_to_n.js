// 18. Find missing number in array from 1 to n
// LeetCode: https://leetcode.com/problems/missing-number/
/**
 * Pattern Used: Math (Gauss Sum Formula) / XOR Technique
 * Why this pattern: Since the array should contain 1..n exactly once, the missing number is found by subtracting the actual sum (or XOR) from the expected sum (or XOR) in a single pass, using O(1) extra space.
 *
 * Interview Scenario:
 * "Asked at Amazon/Microsoft: 'An array should contain roll numbers 1 to n but one student's form got lost — find the missing roll number.' Tests knowledge of the arithmetic/XOR trick over hashing with O(n) space."
 *
 * Example:
 *   Input:  [1,2,4,5], n = 5
 *   Output: 3
 */

// Approach 1: Hash Set
// Time: O(n) | Space: O(n)
function missingNumberSet(arr, n) {
  const seen = new Set(arr);
  for (let i = 1; i <= n; i++) {
    if (!seen.has(i)) return i;
  }
  return -1;
}

console.log(missingNumberSet([1, 2, 4, 5], 5)); // 3

// Approach 2: Gauss Sum
// Time: O(n) | Space: O(1)
function missingNumberSum(arr, n) {
  const expected = (n * (n + 1)) / 2;
  return expected - arr.reduce((a, b) => a + b, 0);
}

console.log(missingNumberSum([1, 2, 4, 5], 5)); // 3

// Approach 3: XOR
// Time: O(n) | Space: O(1)
function missingNumberXor(arr, n) {
  // x ^ x = 0, so every present number cancels out and only the missing one remains
  let xor = 0;
  for (let i = 1; i <= n; i++) xor ^= i;
  for (const num of arr) xor ^= num;
  return xor;
}

console.log(missingNumberXor([1, 2, 4, 5], 5)); // 3
