// 10. Find majority element in array
// LeetCode: https://leetcode.com/problems/majority-element/
/**
 * Pattern Used: Boyer-Moore Voting Algorithm
 * Why this pattern: Finding the element that appears more than n/2 times can be solved in O(n) time and O(1) space by maintaining a candidate and a vote counter that cancels out non-matching elements.
 *
 * Interview Scenario:
 * "Asked at Amazon/Uber onsite rounds: 'Given election ballots as an array of candidate IDs, determine which candidate has a strict majority.' Tests knowledge of the voting algorithm over hashing-based O(n) space solutions."
 *
 * Example:
 *   Input:  [2, 2, 1, 1, 1, 2, 2]
 *   Output: 2
 */

// Approach 1: Hash Map
// Time: O(n) | Space: O(n)
function majorityHashMap(nums) {
  const counts = new Map();
  for (const num of nums) {
    const c = (counts.get(num) || 0) + 1;
    if (c > nums.length / 2) return num;
    counts.set(num, c);
  }
  return -1;
}

console.log(majorityHashMap([2, 2, 1, 1, 1, 2, 2])); // 2

// Approach 2: Boyer-Moore Voting
// Time: O(n) | Space: O(1)
function majorityBoyerMoore(nums) {
  // the majority survives because it outnumbers all other votes combined
  let candidate = null;
  let count = 0;
  for (const num of nums) {
    if (count === 0) candidate = num;
    count += num === candidate ? 1 : -1;
  }
  return candidate;
}

console.log(majorityBoyerMoore([2, 2, 1, 1, 1, 2, 2])); // 2
