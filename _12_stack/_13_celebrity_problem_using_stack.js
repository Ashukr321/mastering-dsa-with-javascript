// 13. Find The Celebrity In A Party Using A Stack

/**
 * Pattern Used: Stack - Elimination Duel Technique
 * Why this pattern: Pushing every guest onto a stack, then repeatedly
 * popping two at a time and eliminating whichever one cannot be the
 * celebrity (based on the "knows" relation), narrows the candidates down to
 * a single possible celebrity in O(n) comparisons instead of checking every
 * pair with an O(n^2) matrix scan.
 *
 * Interview Scenario:
 * "Popular 'find the celebrity' interview puzzle: given n people where a
 * celebrity is someone everyone else knows but who knows no one else, and
 * only a knows(a, b) relation is available, find the celebrity (or report
 * none exists) using a stack to eliminate non-candidates efficiently."
 *
 * Example:
 *   Input:  n = 4, knows = matrix where person 2 is known by everyone and
 *           knows no one
 *   Output: 2 (the celebrity)
 */

// Approach 1: Brute Force
// Time: O(n^2) | Space: O(1)
// A celebrity c knows nobody and is known by everyone else.
function isCelebrity(matrix, c) {
  for (let p = 0; p < matrix.length; p++) {
    if (p !== c && (matrix[c][p] || !matrix[p][c])) return false;
  }
  return true;
}

function findCelebrityBrute(matrix) {
  for (let c = 0; c < matrix.length; c++) {
    if (isCelebrity(matrix, c)) return c;
  }
  return -1;
}

const party = [
  [0, 1, 1, 0],
  [0, 0, 1, 0],
  [0, 0, 0, 0],
  [1, 0, 1, 0],
];
console.log(findCelebrityBrute(party)); // 2

// Approach 2: Stack Elimination
// Time: O(n) | Space: O(n)
function findCelebrityStack(matrix) {
  const n = matrix.length;
  if (n === 0) return -1;
  const stack = Array.from({ length: n }, (_, i) => i);
  while (stack.length > 1) {
    const a = stack.pop();
    const b = stack.pop();
    // a knows b -> a is out; a does not know b -> b is out
    stack.push(matrix[a][b] ? b : a);
  }
  const candidate = stack.pop();
  return isCelebrity(matrix, candidate) ? candidate : -1;
}

console.log(findCelebrityStack(party)); // 2
console.log(findCelebrityStack([[0, 1], [1, 0]])); // -1
