// 5. Interpolation Search

/**
 * Pattern Used: Interpolation Search (Position Estimation via Value Proportion)
 * Why this pattern: Instead of always probing the middle like binary search, it
 * estimates the likely position of the target using linear interpolation based
 * on the target's value relative to the range, giving average O(log log n) on
 * uniformly distributed sorted data (degrades to O(n) worst case otherwise).
 *
 * Interview Scenario:
 * "Comes up when discussing search over uniformly distributed numeric data,
 * e.g. searching a sorted array of phone numbers or timestamps, where you can
 * estimate where the value 'should' be instead of blindly halving."
 *
 * Example:
 *   Input:  arr = [10, 20, 30, 40, 50], target = 40
 *   Output: 3 (index of 40, found in a single probe via interpolation formula)
 */

// Approach 1: Interpolation Search
// Time: O(log log n) avg, O(n) worst | Space: O(1)
// Probe where the target "should" be: lo + (target - arr[lo]) * (hi - lo) / (arr[hi] - arr[lo]).
function interpolationSearch(arr, target) {
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {
    if (arr[hi] === arr[lo]) return arr[lo] === target ? lo : -1; // avoid divide by zero
    const pos = lo + Math.floor(((target - arr[lo]) * (hi - lo)) / (arr[hi] - arr[lo]));
    if (arr[pos] === target) return pos;
    if (arr[pos] < target) lo = pos + 1;
    else hi = pos - 1;
  }
  return -1;
}

console.log(interpolationSearch([10, 20, 30, 40, 50], 40)); // 3
console.log(interpolationSearch([10, 20, 30, 40, 50], 35)); // -1
console.log(interpolationSearch([5, 5, 5], 5)); // 0
