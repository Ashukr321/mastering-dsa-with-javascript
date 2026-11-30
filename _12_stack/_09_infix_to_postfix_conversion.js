// 9. Convert An Infix Expression To Postfix Notation

/**
 * Pattern Used: Stack - Operator Precedence Resolution (Shunting-Yard Style)
 * Why this pattern: Operators must wait on a stack until an operator of
 * lower-or-equal precedence (or a closing bracket) forces them to be popped
 * into the output, so a stack is exactly what's needed to reorder operators
 * relative to their operands while respecting precedence and associativity.
 *
 * Interview Scenario:
 * "Compiler-design-flavored question: given a human-readable infix
 * expression like 'a+b*c', convert it to postfix 'abc*+' using a stack to
 * hold operators until precedence rules say they should be emitted."
 *
 * Example:
 *   Input:  expr = "a+b*c-d"
 *   Output: "abc*+d-"
 */

// Approach 1: Shunting-Yard
// Time: O(n) | Space: O(n)
function infixToPostfixStack(expr) {
  const precedence = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };
  const rightAssoc = new Set(["^"]);
  const output = [];
  const stack = [];

  for (const ch of expr) {
    if (ch === " ") continue;
    if (/[a-z0-9]/i.test(ch)) {
      output.push(ch);
    } else if (ch === "(") {
      stack.push(ch);
    } else if (ch === ")") {
      while (stack.length && stack[stack.length - 1] !== "(") output.push(stack.pop());
      stack.pop(); // discard "("
    } else {
      // pop operators that must be applied before ch
      while (stack.length) {
        const top = stack[stack.length - 1];
        if (top === "(") break;
        const higher = precedence[top] > precedence[ch];
        const equalLeft = precedence[top] === precedence[ch] && !rightAssoc.has(ch);
        if (!higher && !equalLeft) break;
        output.push(stack.pop());
      }
      stack.push(ch);
    }
  }
  while (stack.length) output.push(stack.pop());
  return output.join("");
}

console.log(infixToPostfixStack("a+b*c-d")); // "abc*+d-"
console.log(infixToPostfixStack("(a+b)*c^d^e")); // "ab+cde^^*"
