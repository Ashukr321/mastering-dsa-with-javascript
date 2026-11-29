// 43. Generate ALL Permutation of the array element
// LeetCode: https://leetcode.com/problems/permutations/
/**
 * Pattern Used: Backtracking (Permutation Generation)
 * Why this pattern: Generating all orderings of an array's elements requires exploring choices recursively and undoing (backtracking) each choice to try the next, which is the canonical backtracking pattern.
 *
 * Interview Scenario:
 * "Asked at Google/Microsoft: 'Given a small set of distinct task IDs, generate every possible execution order to test a scheduler.' Tests recursive backtracking with swap-based or visited-array based state management."
 *
 * Example:
 *   Input:  [1, 2, 3]
 *   Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
 */

// Approach 1: Backtracking (Used Array)
// Time: O(n * n!) | Space: O(n)
function permuteUsed(nums) {
  const result = [];
  const path = [];
  const used = new Array(nums.length).fill(false);
  const backtrack = () => {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  };
  backtrack();
  return result;
}

console.log(JSON.stringify(permuteUsed([1, 2, 3]))); // [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]

// Approach 2: Backtracking (Swap)
// Time: O(n * n!) | Space: O(n)
// Fix position `start` by swapping each candidate into it; no extra used[] array.
// Output order differs from Approach 1 because swaps disturb the suffix order.
function permuteSwap(nums) {
  const arr = [...nums];
  const result = [];
  const backtrack = (start) => {
    if (start === arr.length) {
      result.push([...arr]);
      return;
    }
    for (let i = start; i < arr.length; i++) {
      [arr[start], arr[i]] = [arr[i], arr[start]];
      backtrack(start + 1);
      [arr[start], arr[i]] = [arr[i], arr[start]];
    }
  };
  backtrack(0);
  return result;
}

console.log(JSON.stringify(permuteSwap([1, 2, 3]))); // [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,2,1],[3,1,2]]
