// 5. Sort A Stack Using Recursion (No Extra Data Structure)

/**
 * Pattern Used: Recursion - Insert-in-Sorted-Order Technique
 * Why this pattern: Recursively popping every element down to an empty
 * stack, then using a helper recursion to insert each popped element back in
 * its correct sorted position, sorts the stack using only the call stack as
 * auxiliary storage instead of another array or stack.
 *
 * Interview Scenario:
 * "Extension of the stack-reversal problem: sort a stack in ascending order
 * (smallest on top) without using any loop, array, or extra explicit stack -
 * only recursive function calls."
 *
 * Example:
 *   Input:  stack (top -> bottom) = [3, 1, 4, 2]
 *   Output: stack (top -> bottom) = [1, 2, 3, 4]
 */

// Approach 1: Recursion
// Time: O(n^2) | Space: O(n) call stack
// Array end = top of stack; the smallest value ends up on top.
function insertSorted(stack, value) {
  if (stack.length === 0 || stack[stack.length - 1] >= value) {
    stack.push(value);
    return;
  }
  const top = stack.pop();
  insertSorted(stack, value);
  stack.push(top);
}

function sortStackRecursive(stack) {
  if (stack.length === 0) return stack;
  const top = stack.pop();
  sortStackRecursive(stack);
  insertSorted(stack, top);
  return stack;
}

// top -> bottom [3, 1, 4, 2] is the array [2, 4, 1, 3] (top at the end)
const toSort = [2, 4, 1, 3];
sortStackRecursive(toSort);
console.log([...toSort].reverse()); // [1, 2, 3, 4] (top -> bottom)
