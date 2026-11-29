// 4. Space Complexity Basics

/**
 * Pattern Used: Space Complexity Analysis
 * Why this pattern: Measures the extra (auxiliary) memory an algorithm uses
 * relative to input size n, separate from the input itself - counting things
 * like additional arrays, hash maps, or recursion call-stack frames, so an
 * algorithm can be judged on memory usage in addition to speed.
 *
 * Interview Scenario:
 * "Interviewers often ask 'can you do this in O(1) extra space?' right after
 * a correct O(n) space solution, expecting you to distinguish input space
 * from auxiliary space and to spot hidden space costs like recursion depth."
 *
 * Example:
 *   Input:  function that creates a new array of size n to store results
 *   Output: O(n) space
 *
 *   Input:  function that swaps elements in place using only a few variables
 *   Output: O(1) space
 */

// Approach 1: O(n) vs O(1) Space
// Time: O(n) | Space: O(n) and O(1)
// Allocates a new array of size n -> O(n) extra space.
function doubledCopy(arr) {
  const result = new Array(arr.length);
  for (let i = 0; i < arr.length; i++) result[i] = arr[i] * 2;
  return result;
}

// Reverses in place with two index variables -> O(1) extra space.
function reverseInPlace(arr) {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  return arr;
}

console.log(doubledCopy([1, 2, 3])); // [2, 4, 6] -> O(n) space
console.log(reverseInPlace([1, 2, 3, 4])); // [4, 3, 2, 1] -> O(1) space
