// 9. Get sub string

/**
 * Pattern Used: String Slicing / Index Manipulation
 * Why this pattern: Extracting a substring is fundamentally about correctly using start/end indices, testing understanding of slice/substring boundary semantics.
 *
 * Interview Scenario:
 * "Often used as a quick sanity check early in interviews to confirm the candidate understands 0-based indexing and inclusive/exclusive bounds before harder substring problems."
 *
 * Example:
 *   Input:  str = "hello world", start = 6, end = 11
 *   Output: "world"
 */

// Approach 1: Built-in slice
// Time: O(k) | Space: O(k)
function getSubstringSlice(str, start, end) {
  return str.slice(start, end);
}

console.log(getSubstringSlice('hello world', 6, 11)); // "world"

// Approach 2: Manual Loop
// Time: O(k) | Space: O(k)
function getSubstringManual(str, start, end) {
  // Clamp indices like slice does for out-of-range values.
  const from = Math.max(0, Math.min(start, str.length));
  const to = Math.max(from, Math.min(end, str.length));
  let result = '';
  for (let i = from; i < to; i++) result += str[i];
  return result;
}

console.log(getSubstringManual('hello world', 6, 11)); // "world"
console.log(getSubstringManual('hello', 3, 100)); // "lo"
