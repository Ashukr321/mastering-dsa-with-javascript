// 25. Find the maximum frequency of array element
// LeetCode: https://leetcode.com/problems/sort-array-by-increasing-frequency/ (related)
/**
 * Pattern Used: Hashing / Frequency Map
 * Why this pattern: Counting each element's occurrences in a hash map and then scanning the map for the largest count identifies the most frequent element in linear time.
 *
 * Interview Scenario:
 * "Asked at Adobe/Flipkart: 'Given an array of product SKUs sold today, find which SKU sold the most units.' Tests the two-step hash-then-scan approach for mode-finding."
 *
 * Example:
 *   Input:  [1, 3, 2, 1, 4, 1]
 *   Output: 1 (frequency 3)
 */

// Approach 1: Nested Loops
// Time: O(n^2) | Space: O(1)
function maxFrequencyBrute(arr) {
  let bestElement = null;
  let bestCount = 0;
  for (let i = 0; i < arr.length; i++) {
    let count = 0;
    for (let j = 0; j < arr.length; j++) {
      if (arr[j] === arr[i]) count++;
    }
    if (count > bestCount) {
      bestCount = count;
      bestElement = arr[i];
    }
  }
  return { element: bestElement, frequency: bestCount };
}

console.log(maxFrequencyBrute([1, 3, 2, 1, 4, 1])); // { element: 1, frequency: 3 }

// Approach 2: Frequency Map
// Time: O(n) | Space: O(n)
function maxFrequencyMap(arr) {
  const freq = new Map();
  let bestElement = null;
  let bestCount = 0;
  for (const num of arr) {
    const c = (freq.get(num) || 0) + 1;
    freq.set(num, c);
    if (c > bestCount) {
      bestCount = c;
      bestElement = num;
    }
  }
  return { element: bestElement, frequency: bestCount };
}

console.log(maxFrequencyMap([1, 3, 2, 1, 4, 1])); // { element: 1, frequency: 3 }
