// 20. Return maximum occurring characters in the input string

/**
 * Pattern Used: Hashing / Frequency Map
 * Why this pattern: Counting each character's frequency in a map and tracking the running maximum identifies the most frequent character in one pass.
 *
 * Interview Scenario:
 * "Asked at Paytm/Ola as a quick coding-round filter question before moving to harder frequency-based problems like top-k elements."
 *
 * Example:
 *   Input:  str = "testing"
 *   Output: 't'
 */

// Approach 1: Frequency Map
// Time: O(n) | Space: O(k) distinct characters
function maxOccurringChar(str) {
  const freq = new Map();
  for (const ch of str) freq.set(ch, (freq.get(ch) || 0) + 1);
  let best = null;
  let bestCount = 0;
  // Map keeps insertion order, so ties go to the character seen first.
  for (const [ch, count] of freq) {
    if (count > bestCount) {
      best = ch;
      bestCount = count;
    }
  }
  return best;
}

console.log(maxOccurringChar('testing')); // 't'
console.log(maxOccurringChar('')); // null
