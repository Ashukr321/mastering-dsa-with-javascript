// 1. Count the Number of Set Bits (1s) in the Binary Representation of an Integer

/**
 * Pattern Used: Bit Masking (Brian Kernighan's Algorithm)
 * Why this pattern: Repeatedly clearing the lowest set bit with `n & (n - 1)` removes exactly one 1-bit per
 * iteration, so the loop runs only as many times as there are set bits instead of checking every bit position.
 *
 * Interview Scenario:
 * "A classic bit-manipulation warm-up (LeetCode 191): count how many 1 bits are in the binary form of an
 * unsigned integer, then be ready to explain why Brian Kernighan's trick beats checking all 32 bit positions."
 *
 * Example:
 *   Input:  n = 11 (binary: 1011)
 *   Output: 3
 */

// Approach 1: Check Each Bit
// Time: O(32) | Space: O(1)
function countSetBitsShift(n) {
  let count = 0;
  let x = n >>> 0;
  while (x !== 0) {
    count += x & 1;
    x >>>= 1;
  }
  return count;
}

console.log(countSetBitsShift(11)); // 3

// Approach 2: Brian Kernighan
// Time: O(number of set bits) | Space: O(1)
// n & (n - 1) clears the lowest set bit, so the loop runs once per 1 bit.
function countSetBitsKernighan(n) {
  let count = 0;
  let x = n >>> 0;
  while (x !== 0) {
    x = (x & (x - 1)) >>> 0;
    count++;
  }
  return count;
}

console.log(countSetBitsKernighan(11)); // 3
