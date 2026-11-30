// 5. Find All Unique Combinations Of Candidate Numbers That Sum Up To A Given Target (Numbers Can Be Reused)

/**
 * Pattern Used: Backtracking - Choose/Explore/Unchoose With Reuse
 * Why this pattern: Explores candidates in order, allowing the same index to
 * be reused in the next recursive call to permit repeated numbers, while
 * backtracking whenever the running sum meets or exceeds the target.
 *
 * Interview Scenario:
 * "Common variant of subset-sum asked in interviews to test pruning with
 * reusable elements: given an array of candidate numbers and a target, return
 * all unique combinations where the chosen numbers sum to the target."
 *
 * Example:
 *   Input:  candidates = [2, 3, 6, 7], target = 7
 *   Output: [[2,2,3], [7]]
 */

// Approach 1: Backtracking With Pruning
// Time: O(n^(target/min)) | Space: O(target/min)
function combinationSum(candidates, target) {
  const sorted = [...candidates].sort((a, b) => a - b);
  const result = [];
  const path = [];

  // `start` keeps each combination non-decreasing, so no duplicates
  function explore(start, remaining) {
    if (remaining === 0) {
      result.push([...path]);
      return;
    }
    for (let i = start; i < sorted.length; i++) {
      if (sorted[i] > remaining) break; // sorted, so the rest are too big
      path.push(sorted[i]);
      explore(i, remaining - sorted[i]); // i, not i + 1: reuse allowed
      path.pop();
    }
  }

  explore(0, target);
  return result;
}

console.log(JSON.stringify(combinationSum([2, 3, 6, 7], 7))); // [[2,2,3],[7]]
