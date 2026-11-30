// 11. Find 2nd largest number in array
/**
 * Pattern Used: Linear Scan / Two Variable Tracking
 * Why this pattern: The second largest value can be found in a single pass by maintaining two variables (largest and second largest) that update together as the array is scanned.
 *
 * Interview Scenario:
 * "Asked at Flipkart/Paytm phone screens: 'Find the runner-up score in a game leaderboard array without sorting.' Tests whether candidates avoid the O(n log n) sort-and-pick shortcut."
 *
 * Example:
 *   Input:  [12, 35, 1, 10, 34, 1]
 *   Output: 34
 */

// Approach 1: Sort Descending
// Time: O(n log n) | Space: O(n)
function secondLargestSort(arr) {
  const unique = [...new Set(arr)].sort((a, b) => b - a);
  return unique.length >= 2 ? unique[1] : -1;
}

console.log(secondLargestSort([12, 35, 1, 10, 34, 1])); // 34

// Approach 2: Two Variables
// Time: O(n) | Space: O(1)
function secondLargestScan(arr) {
  let first = -Infinity;
  let second = -Infinity;
  for (const num of arr) {
    if (num > first) {
      second = first;
      first = num;
    } else if (num > second && num < first) {
      second = num;
    }
  }
  return second === -Infinity ? -1 : second;
}

console.log(secondLargestScan([12, 35, 1, 10, 34, 1])); // 34
console.log(secondLargestScan([5, 5, 5])); // -1
