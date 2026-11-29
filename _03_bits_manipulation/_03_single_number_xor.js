// 3. Find the Single Number in an Array Where Every Other Element Appears Twice

/**
 * Pattern Used: XOR Trick (Cancellation of Duplicate Pairs)
 * Why this pattern: XOR-ing a number with itself yields 0 and XOR is commutative/associative, so XOR-ing every
 * element together cancels out all duplicate pairs and leaves only the element that appears once.
 *
 * Interview Scenario:
 * "A staple XOR question (LeetCode 136): given a non-empty array where every element appears exactly twice
 * except for one, find that single element in O(n) time and O(1) extra space."
 *
 * Example:
 *   Input:  nums = [4, 1, 2, 1, 2]
 *   Output: 4
 */

// Approach 1: Hash Map
// Time: O(n) | Space: O(n)
function singleNumberMap(nums) {
  const counts = new Map();
  for (const x of nums) counts.set(x, (counts.get(x) || 0) + 1);
  for (const [x, c] of counts) {
    if (c === 1) return x;
  }
  return undefined;
}

console.log(singleNumberMap([4, 1, 2, 1, 2])); // 4

// Approach 2: XOR
// Time: O(n) | Space: O(1)
// x ^ x = 0 and x ^ 0 = x, so every pair cancels out.
function singleNumberXor(nums) {
  let result = 0;
  for (const x of nums) result ^= x;
  return result;
}

console.log(singleNumberXor([4, 1, 2, 1, 2])); // 4
