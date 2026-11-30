// 25. Count the number of words in given string

/**
 * Pattern Used: String Splitting / Single-Pass Counting
 * Why this pattern: Splitting on whitespace (after trimming/normalizing) and counting the resulting tokens gives the word count directly.
 *
 * Interview Scenario:
 * "A very common HR/basic coding round question (TCS NQT, Infosys) to test string normalization and split-based counting."
 *
 * Example:
 *   Input:  str = "  Hello   World  "
 *   Output: 2
 */

// Approach 1: Split and Filter
// Time: O(n) | Space: O(n)
function countWordsSplit(str) {
  return str.split(/\s+/).filter(Boolean).length;
}

console.log(countWordsSplit('  Hello   World  ')); // 2

// Approach 2: Single-pass Counting
// Time: O(n) | Space: O(1)
// Count every transition from whitespace into a non-whitespace character.
function countWordsScan(str) {
  let count = 0;
  let inWord = false;
  for (const ch of str) {
    if (/\s/.test(ch)) {
      inWord = false;
    } else if (!inWord) {
      inWord = true;
      count++;
    }
  }
  return count;
}

console.log(countWordsScan('  Hello   World  ')); // 2
console.log(countWordsScan('')); // 0
