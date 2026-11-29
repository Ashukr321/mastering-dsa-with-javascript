// 39. Rotate array right by 1 position
/**
 * Pattern Used: In-place Shift (Rotation by One)
 * Why this pattern: A single right rotation is achieved by caching the last element, shifting every other element right by one index, and placing the cached element at the front.
 *
 * Interview Scenario:
 * "Asked alongside the left-rotation variant: 'Rotate a playlist array so the last song moves to the front.' Tests whether the candidate can mirror the left-rotation logic in the opposite direction."
 *
 * Example:
 *   Input:  [1, 2, 3, 4, 5]
 *   Output: [5, 1, 2, 3, 4]
 */

// Approach 1: Built-in Pop/Unshift
// Time: O(n) | Space: O(1)
function rotateRightPopUnshift(arr) {
  if (arr.length > 0) arr.unshift(arr.pop());
  return arr;
}

console.log(rotateRightPopUnshift([1, 2, 3, 4, 5])); // [5, 1, 2, 3, 4]

// Approach 2: In-place Shift
// Time: O(n) | Space: O(1)
function rotateRightByOne(arr) {
  if (arr.length === 0) return arr;
  const last = arr[arr.length - 1];
  for (let i = arr.length - 1; i > 0; i--) arr[i] = arr[i - 1];
  arr[0] = last;
  return arr;
}

console.log(rotateRightByOne([1, 2, 3, 4, 5])); // [5, 1, 2, 3, 4]
