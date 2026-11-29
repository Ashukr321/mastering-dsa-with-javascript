// 22. Print all duplicates in the string

/**
 * Pattern Used: Hashing / Frequency Map
 * Why this pattern: A frequency map built in one pass makes it trivial to filter and print every character whose count exceeds one.
 *
 * Interview Scenario:
 * "A common warm-up at Infosys/TCS interviews that naturally follows the 'character frequency' question."
 *
 * Example:
 *   Input:  str = "programming"
 *   Output: r: 2, g: 2, m: 2
 */

// Approach 1: Frequency Map
// Time: O(n) | Space: O(k) distinct characters
function printDuplicates(str) {
  const freq = new Map();
  for (const ch of str) freq.set(ch, (freq.get(ch) || 0) + 1);
  const dups = [];
  for (const [ch, count] of freq) {
    if (count > 1) dups.push(`${ch}: ${count}`);
  }
  console.log(dups.join(', '));
  return dups;
}

printDuplicates('programming'); // r: 2, g: 2, m: 2
