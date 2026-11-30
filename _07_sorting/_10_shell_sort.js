// 10. Shell Sort

/**
 * Pattern Used: Comparison Sort - Gap-based Insertion (Diminishing Increment)
 * Why this pattern: Generalizes insertion sort by first comparing and swapping elements that are far apart (using a shrinking gap sequence such as n/2, n/4, ... 1), moving out-of-place elements toward their final position much faster than a single gap-1 pass; depending on the gap sequence (e.g., Knuth's) it runs sub-quadratically (around O(n^1.3)), in-place, but is unstable because of the long-distance swaps.
 *
 * Interview Scenario:
 * "Asked to explain why Shell sort improves on plain insertion sort for medium-sized arrays and to implement the gap-sequence-driven insertion loop without allocating extra memory."
 *
 * Example:
 *   Input:  [12, 34, 54, 2, 3]
 *   Output: [2, 3, 12, 34, 54]
 */

// Approach 1: Gap Halving
// Time: O(n^2) worst | Space: O(1)
// Gapped insertion sort with gaps n/2, n/4, ..., 1; the final gap-1 pass is plain insertion sort.
function shellSort(input) {
  const arr = [...input];
  for (let gap = Math.floor(arr.length / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < arr.length; i++) {
      const curr = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > curr) {
        arr[j] = arr[j - gap];
        j -= gap;
      }
      arr[j] = curr;
    }
  }
  return arr;
}

console.log(shellSort([12, 34, 54, 2, 3])); // [2, 3, 12, 34, 54]

// Approach 2: Knuth Gaps
// Time: O(n^1.5) worst | Space: O(1)
// Gaps 1, 4, 13, 40, ... (h = 3h + 1) perform better than halving in practice.
function shellSortKnuth(input) {
  const arr = [...input];
  let gap = 1;
  while (gap < Math.floor(arr.length / 3)) gap = gap * 3 + 1;
  for (; gap > 0; gap = (gap - 1) / 3) {
    for (let i = gap; i < arr.length; i++) {
      const curr = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > curr) {
        arr[j] = arr[j - gap];
        j -= gap;
      }
      arr[j] = curr;
    }
  }
  return arr;
}

console.log(shellSortKnuth([12, 34, 54, 2, 3])); // [2, 3, 12, 34, 54]
