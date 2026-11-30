// 1. What Is Big-O, Big-Omega, and Big-Theta Notation

/**
 * Pattern Used: Asymptotic Analysis
 * Why this pattern: Describes how an algorithm's running time or space grows
 * relative to input size n, ignoring constants and lower-order terms, so
 * algorithms can be compared independent of hardware or implementation details.
 * Big-O bounds the worst case from above, Big-Omega bounds the best case from
 * below, and Big-Theta gives a tight bound when both coincide.
 *
 * Interview Scenario:
 * "Interviewers frequently ask you to state the time and space complexity of
 * your own solution right after you write it, and to explain the difference
 * between Big-O (upper bound), Big-Omega (lower bound), and Big-Theta (tight
 * bound) when pressed on what 'worst case' really means."
 *
 * Example:
 *   Input:  function that loops once over an array of n elements
 *   Output: O(n) upper bound, Omega(n) lower bound, Theta(n) tight bound
 */

// Approach 1: Counting Operations
// Time: O(n) | Space: O(1)
// A single pass touches every element once in every case, so best (Omega),
// worst (O) and tight (Theta) bounds all equal n.
function sumArrayCountingOps(arr) {
  let ops = 0;
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    ops++;
  }
  return { sum, ops };
}

for (const n of [10, 100, 1000]) {
  const arr = Array.from({ length: n }, (_, i) => i);
  const { ops } = sumArrayCountingOps(arr);
  console.log(`n = ${n}, ops = ${ops}`); // ops grows exactly with n -> O(n), Omega(n), Theta(n)
}
