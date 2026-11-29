// 29. Generate all the permutation of the string
// LeetCode: https://leetcode.com/problems/permutations/ (related)

/**
 * Pattern Used: Backtracking
 * Why this pattern: Generating every arrangement of characters requires exploring each choice, recursing on the remainder, and backtracking to try the next option.
 *
 * Interview Scenario:
 * "LeetCode 46 / 'permutations of a string' is a staple at Microsoft/Amazon to test recursive backtracking and state restoration."
 *
 * Example:
 *   Input:  str = "abc"
 *   Output: ["abc","acb","bac","bca","cab","cba"]
 */

// Approach 1: Backtracking
// Time: O(n * n!) | Space: O(n) recursion + output
function permutations(str) {
  const chars = [...str].sort(); // sorted so duplicates sit together and can be skipped
  const used = new Array(chars.length).fill(false);
  const result = [];
  const path = [];
  const backtrack = () => {
    if (path.length === chars.length) {
      result.push(path.join(''));
      return;
    }
    for (let i = 0; i < chars.length; i++) {
      if (used[i]) continue;
      // Skip a duplicate char unless its identical twin before it is already in the path.
      if (i > 0 && chars[i] === chars[i - 1] && !used[i - 1]) continue;
      used[i] = true;
      path.push(chars[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  };
  backtrack();
  return result;
}

console.log(JSON.stringify(permutations('abc'))); // ["abc","acb","bac","bca","cab","cba"]
console.log(JSON.stringify(permutations('aab'))); // ["aab","aba","baa"]
