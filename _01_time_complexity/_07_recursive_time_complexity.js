// 7. Time Complexity Of Recursive Algorithms (Recurrence Relations)

/**
 * Pattern Used: Recurrence Relations (Recursion Tree / Master Theorem)
 * Why this pattern: A recursive algorithm's running time is expressed as a
 * recurrence relation T(n) that describes the cost of the current call in
 * terms of its recursive subcalls, then solved by expanding a recursion tree
 * or applying the Master Theorem to get a closed-form Big-O.
 *
 * Interview Scenario:
 * "Interviewers ask you to write the recurrence for a divide-and-conquer
 * solution and solve it: given Merge Sort's T(n) = 2T(n/2) + O(n), show why
 * the Master Theorem gives O(n log n), versus naive recursive Fibonacci's
 * T(n) = T(n-1) + T(n-2) + O(1), which gives exponential O(2^n)."
 *
 * Example:
 *   Input:  T(n) = 2T(n/2) + O(n)   (e.g. Merge Sort)
 *   Output: O(n log n)
 *
 *   Input:  T(n) = T(n-1) + T(n-2) + O(1)   (naive recursive Fibonacci)
 *   Output: O(2^n)
 */

// Approach 1: Merge Sort Recurrence
// Time: O(n log n) | Space: O(n)
// T(n) = 2T(n/2) + O(n): log n levels, each doing O(n) merge work.
function mergeSortCounted(arr, counter = { ops: 0 }) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSortCounted(arr.slice(0, mid), counter);
  const right = mergeSortCounted(arr.slice(mid), counter);
  const merged = [];
  let i = 0;
  let j = 0;
  while (i < left.length || j < right.length) {
    counter.ops++;
    if (j >= right.length || (i < left.length && left[i] <= right[j])) merged.push(left[i++]);
    else merged.push(right[j++]);
  }
  return merged;
}

const msCounter = { ops: 0 };
console.log(mergeSortCounted([5, 2, 8, 1, 9, 3, 7, 4], msCounter)); // [1, 2, 3, 4, 5, 7, 8, 9]
console.log(msCounter.ops); // 24 = n * log2(n) = 8 * 3 -> O(n log n)

// Approach 2: Fibonacci Recurrence
// Time: O(2^n) | Space: O(n)
// T(n) = T(n-1) + T(n-2) + O(1): the call tree roughly doubles per level.
function fibNaiveCounted(n, counter = { calls: 0 }) {
  counter.calls++;
  if (n < 2) return n;
  return fibNaiveCounted(n - 1, counter) + fibNaiveCounted(n - 2, counter);
}

for (const n of [10, 20]) {
  const fibCounter = { calls: 0 };
  console.log(fibNaiveCounted(n, fibCounter), fibCounter.calls); // 55 177, then 6765 21891 -> exponential
}
