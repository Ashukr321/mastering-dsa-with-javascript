// 22. Generate all the permutation of the string using recursion
// LeetCode: https://leetcode.com/problems/permutations/ (related)
/**
 * Pattern Used: Backtracking
 * Why this pattern: Each recursive call picks one remaining character to place next, recurses on the rest, and then 'un-picks' it to try the next option, the defining choose-explore-unchoose loop of backtracking.
 *
 * Interview Scenario:
 * "A very common medium-level interview question (Amazon, Adobe, Goldman Sachs) used to test backtracking fundamentals before moving on to harder constraint-based backtracking like N-Queens or Sudoku."
 *
 * Example:
 *   Input:  str = "abc"
 *   Output: ["abc","acb","bac","bca","cab","cba"]
 */

// Approach 1: Backtracking
// Time: O(n * n!) | Space: O(n)
// Choose an unused char, explore, then unchoose. Sorting + skipping repeats avoids duplicate output.
function permutations(str) {
  const chars = [...str].sort();
  const used = new Array(chars.length).fill(false);
  const result = [];
  const path = [];

  function backtrack() {
    if (path.length === chars.length) {
      result.push(path.join(''));
      return;
    }
    for (let i = 0; i < chars.length; i++) {
      if (used[i]) continue;
      if (i > 0 && chars[i] === chars[i - 1] && !used[i - 1]) continue;
      used[i] = true;
      path.push(chars[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }

  backtrack();
  return result;
}

console.log(permutations('abc')); // ["abc","acb","bac","bca","cab","cba"]
console.log(permutations('aab')); // ["aab","aba","baa"]
