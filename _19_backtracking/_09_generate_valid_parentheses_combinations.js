// 9. Generate All Combinations Of Well-Formed Parentheses For Given N Pairs

/**
 * Pattern Used: Backtracking - Choose/Explore/Unchoose With Open/Close Counters
 * Why this pattern: Adds an open paren whenever the open count is below n and
 * a close paren whenever it wouldn't exceed the open count, pruning any
 * branch that would ever produce an invalid (unbalanced) prefix.
 *
 * Interview Scenario:
 * "Common backtracking-with-counters interview question: given n pairs of
 * parentheses, generate all combinations of well-formed (balanced)
 * parentheses strings."
 *
 * Example:
 *   Input:  n = 3
 *   Output: ["((()))", "(()())", "(())()", "()(())", "()()()"]
 */

// Approach 1: Brute Force
// Time: O(2^(2n) * n) | Space: O(n)
function generateParenthesisBrute(n) {
  const result = [];
  const isBalanced = (str) => {
    let bal = 0;
    for (const ch of str) {
      bal += ch === '(' ? 1 : -1;
      if (bal < 0) return false;
    }
    return bal === 0;
  };

  // build every string of length 2n, keep only the balanced ones
  function build(str) {
    if (str.length === 2 * n) {
      if (isBalanced(str)) result.push(str);
      return;
    }
    build(str + '(');
    build(str + ')');
  }

  build('');
  return result;
}

console.log(generateParenthesisBrute(3)); // ["((()))","(()())","(())()","()(())","()()()"]

// Approach 2: Backtracking With Counters
// Time: O(4^n / sqrt(n)) | Space: O(n)
function generateParenthesis(n) {
  const result = [];

  function build(str, open, close) {
    if (str.length === 2 * n) {
      result.push(str);
      return;
    }
    if (open < n) build(str + '(', open + 1, close);
    if (close < open) build(str + ')', open, close + 1);
  }

  build('', 0, 0);
  return result;
}

console.log(generateParenthesis(3)); // ["((()))","(()())","(())()","()(())","()()()"]
