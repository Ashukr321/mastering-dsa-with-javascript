// 4. Generate All Possible Permutations Of A Given Array Of Distinct Numbers

/**
 * Pattern Used: Subset/Permutation Generation (Choose/Explore/Unchoose)
 * Why this pattern: Builds each permutation by picking an unused element,
 * recursing to fill the remaining positions, then marking the element unused
 * again (unchoose) so the next candidate can be tried in that same slot.
 *
 * Interview Scenario:
 * "Frequently asked to test recursive tree traversal with a 'used' tracker:
 * given an array of distinct integers, return all possible orderings
 * (permutations) of its elements."
 *
 * Example:
 *   Input:  nums = [1, 2, 3]
 *   Output: [[1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]]
 */

// Approach 1: Backtracking With Used Array
// Time: O(n * n!) | Space: O(n)
function permuteUsed(nums) {
  const result = [];
  const path = [];
  const used = new Array(nums.length).fill(false);

  function explore() {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      explore();
      path.pop();
      used[i] = false;
    }
  }

  explore();
  return result;
}

console.log(JSON.stringify(permuteUsed([1, 2, 3]))); // [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]

// Approach 2: In-place Swapping
// Time: O(n * n!) | Space: O(n) recursion
function permuteSwap(nums) {
  const arr = [...nums];
  const result = [];

  // fix position `start` by swapping each remaining element into it
  function explore(start) {
    if (start === arr.length) {
      result.push([...arr]);
      return;
    }
    for (let i = start; i < arr.length; i++) {
      [arr[start], arr[i]] = [arr[i], arr[start]];
      explore(start + 1);
      [arr[start], arr[i]] = [arr[i], arr[start]];
    }
  }

  explore(0);
  return result;
}

console.log(JSON.stringify(permuteSwap([1, 2, 3]))); // [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,2,1],[3,1,2]]
