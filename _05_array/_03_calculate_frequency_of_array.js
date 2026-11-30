// 3. Calculate frequency of array
// LeetCode: https://leetcode.com/problems/sort-array-by-increasing-frequency/
/**
 * Pattern Used: Hashing / Frequency Map
 * Why this pattern: Counting occurrences of each element is the canonical use case for a hash map that maps value -> count in a single pass.
 *
 * Interview Scenario:
 * "Frequently asked at Microsoft/Adobe: 'Given a list of user IDs from a log file, find how many times each user appears.' Tests whether the candidate avoids O(n^2) nested loops in favor of O(n) hashing."
 *
 * Example:
 *   Input:  [1, 2, 2, 3, 3, 3]
 *   Output: { 1: 1, 2: 2, 3: 3 }
 */

// Approach 1: Nested Loops
// Time: O(n^2) | Space: O(n)
function frequencyBrute(arr) {
  const result = {};
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] in result) continue;
    let count = 0;
    for (let j = 0; j < arr.length; j++) {
      if (arr[j] === arr[i]) count++;
    }
    result[arr[i]] = count;
  }
  return result;
}

console.log(frequencyBrute([1, 2, 2, 3, 3, 3])); // { '1': 1, '2': 2, '3': 3 }

// Approach 2: Hash Map
// Time: O(n) | Space: O(n)
function frequencyMap(arr) {
  const freq = new Map();
  for (const num of arr) freq.set(num, (freq.get(num) || 0) + 1);
  return Object.fromEntries(freq);
}

console.log(frequencyMap([1, 2, 2, 3, 3, 3])); // { '1': 1, '2': 2, '3': 3 }
