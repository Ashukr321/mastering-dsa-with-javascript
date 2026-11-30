// 41. Check array is subset of another array using unOrder_map use frequency
/**
 * Pattern Used: Hashing / Frequency Map
 * Why this pattern: Using a map (unordered_map-style) to store frequencies of the larger array lets each element of the smaller array be checked and decremented in O(1) average time, confirming subset validity including duplicate counts.
 *
 * Interview Scenario:
 * "Asked at Paytm/Amazon as a variation of the earlier subset question: 'Verify using a frequency map whether one array of purchased items is fully contained within a warehouse stock array.' Tests explicit map-based frequency tracking."
 *
 * Example:
 *   Input:  arr1 = [11,1,13,21,3,7], arr2 = [11,3,7,1]
 *   Output: true
 */

// Approach 1: Sort + Two Pointers
// Time: O(n log n + m log m) | Space: O(n + m)
function isSubsetSorted(arr1, arr2) {
  const a = [...arr1].sort((x, y) => x - y);
  const b = [...arr2].sort((x, y) => x - y);
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] < b[j]) i++;
    else if (a[i] === b[j]) {
      i++;
      j++;
    } else return false;
  }
  return j === b.length;
}

console.log(isSubsetSorted([11, 1, 13, 21, 3, 7], [11, 3, 7, 1])); // true

// Approach 2: Frequency Map
// Time: O(n + m) | Space: O(n)
function isSubsetMap(arr1, arr2) {
  const freq = new Map();
  for (const x of arr1) freq.set(x, (freq.get(x) || 0) + 1);
  for (const x of arr2) {
    const c = freq.get(x) || 0;
    if (c === 0) return false;
    freq.set(x, c - 1);
  }
  return true;
}

console.log(isSubsetMap([11, 1, 13, 21, 3, 7], [11, 3, 7, 1])); // true
console.log(isSubsetMap([10, 5, 2, 23, 19], [19, 5, 3])); // false
