// 28. Find first duplicate element in array
/**
 * Pattern Used: Hashing / Seen-Set Tracking
 * Why this pattern: Scanning left to right while recording seen elements in a set lets the algorithm return the first element it encounters a second time, in a single pass.
 *
 * Interview Scenario:
 * "Asked at Amazon/Microsoft: 'Given a stream of ticket IDs being processed, return the first ticket ID that gets processed twice.' Tests set-based early-exit detection over sorting-based approaches that lose original order."
 *
 * Example:
 *   Input:  [2, 1, 3, 5, 3, 2]
 *   Output: 3
 */

// Approach 1: Nested Loops
// Time: O(n^2) | Space: O(1)
// "First duplicate" = the value whose second occurrence appears earliest.
function firstDuplicateBrute(arr) {
  for (let j = 1; j < arr.length; j++) {
    for (let i = 0; i < j; i++) {
      if (arr[i] === arr[j]) return arr[j];
    }
  }
  return -1;
}

console.log(firstDuplicateBrute([2, 1, 3, 5, 3, 2])); // 3

// Approach 2: Seen Set
// Time: O(n) | Space: O(n)
function firstDuplicateSet(arr) {
  const seen = new Set();
  for (const num of arr) {
    if (seen.has(num)) return num;
    seen.add(num);
  }
  return -1;
}

console.log(firstDuplicateSet([2, 1, 3, 5, 3, 2])); // 3
console.log(firstDuplicateSet([1, 2, 3])); // -1
