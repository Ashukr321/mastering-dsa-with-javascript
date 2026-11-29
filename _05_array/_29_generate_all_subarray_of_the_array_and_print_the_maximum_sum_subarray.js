// 29. Generate all subarray of the array and print the the maximum sum subarray
// LeetCode: https://leetcode.com/problems/maximum-subarray/ (related)
/**
 * Pattern Used: Brute Force / Nested Loop Subarray Enumeration
 * Why this pattern: Generating every possible subarray with nested loops and summing each one demonstrates the naive O(n^2)/O(n^3) baseline that Kadane's algorithm later optimizes to O(n).
 *
 * Interview Scenario:
 * "Often asked as a follow-up to Kadane's algorithm: 'First show me the brute-force way to find the maximum subarray sum by enumerating all subarrays, then optimize it.' Tests whether a candidate can reason about complexity before jumping to the optimal solution."
 *
 * Example:
 *   Input:  [1, -2, 3, 4, -1]
 *   Output: 7 (subarray [3,4])
 */

// Approach 1: Generate All Subarrays
// Time: O(n^3) | Space: O(n^3)
function allSubarrays(arr) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i; j < arr.length; j++) result.push(arr.slice(i, j + 1));
  }
  return result;
}

function maxSubarrayFromAll(arr) {
  let best = null;
  let bestSum = -Infinity;
  for (const sub of allSubarrays(arr)) {
    const sum = sub.reduce((a, b) => a + b, 0);
    if (sum > bestSum) {
      bestSum = sum;
      best = sub;
    }
  }
  return { sum: bestSum, subarray: best };
}

console.log(allSubarrays([1, 2, 3])); // [ [1], [1, 2], [1, 2, 3], [2], [2, 3], [3] ]
console.log(maxSubarrayFromAll([1, -2, 3, 4, -1])); // { sum: 7, subarray: [ 3, 4 ] }

// Approach 2: Running Sum
// Time: O(n^2) | Space: O(1)
// Extend each start index one element at a time instead of re-summing every slice.
function maxSubarrayRunning(arr) {
  let bestSum = -Infinity;
  let bestStart = 0;
  let bestEnd = -1;
  for (let i = 0; i < arr.length; i++) {
    let sum = 0;
    for (let j = i; j < arr.length; j++) {
      sum += arr[j];
      if (sum > bestSum) {
        bestSum = sum;
        bestStart = i;
        bestEnd = j;
      }
    }
  }
  return { sum: bestSum, subarray: arr.slice(bestStart, bestEnd + 1) };
}

console.log(maxSubarrayRunning([1, -2, 3, 4, -1])); // { sum: 7, subarray: [ 3, 4 ] }
