// 21. Remove all duplicates from the input string
// LeetCode: https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/ (related)

/**
 * Pattern Used: Stack-based Duplicate Removal
 * Why this pattern: Pushing characters onto a stack and popping when the current character matches the top models adjacent-duplicate cancellation in one linear scan.
 *
 * Interview Scenario:
 * "LeetCode 1047 style question asked at Amazon to test stack-based simplification versus naive repeated-scan approaches."
 *
 * Example:
 *   Input:  str = "abbaca"
 *   Output: "ca"
 */

// Approach 1: Repeated Scan
// Time: O(n^2) | Space: O(n)
function removeDuplicatesRepeated(str) {
  let prev;
  let cur = str;
  do {
    prev = cur;
    cur = cur.replace(/(.)\1/g, ''); // drop every adjacent equal pair, then rescan
  } while (cur !== prev);
  return cur;
}

console.log(removeDuplicatesRepeated('abbaca')); // "ca"

// Approach 2: Stack
// Time: O(n) | Space: O(n)
function removeDuplicatesStack(str) {
  const stack = [];
  for (const ch of str) {
    if (stack.length && stack[stack.length - 1] === ch) stack.pop();
    else stack.push(ch);
  }
  return stack.join('');
}

console.log(removeDuplicatesStack('abbaca')); // "ca"
console.log(removeDuplicatesStack('aa')); // ""
