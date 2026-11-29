// 23. Write a program to find the largest word in the given string

/**
 * Pattern Used: String Tokenization / Single-Pass Scan
 * Why this pattern: Splitting the sentence into words (or scanning space-delimited tokens) and tracking the longest one found so far solves this in one pass.
 *
 * Interview Scenario:
 * "Asked at Capgemini/Wipro to test word-splitting and tracking a running maximum, a pattern reused in many 'longest X' problems."
 *
 * Example:
 *   Input:  str = "the quickest brown fox"
 *   Output: "quickest"
 */

// Approach 1: Split and Reduce
// Time: O(n) | Space: O(n)
function largestWordSplit(str) {
  return str
    .split(/\s+/)
    .reduce((best, word) => (word.length > best.length ? word : best), '');
}

console.log(largestWordSplit('the quickest brown fox')); // "quickest"

// Approach 2: Single-pass Scan
// Time: O(n) | Space: O(1) besides the result
function largestWordScan(str) {
  let bestStart = 0;
  let bestLen = 0;
  let start = 0;
  for (let i = 0; i <= str.length; i++) {
    if (i === str.length || str[i] === ' ') {
      if (i - start > bestLen) {
        bestStart = start;
        bestLen = i - start;
      }
      start = i + 1;
    }
  }
  return str.slice(bestStart, bestStart + bestLen);
}

console.log(largestWordScan('the quickest brown fox')); // "quickest"
console.log(largestWordScan('')); // ""
