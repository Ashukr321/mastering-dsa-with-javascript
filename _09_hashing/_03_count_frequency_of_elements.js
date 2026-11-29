// 3. Count Frequency Of Elements In An Array

/**
 * Pattern Used: Hashing / Frequency Map
 * Why this pattern: A hash map keyed by element value lets you tally how many
 * times each value occurs in a single linear scan, which is the foundation
 * for many downstream problems like mode-finding and anagram checks.
 *
 * Interview Scenario:
 * "Given a stream of product IDs sold today, produce a count of how many
 * units of each product were sold, without sorting the data first."
 *
 * Example:
 *   Input:  arr = [4, 5, 4, 6, 5, 4]
 *   Output: { '4': 3, '5': 2, '6': 1 }
 */

// Approach 1: Frequency Map
// Time: O(n) | Space: O(n)
function countFrequency(arr) {
  const freq = {};
  for (const item of arr) {
    freq[item] = (freq[item] || 0) + 1;
  }
  return freq;
}

console.log(countFrequency([4, 5, 4, 6, 5, 4])); // { '4': 3, '5': 2, '6': 1 }

// Approach 2: Map Object
// Time: O(n) | Space: O(n)
// A Map keeps original key types (number 4, not string '4') and insertion order.
function countFrequencyMap(arr) {
  const freq = new Map();
  for (const item of arr) {
    freq.set(item, (freq.get(item) || 0) + 1);
  }
  return freq;
}

console.log(countFrequencyMap([4, 5, 4, 6, 5, 4])); // Map(3) { 4 => 3, 5 => 2, 6 => 1 }
