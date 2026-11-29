// 6. Find The Next Greater Element For Every Array Element

/**
 * Pattern Used: Monotonic Stack (Decreasing)
 * Why this pattern: Scanning the array while keeping a stack of indices whose
 * "next greater" answer is still unknown lets each element be pushed and
 * popped at most once, resolving all answers in O(n) instead of the O(n^2)
 * brute-force pairwise scan.
 *
 * Interview Scenario:
 * "Very frequently asked pattern-recognition question: for each element in
 * an array, find the first element to its right that is strictly greater,
 * and explain why a monotonic decreasing stack beats the nested-loop
 * approach."
 *
 * Example:
 *   Input:  arr = [4, 5, 2, 10, 8]
 *   Output: [5, 10, 10, -1, -1]
 */

// Approach 1: Brute Force
// Time: O(n^2) | Space: O(1) extra
function nextGreaterBrute(arr) {
  return arr.map((value, i) => {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] > value) return arr[j];
    }
    return -1;
  });
}

console.log(nextGreaterBrute([4, 5, 2, 10, 8])); // [5, 10, 10, -1, -1]

// Approach 2: Monotonic Stack
// Time: O(n) | Space: O(n)
function nextGreaterStack(arr) {
  const result = new Array(arr.length).fill(-1);
  const stack = []; // indices still waiting for a greater element
  for (let i = 0; i < arr.length; i++) {
    while (stack.length && arr[stack[stack.length - 1]] < arr[i]) {
      result[stack.pop()] = arr[i];
    }
    stack.push(i);
  }
  return result;
}

console.log(nextGreaterStack([4, 5, 2, 10, 8])); // [5, 10, 10, -1, -1]
