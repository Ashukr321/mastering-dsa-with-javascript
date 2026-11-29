// 13. Remove brackets from algebraic expression

/**
 * Pattern Used: Stack-based Bracket Removal
 * Why this pattern: Nested brackets with sign propagation are naturally tracked using a stack that records the current sign context as brackets open and close.
 *
 * Interview Scenario:
 * "A twist on LeetCode 224 (Basic Calculator) style problems, asked at Amazon/Adobe to test stack usage for nested expression simplification."
 *
 * Example:
 *   Input:  expr = "a-(b+c-(d+e))"
 *   Output: "a-b-c+d+e"
 */

// Approach 1: Sign Stack
// Time: O(n) | Space: O(n)
function removeBrackets(expr) {
  const signs = [1]; // sign in effect for each open bracket level
  let sign = 1; // sign of the next operand
  let result = '';
  let inOperand = false;
  for (const ch of expr) {
    const top = signs[signs.length - 1];
    if (ch === '+' || ch === '-') {
      sign = ch === '-' ? -top : top;
      inOperand = false;
    } else if (ch === '(') {
      signs.push(sign);
      inOperand = false;
    } else if (ch === ')') {
      signs.pop();
      inOperand = false;
    } else if (ch !== ' ') {
      if (!inOperand) {
        if (sign < 0) result += '-';
        else if (result) result += '+';
        inOperand = true;
      }
      result += ch;
    }
  }
  return result;
}

console.log(removeBrackets('a-(b+c-(d+e))')); // "a-b-c+d+e"
console.log(removeBrackets('-(a-b)+c')); // "-a+b+c"
