// 5. Find The First Non-Repeating Element In An Array

/**
 * Pattern Used: Hashing / Frequency Map With Order Tracking
 * Why this pattern: A single pass builds a frequency map of every element,
 * then a second pass over the original order finds the first element whose
 * count is 1, giving O(n) time instead of the O(n^2) cost of checking each
 * element against every other.
 *
 * Interview Scenario:
 * "Given a stream of log event codes, find the first event code that
 * occurred exactly once, useful for spotting the first 'unique' anomaly in
 * the stream."
 *
 * Example:
 *   Input:  arr = [9, 4, 9, 6, 7, 4]
 *   Output: 6 (first element with frequency 1)
 */

// Approach 1: Nested Loops
// Time: O(n^2) | Space: O(1)
function firstNonRepeatingBrute(arr) {
  for (let i = 0; i < arr.length; i++) {
    let repeated = false;
    for (let j = 0; j < arr.length; j++) {
      if (i !== j && arr[i] === arr[j]) {
        repeated = true;
        break;
      }
    }
    if (!repeated) return arr[i];
  }
  return null;
}

console.log(firstNonRepeatingBrute([9, 4, 9, 6, 7, 4])); // 6

// Approach 2: Frequency Map
// Time: O(n) | Space: O(n)
function firstNonRepeating(arr) {
  const freq = new Map();
  for (const x of arr) freq.set(x, (freq.get(x) || 0) + 1);
  for (const x of arr) {
    if (freq.get(x) === 1) return x;
  }
  return null;
}

console.log(firstNonRepeating([9, 4, 9, 6, 7, 4])); // 6
console.log(firstNonRepeating([1, 1])); // null
