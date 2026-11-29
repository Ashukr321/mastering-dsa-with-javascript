// 30. Move all negative to 1 size of the array
/**
 * Pattern Used: Two Pointers (Partitioning)
 * Why this pattern: Negative numbers can be pushed to one side of the array using a two-pointer partition scheme similar to the partition step in quicksort, in a single in-place pass.
 *
 * Interview Scenario:
 * "Asked at Amazon/Flipkart: 'Rearrange an array of temperature deltas so all negative values come before non-negative ones, in-place.' Tests the partitioning pattern used across sorting and rearrangement problems."
 *
 * Example:
 *   Input:  [1, -2, 3, -4, 5, -6]
 *   Output: [-2, -4, -6, 1, 3, 5]
 */

// Approach 1: Extra Array
// Time: O(n) | Space: O(n)
// Stable: keeps the original order of negatives and of non-negatives.
function moveNegativesStable(arr) {
  return [...arr.filter((x) => x < 0), ...arr.filter((x) => x >= 0)];
}

console.log(moveNegativesStable([1, -2, 3, -4, 5, -6])); // [-2, -4, -6, 1, 3, 5]

// Approach 2: Two Pointers
// Time: O(n) | Space: O(1)
// In place, but not stable: order inside each side may change.
function moveNegativesInPlace(arr) {
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    if (arr[left] < 0) left++;
    else if (arr[right] >= 0) right--;
    else {
      [arr[left], arr[right]] = [arr[right], arr[left]];
      left++;
      right--;
    }
  }
  return arr;
}

console.log(moveNegativesInPlace([1, -2, 3, -4, 5, -6])); // [-6, -2, -4, 3, 5, 1]
