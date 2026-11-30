// 3. Check If An Expression Has Balanced Parentheses

/**
 * Pattern Used: Stack - Matching Pairs Simulation
 * Why this pattern: Every closing bracket must match the most recently seen
 * unmatched opening bracket, which is exactly the LIFO order a stack gives
 * you - push on open, pop and compare on close.
 *
 * Interview Scenario:
 * "Common compiler/parser-flavored warm-up: given a string containing only
 * '(' and ')', determine whether every opening bracket has a matching
 * closing bracket in the correct order, using a stack to track unmatched
 * opens."
 *
 * Example:
 *   Input:  expr = "(()())"
 *   Output: true (balanced)
 *
 *   Input:  expr = "(()"
 *   Output: false (one unmatched opening bracket)
 */

// Approach 1: Stack
// Time: O(n) | Space: O(n)
function isBalancedStack(expr) {
  const stack = [];
  for (const ch of expr) {
    if (ch === "(") stack.push(ch);
    else if (ch === ")") {
      if (stack.length === 0) return false;
      stack.pop();
    }
  }
  return stack.length === 0;
}

console.log(isBalancedStack("(()())")); // true
console.log(isBalancedStack("(()")); // false

// Approach 2: Counter
// Time: O(n) | Space: O(1)
// With a single bracket type the stack only ever holds "(", so its size is all we need.
function isBalancedCounter(expr) {
  let open = 0;
  for (const ch of expr) {
    if (ch === "(") open++;
    else if (ch === ")" && --open < 0) return false;
  }
  return open === 0;
}

console.log(isBalancedCounter("(()())")); // true
console.log(isBalancedCounter("(()")); // false
