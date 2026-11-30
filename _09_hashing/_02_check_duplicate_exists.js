// 2. Check If Duplicate Exists In An Array

/**
 * Pattern Used: Hashing / Set-based Existence Check
 * Why this pattern: Inserting each element into a Set while scanning gives
 * an O(1) "have I seen this before" check, so the whole array can be verified
 * for duplicates in a single O(n) pass instead of comparing every pair.
 *
 * Interview Scenario:
 * "Given a list of scanned ticket IDs at a concert entrance, determine if
 * any ticket was scanned twice, and justify why a hash set is faster than
 * sorting first."
 *
 * Example:
 *   Input:  nums = [1, 2, 3, 1]
 *   Output: true (1 appears twice)
 */

// Approach 1: Sorting
// Time: O(n log n) | Space: O(n)
function containsDuplicateSort(nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) return true;
  }
  return false;
}

console.log(containsDuplicateSort([1, 2, 3, 1])); // true

// Approach 2: Hash Set
// Time: O(n) | Space: O(n)
function containsDuplicateSet(nums) {
  const seen = new Set();
  for (const num of nums) {
    if (seen.has(num)) return true;
    seen.add(num);
  }
  return false;
}

console.log(containsDuplicateSet([1, 2, 3, 1])); // true
console.log(containsDuplicateSet([1, 2, 3, 4])); // false
