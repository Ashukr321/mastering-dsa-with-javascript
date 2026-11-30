// 23. Check array is subset of another array or not
/**
 * Pattern Used: Hashing / Frequency Map
 * Why this pattern: Building a frequency map of the larger array allows O(1) average lookups to verify that every element (and its required count) of the smaller array is present.
 *
 * Interview Scenario:
 * "Asked at Amazon/Paytm: 'Given a required ingredients list and a pantry inventory array, check if the pantry can fulfill the recipe.' Tests frequency-aware subset checking instead of naive nested loops."
 *
 * Example:
 *   Input:  arr1 = [1,2,3,4,5], arr2 = [2,4]
 *   Output: true
 */

// Approach 1: Nested Loops
// Time: O(n * m) | Space: O(1)
function isSubsetBrute(arr1, arr2) {
  return arr2.every((x) => arr1.includes(x));
}

console.log(isSubsetBrute([1, 2, 3, 4, 5], [2, 4])); // true

// Approach 2: Frequency Map
// Time: O(n + m) | Space: O(n)
// Counts respect duplicates: arr2 = [2, 2] is not a subset of [2].
function isSubsetFreq(arr1, arr2) {
  const freq = new Map();
  for (const x of arr1) freq.set(x, (freq.get(x) || 0) + 1);
  for (const x of arr2) {
    const c = freq.get(x) || 0;
    if (c === 0) return false;
    freq.set(x, c - 1);
  }
  return true;
}

console.log(isSubsetFreq([1, 2, 3, 4, 5], [2, 4])); // true
console.log(isSubsetFreq([2], [2, 2])); // false
