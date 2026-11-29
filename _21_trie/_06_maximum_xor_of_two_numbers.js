// 6. Find the maximum XOR of two numbers in an array using a binary trie
// LeetCode: https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/

/**
 * Pattern Used: Binary Trie (Bitwise Trie over Bit Representations)
 * Why this pattern: Inserting every number's bits (MSB to LSB) into a binary trie lets you greedily walk toward the opposite bit at every level for a fixed number, maximizing XOR in O(32) per number instead of the O(n^2) brute-force pairwise comparison.
 *
 * Interview Scenario:
 * "Bit-manipulation-meets-trie question favored at Amazon/Bloomberg: given an array of integers, find the maximum XOR of any two elements, expecting the O(n) binary trie approach over the naive O(n^2) pairwise scan."
 *
 * Example:
 *   Input:  nums = [3, 10, 5, 25, 2, 8]
 *   Output: 28 (5 XOR 25 = 28)
 */

// Approach 1: Brute Force
// Time: O(n^2) | Space: O(1)
function findMaximumXORBrute(nums) {
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      best = Math.max(best, nums[i] ^ nums[j]);
    }
  }
  return best;
}

console.log(findMaximumXORBrute([3, 10, 5, 25, 2, 8])); // 28

// Approach 2: Binary Trie
// Time: O(31 * n) | Space: O(31 * n)
function findMaximumXOR(nums) {
  const HIGH_BIT = 30; // inputs are non-negative 31-bit integers
  const root = [null, null];

  for (const num of nums) {
    let node = root;
    for (let b = HIGH_BIT; b >= 0; b--) {
      const bit = (num >> b) & 1;
      node = node[bit] ??= [null, null];
    }
  }

  let best = 0;
  for (const num of nums) {
    let node = root;
    let xor = 0;
    for (let b = HIGH_BIT; b >= 0; b--) {
      const want = ((num >> b) & 1) ^ 1; // greedily take the opposite bit
      if (node[want]) {
        xor |= 1 << b;
        node = node[want];
      } else {
        node = node[want ^ 1];
      }
    }
    best = Math.max(best, xor);
  }
  return best;
}

console.log(findMaximumXOR([3, 10, 5, 25, 2, 8])); // 28
