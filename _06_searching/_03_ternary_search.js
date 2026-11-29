// 3. Ternary Search

/**
 * Pattern Used: Ternary Search (Divide Search Space into Three Parts)
 * Why this pattern: Picks two midpoints that split the range into three parts
 * and compares them to discard one third of the search space each iteration;
 * best suited for locating the extremum of a strictly unimodal function rather
 * than a specific value in a plain sorted array.
 *
 * Interview Scenario:
 * "Asked when the interviewer wants to see if you know binary search has a
 * cousin for optimization problems: given a unimodal (increases then
 * decreases) array or function, find the maximum value efficiently."
 *
 * Example:
 *   Input:  arr = [1, 3, 8, 12, 9, 4] (unimodal)
 *   Output: 12 (peak value, at index 3)
 */

// Approach 1: Linear Scan
// Time: O(n) | Space: O(1)
function peakLinear(arr) {
  if (arr.length === 0) return undefined;
  let best = 0;
  for (let i = 1; i < arr.length; i++) if (arr[i] > arr[best]) best = i;
  return arr[best];
}

console.log(peakLinear([1, 3, 8, 12, 9, 4])); // 12

// Approach 2: Ternary Search
// Time: O(log n) | Space: O(1)
// Assumes strictly unimodal input. If arr[m1] < arr[m2] the peak is right of m1, else left of m2.
function peakTernary(arr) {
  if (arr.length === 0) return undefined;
  let lo = 0;
  let hi = arr.length - 1;
  while (hi - lo > 2) {
    const m1 = lo + Math.floor((hi - lo) / 3);
    const m2 = hi - Math.floor((hi - lo) / 3);
    if (arr[m1] < arr[m2]) lo = m1 + 1;
    else hi = m2 - 1;
  }
  let best = lo;
  for (let i = lo + 1; i <= hi; i++) if (arr[i] > arr[best]) best = i;
  return arr[best];
}

console.log(peakTernary([1, 3, 8, 12, 9, 4])); // 12
console.log(peakTernary([1, 2, 3, 4, 5])); // 5
console.log(peakTernary([7])); // 7
