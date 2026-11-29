// 4. Prime number in a given range
/**
 * Pattern Used: Brute Force Divisor Check over a Range (Sieve-style Iteration)
 * Why this pattern: Each number in the range is independently tested for primality via trial division up to its
 * square root, and the ones that pass are collected -- the natural extension of a single primality check to a batch.
 *
 * Interview Scenario:
 * "Given a range [start, end], list all primes in it -- a common lead-in to the Sieve of Eratosthenes, testing
 * whether a candidate can spot that repeated trial division is wasteful for large ranges."
 *
 * Example:
 *   Input:  start = 10, end = 20
 *   Output: [11, 13, 17, 19]
 */

// Approach 1: Trial Division
// Time: O((end - start) * sqrt(end)) | Space: O(1) extra
function isPrimeTrial(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function primesInRangeTrial(start, end) {
  const result = [];
  for (let i = Math.max(2, start); i <= end; i++) {
    if (isPrimeTrial(i)) result.push(i);
  }
  return result;
}

console.log(primesInRangeTrial(10, 20)); // [11, 13, 17, 19]

// Approach 2: Sieve of Eratosthenes
// Time: O(end log log end) | Space: O(end)
function primesInRangeSieve(start, end) {
  if (end < 2) return [];
  const isComposite = new Uint8Array(end + 1);
  for (let i = 2; i * i <= end; i++) {
    if (!isComposite[i]) {
      for (let j = i * i; j <= end; j += i) isComposite[j] = 1;
    }
  }
  const result = [];
  for (let i = Math.max(2, start); i <= end; i++) {
    if (!isComposite[i]) result.push(i);
  }
  return result;
}

console.log(primesInRangeSieve(10, 20)); // [11, 13, 17, 19]
