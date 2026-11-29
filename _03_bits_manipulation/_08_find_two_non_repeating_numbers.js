// 8. Find the Two Numbers That Appear Only Once in an Array Where All Others Appear Twice

/**
 * Pattern Used: XOR Trick (Bit Partitioning by Rightmost Set Bit)
 * Why this pattern: XOR-ing the whole array cancels duplicate pairs and leaves `x ^ y` for the two unique
 * numbers; picking any bit set in that result splits the array into two groups where x and y fall apart
 * naturally, and XOR-ing each group in isolation recovers both numbers.
 *
 * Interview Scenario:
 * "A harder variant of the single-number problem (LeetCode 260): given an array where every element appears
 * twice except for exactly two elements, find those two elements in O(n) time and O(1) extra space."
 *
 * Example:
 *   Input:  nums = [1, 2, 1, 3, 2, 5]
 *   Output: [3, 5]
 */

// Approach 1: Hash Map
// Time: O(n) | Space: O(n)
function twoSinglesMap(nums) {
  const counts = new Map();
  for (const x of nums) counts.set(x, (counts.get(x) || 0) + 1);
  const result = [];
  for (const [x, c] of counts) {
    if (c === 1) result.push(x);
  }
  return result.sort((p, q) => p - q);
}

console.log(twoSinglesMap([1, 2, 1, 3, 2, 5])); // [3, 5]

// Approach 2: XOR Partition
// Time: O(n) | Space: O(1)
// xor = x ^ y; its lowest set bit is a bit where x and y differ, so it splits them into two groups.
function twoSinglesXor(nums) {
  let xor = 0;
  for (const n of nums) xor ^= n;
  const diffBit = xor & -xor;
  let x = 0;
  let y = 0;
  for (const n of nums) {
    if (n & diffBit) x ^= n;
    else y ^= n;
  }
  return x < y ? [x, y] : [y, x];
}

console.log(twoSinglesXor([1, 2, 1, 3, 2, 5])); // [3, 5]
