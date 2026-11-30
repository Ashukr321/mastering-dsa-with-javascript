// 14. Find the union of two array
/**
 * Pattern Used: Hashing / Set Union
 * Why this pattern: A hash set (or map) naturally deduplicates while combining elements from both arrays, giving the union in linear time.
 *
 * Interview Scenario:
 * "Asked at Infosys/Wipro service-based interviews: 'Merge two arrays of subscriber lists into a single deduplicated list.' Tests understanding of set semantics implemented via arrays/objects."
 *
 * Example:
 *   Input:  arr1 = [1,2,3], arr2 = [2,3,4]
 *   Output: [1,2,3,4]
 */

// Approach 1: Two Pointers (Sorted)
// Time: O(n + m) | Space: O(n + m)
// Works on sorted inputs and returns a sorted union without hashing.
function unionSorted(arr1, arr2) {
  const result = [];
  let i = 0;
  let j = 0;
  const push = (v) => {
    if (result.length === 0 || result[result.length - 1] !== v) result.push(v);
  };
  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) push(arr1[i++]);
    else if (arr1[i] > arr2[j]) push(arr2[j++]);
    else {
      push(arr1[i++]);
      j++;
    }
  }
  while (i < arr1.length) push(arr1[i++]);
  while (j < arr2.length) push(arr2[j++]);
  return result;
}

console.log(unionSorted([1, 2, 3], [2, 3, 4])); // [1, 2, 3, 4]

// Approach 2: Hash Set
// Time: O(n + m) | Space: O(n + m)
function unionSet(arr1, arr2) {
  return [...new Set([...arr1, ...arr2])];
}

console.log(unionSet([1, 2, 3], [2, 3, 4])); // [1, 2, 3, 4]
