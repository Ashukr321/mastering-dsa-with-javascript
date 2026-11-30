// 6. Jump Game (Reachability)

/**
 * Pattern Used: Greedy - Track Farthest Reachable Index
 * Why this pattern: Scanning left to right while keeping the farthest index
 * reachable so far greedily determines whether the last index can ever be
 * reached, without needing to explore every possible jump combination.
 *
 * Interview Scenario:
 * "You're given an array where each element represents the maximum jump
 * length from that position. Determine if you can reach the last index
 * starting from the first."
 *
 * Example:
 *   Input:  nums = [2, 3, 1, 1, 4]
 *   Output: true (jump 1 step from index 0 to 1, then 3 steps to the last index)
 */

// Approach 1: DP Reachability
// Time: O(n^2) | Space: O(n)

function canJumpDP(nums) {
  if (!nums.length) return false;
  const reachable = new Array(nums.length).fill(false);
  reachable[0] = true;
  for (let i = 0; i < nums.length; i++) {
    if (!reachable[i]) continue;
    for (let j = i + 1; j <= Math.min(i + nums[i], nums.length - 1); j++) reachable[j] = true;
  }
  return reachable[nums.length - 1];
}

console.log(canJumpDP([2, 3, 1, 1, 4])); // true

// Approach 2: Greedy Farthest Reach
// Time: O(n) | Space: O(1)

function canJump(nums) {
  if (!nums.length) return false;
  let farthest = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > farthest) return false; // stuck before reaching i
    farthest = Math.max(farthest, i + nums[i]);
    if (farthest >= nums.length - 1) return true;
  }
  return true;
}

console.log(canJump([2, 3, 1, 1, 4])); // true
console.log(canJump([3, 2, 1, 0, 4])); // false
console.log(canJump([0])); // true
