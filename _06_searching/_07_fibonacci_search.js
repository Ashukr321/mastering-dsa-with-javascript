// 7. Fibonacci Search

/**
 * Pattern Used: Fibonacci Search (Divide Search Space Using Fibonacci Numbers)
 * Why this pattern: Uses Fibonacci numbers to split the sorted array into
 * unequal sections instead of an exact half, so it narrows the search using
 * only addition/subtraction (no division), giving O(log n) time - handy on
 * hardware or embedded systems where division is a costly operation.
 *
 * Interview Scenario:
 * "Asked to show awareness of alternatives to binary search: search a sorted
 * array using only addition and subtraction (e.g. on constrained/embedded
 * systems where division is expensive), using Fibonacci numbers to pick split
 * points."
 *
 * Example:
 *   Input:  arr = [10, 22, 35, 40, 45, 50, 80, 82, 85], target = 85
 *   Output: 8 (index of 85, found by narrowing the range with Fibonacci offsets)
 */

// Approach 1: Fibonacci Search
// Time: O(log n) | Space: O(1)
// Split points come from Fibonacci numbers, so only addition/subtraction is needed.
function fibonacciSearch(arr, target) {
  const n = arr.length;
  let fib2 = 0; // F(k-2)
  let fib1 = 1; // F(k-1)
  let fib = fib2 + fib1; // F(k), smallest Fibonacci >= n
  while (fib < n) {
    fib2 = fib1;
    fib1 = fib;
    fib = fib2 + fib1;
  }
  let offset = -1; // everything up to offset is known to be < target
  while (fib > 1) {
    const i = Math.min(offset + fib2, n - 1);
    if (arr[i] < target) {
      fib = fib1;
      fib1 = fib2;
      fib2 = fib - fib1;
      offset = i;
    } else if (arr[i] > target) {
      fib = fib2;
      fib1 = fib1 - fib2;
      fib2 = fib - fib1;
    } else {
      return i;
    }
  }
  if (fib1 === 1 && offset + 1 < n && arr[offset + 1] === target) return offset + 1;
  return -1;
}

const fibArr = [10, 22, 35, 40, 45, 50, 80, 82, 85];
console.log(fibonacciSearch(fibArr, 85)); // 8
console.log(fibonacciSearch(fibArr, 10)); // 0
console.log(fibonacciSearch(fibArr, 41)); // -1
console.log(fibonacciSearch([], 1)); // -1
