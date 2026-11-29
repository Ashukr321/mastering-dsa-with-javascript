// 3. Generate All Possible Subsets (The Power Set) Of A Given Set Of Distinct Numbers

/**
 * Pattern Used: Subset/Permutation Generation (Include/Exclude Backtracking)
 * Why this pattern: At each index it branches into two choices - include the
 * current element or skip it - recording the subset at every step and
 * backtracking to explore the other branch after each recursive call returns.
 *
 * Interview Scenario:
 * "Foundational backtracking question used to test whether you can generate
 * 2^n combinations cleanly: given an array of distinct integers, return all
 * possible subsets (the power set), with no duplicate subsets."
 *
 * Example:
 *   Input:  nums = [1, 2, 3]
 *   Output: [[], [1], [2], [1,2], [3], [1,3], [2,3], [1,2,3]]
 */

// Approach 1: Iterative Cascading
// Time: O(n * 2^n) | Space: O(n * 2^n)
function subsetsIterative(nums) {
  // every existing subset spawns a copy that also contains num
  let result = [[]];
  for (const num of nums) {
    result = result.concat(result.map((s) => [...s, num]));
  }
  return result;
}

console.log(JSON.stringify(subsetsIterative([1, 2, 3]))); // [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]

// Approach 2: Include/Exclude Backtracking
// Time: O(n * 2^n) | Space: O(n) recursion
function subsetsBacktrack(nums) {
  const result = [];
  const path = [];

  function explore(i) {
    if (i === nums.length) {
      result.push([...path]);
      return;
    }
    explore(i + 1); // exclude nums[i]
    path.push(nums[i]); // include nums[i]
    explore(i + 1);
    path.pop();
  }

  explore(0);
  return result;
}

console.log(JSON.stringify(subsetsBacktrack([1, 2, 3]))); // [[],[3],[2],[2,3],[1],[1,3],[1,2],[1,2,3]]
