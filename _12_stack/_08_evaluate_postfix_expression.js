// 8. Evaluate A Postfix (Reverse Polish) Expression

/**
 * Pattern Used: Stack - Operand/Operator Evaluation
 * Why this pattern: In postfix notation every operator immediately follows
 * its operands, so pushing operands and, on seeing an operator, popping the
 * last two operands to apply it and pushing the result back naturally
 * evaluates the expression in a single left-to-right pass.
 *
 * Interview Scenario:
 * "Common calculator/compiler-flavored question: given a postfix expression
 * as tokens (e.g. from a simple calculator backend), evaluate it using a
 * stack and explain why postfix avoids the need for operator precedence
 * rules or parentheses."
 *
 * Example:
 *   Input:  tokens = ["2", "3", "1", "*", "+", "9", "-"]
 *   Output: -4  (2 + (3 * 1) - 9 = -4)
 */

// Approach 1: Stack
// Time: O(n) | Space: O(n)
function evalPostfixStack(tokens) {
  const ops = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    "/": (a, b) => Math.trunc(a / b), // integer division toward zero
  };
  const stack = [];
  for (const token of tokens) {
    if (token in ops) {
      if (stack.length < 2) throw new Error("Invalid expression");
      const b = stack.pop(); // right operand is on top
      const a = stack.pop();
      stack.push(ops[token](a, b));
    } else {
      stack.push(Number(token));
    }
  }
  if (stack.length !== 1) throw new Error("Invalid expression");
  return stack[0];
}

console.log(evalPostfixStack(["2", "3", "1", "*", "+", "9", "-"])); // -4
