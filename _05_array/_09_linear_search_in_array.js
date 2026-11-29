// 9. Linear search in array
/**
 * Pattern Used: Linear Search
 * Why this pattern: Without any ordering guarantee, the only way to find a target is to scan every element sequentially until a match is found.
 *
 * Interview Scenario:
 * "Basic screening question for freshers: 'Find whether a given product ID exists in this unsorted inventory list.' Confirms fundamentals before discussing binary search trade-offs."
 *
 * Example:
 *   Input:  arr = [4, 2, 7, 1, 9], target = 7
 *   Output: 2 (index)
 */

// Approach 1: Linear Search
// Time: O(n) | Space: O(1)
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

console.log(linearSearch([4, 2, 7, 1, 9], 7)); // 2
console.log(linearSearch([4, 2, 7, 1, 9], 5)); // -1
