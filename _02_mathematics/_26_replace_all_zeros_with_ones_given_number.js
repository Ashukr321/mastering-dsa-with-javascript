// 26. Replace all 0's with 1's in a given number
/**
 * Pattern Used: Digit Extraction and Reconstruction via Modulo/Division
 * Why this pattern: The number is decomposed digit by digit with `% 10`/`/ 10`; every digit equal to 0 is
 * substituted with 1, and the digits are reassembled in original order to rebuild the transformed number.
 *
 * Interview Scenario:
 * "Tests digit-level transformation skills without resorting to string conversion: rebuild a number after
 * replacing every occurrence of a specific digit, useful groundwork for masking/formatting-style problems."
 *
 * Example:
 *   Input:  1023
 *   Output: 1123
 */

// Approach 1: String Replace
// Time: O(d) | Space: O(d)
function replaceZerosString(num) {
  return Number(String(num).replaceAll('0', '1'));
}

console.log(replaceZerosString(1023)); // 1123

// Approach 2: Digit Reconstruction
// Time: O(d) | Space: O(1)
function replaceZerosMath(num) {
  if (num === 0) return 1;
  let n = Math.abs(num);
  let result = 0;
  let place = 1;
  while (n > 0) {
    const digit = n % 10;
    result += (digit === 0 ? 1 : digit) * place;
    place *= 10;
    n = Math.floor(n / 10);
  }
  return num < 0 ? -result : result;
}

console.log(replaceZerosMath(1023)); // 1123
