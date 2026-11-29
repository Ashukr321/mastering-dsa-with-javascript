// 36. Sort 0 1 and 2
// LeetCode: https://leetcode.com/problems/sort-colors/
/**
 * Pattern Used: Dutch National Flag
 * Why this pattern: With only three distinct values, a single-pass three-pointer partition (low/mid/high) sorts the array in O(n) time and O(1) space without a general-purpose sort.
 *
 * Interview Scenario:
 * "A recurring favorite at Google/Microsoft/Flipkart: 'Sort an array of traffic light states (0=red, 1=yellow, 2=green) in a single pass.' Directly tests the Dutch National Flag partitioning technique."
 *
 * Example:
 *   Input:  [0, 1, 2, 0, 1, 2]
 *   Output: [0, 0, 1, 1, 2, 2]
 */

// Approach 1: Counting
// Time: O(n) | Space: O(1)
function sort012Counting(arr) {
  const count = [0, 0, 0];
  for (const n of arr) count[n]++;
  return arr.fill(0, 0, count[0]).fill(1, count[0], count[0] + count[1]).fill(2, count[0] + count[1]);
}

console.log(sort012Counting([0, 1, 2, 0, 1, 2])); // [0, 0, 1, 1, 2, 2]

// Approach 2: Dutch National Flag
// Time: O(n) | Space: O(1)
function sort012DNF(arr) {
  let low = 0;
  let mid = 0;
  let high = arr.length - 1;
  while (mid <= high) {
    if (arr[mid] === 0) {
      [arr[low], arr[mid]] = [arr[mid], arr[low]];
      low++;
      mid++;
    } else if (arr[mid] === 1) {
      mid++;
    } else {
      // don't advance mid: the swapped-in value is still unchecked
      [arr[mid], arr[high]] = [arr[high], arr[mid]];
      high--;
    }
  }
  return arr;
}

console.log(sort012DNF([0, 1, 2, 0, 1, 2])); // [0, 0, 1, 1, 2, 2]
