// 42. Move negative number one side in array
/**
 * Pattern Used: Two Pointers (Partitioning)
 * Why this pattern: Negative numbers are segregated to one side using a two-pointer partition pass, similar to the partition step of quicksort, achieving the rearrangement in-place in O(n) time.
 *
 * Interview Scenario:
 * "Asked at Flipkart/Adobe as a rearrangement fundamentals check: 'Rearrange an array of profit/loss entries so all losses appear before gains, in-place.' Tests the same partitioning pattern used in Dutch National Flag and quicksort."
 *
 * Example:
 *   Input:  [-1, 2, -3, 4, 5, -6]
 *   Output: [-1, -3, -6, 2, 4, 5]
 */

// Approach 1: Stable Partition
// Time: O(n) | Space: O(n)
function moveNegativeStable(arr) {
  const negatives = [];
  const others = [];
  for (const x of arr) (x < 0 ? negatives : others).push(x);
  return [...negatives, ...others];
}

console.log(moveNegativeStable([-1, 2, -3, 4, 5, -6])); // [-1, -3, -6, 2, 4, 5]

// Approach 2: Two Pointers
// Time: O(n) | Space: O(1)
// In-place Lomuto-style partition: every negative is swapped into the growing left zone.
// Negatives keep their order; non-negatives may be reordered.
function moveNegativeInPlace(arr) {
  let boundary = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
      [arr[boundary], arr[i]] = [arr[i], arr[boundary]];
      boundary++;
    }
  }
  return arr;
}

console.log(moveNegativeInPlace([-1, 2, -3, 4, 5, -6])); // [-1, -3, -6, 4, 5, 2]
