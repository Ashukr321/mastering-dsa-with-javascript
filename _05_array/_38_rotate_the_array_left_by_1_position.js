// 38. Rotate the Array left by 1 position
/**
 * Pattern Used: In-place Shift (Rotation by One)
 * Why this pattern: A single left rotation is achieved by caching the first element, shifting the rest left by one index, and appending the cached element at the end, in O(n) time and O(1) extra space.
 *
 * Interview Scenario:
 * "Asked as a quick fundamentals check at service-based companies: 'Rotate a playlist array so the first song moves to the end.' Confirms in-place shifting logic before extending to k-rotations."
 *
 * Example:
 *   Input:  [1, 2, 3, 4, 5]
 *   Output: [2, 3, 4, 5, 1]
 */

// Approach 1: Built-in Shift/Push
// Time: O(n) | Space: O(1)
function rotateLeftShiftPush(arr) {
  if (arr.length > 0) arr.push(arr.shift());
  return arr;
}

console.log(rotateLeftShiftPush([1, 2, 3, 4, 5])); // [2, 3, 4, 5, 1]

// Approach 2: In-place Shift
// Time: O(n) | Space: O(1)
function rotateLeftByOne(arr) {
  if (arr.length === 0) return arr;
  const first = arr[0];
  for (let i = 1; i < arr.length; i++) arr[i - 1] = arr[i];
  arr[arr.length - 1] = first;
  return arr;
}

console.log(rotateLeftByOne([1, 2, 3, 4, 5])); // [2, 3, 4, 5, 1]
