// 7. Count the Total Number of Bits to Flip to Convert Number A to Number B

/**
 * Pattern Used: XOR Trick (Differing Bit Count / Hamming Distance)
 * Why this pattern: XOR-ing A and B produces a 1 wherever the two numbers differ in a bit position, so counting
 * the set bits in `a ^ b` (via Brian Kernighan's algorithm) directly gives the number of bits that must flip.
 *
 * Interview Scenario:
 * "A common follow-up to the set-bits-counting question (LeetCode 461): given two integers, find the number
 * of positions at which their binary representations differ, i.e. the Hamming distance between them."
 *
 * Example:
 *   Input:  a = 4 (0100), b = 14 (1110)
 *   Output: 2
 */

// Approach 1: Compare Each Bit
// Time: O(32) | Space: O(1)
function bitsToFlipCompare(a, b) {
  let count = 0;
  for (let i = 0; i < 32; i++) {
    if (((a >> i) & 1) !== ((b >> i) & 1)) count++;
  }
  return count;
}

console.log(bitsToFlipCompare(4, 14)); // 2

// Approach 2: XOR + Kernighan
// Time: O(number of differing bits) | Space: O(1)
// a ^ b has a 1 exactly where the bits differ; count those 1s.
function bitsToFlipXor(a, b) {
  let x = (a ^ b) >>> 0;
  let count = 0;
  while (x !== 0) {
    x = (x & (x - 1)) >>> 0;
    count++;
  }
  return count;
}

console.log(bitsToFlipXor(4, 14)); // 2
