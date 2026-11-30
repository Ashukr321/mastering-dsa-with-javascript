// 12. Find The Length Of The Longest Consecutive Sequence In An Unsorted Array

/**
 * Pattern Used: Hashing / Set-based Sequence Detection
 * Why this pattern: Putting every number in a hash set lets you check in
 * O(1) whether a number is the start of a sequence (its predecessor isn't in
 * the set), then walk forward counting consecutive members, giving an
 * overall O(n) solution without sorting.
 *
 * Interview Scenario:
 * "Given an unsorted list of user activity timestamps (as day numbers), find
 * the longest streak of consecutive active days, without sorting the
 * timestamps first."
 *
 * Example:
 *   Input:  nums = [100, 4, 200, 1, 3, 2]
 *   Output: 4 (the sequence 1, 2, 3, 4)
 */

// Approach 1: Sorting
// Time: O(n log n) | Space: O(n)
function longestConsecutiveSort(nums) {
  if (nums.length === 0) return 0;
  const sorted = [...nums].sort((a, b) => a - b);
  let best = 1;
  let run = 1;
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) continue; // duplicates don't break a run
    run = sorted[i] === sorted[i - 1] + 1 ? run + 1 : 1;
    best = Math.max(best, run);
  }
  return best;
}

console.log(longestConsecutiveSort([100, 4, 200, 1, 3, 2])); // 4

// Approach 2: Hash Set
// Time: O(n) | Space: O(n)
function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const num of set) {
    if (set.has(num - 1)) continue; // only start counting at the beginning of a run
    let len = 1;
    while (set.has(num + len)) len++;
    best = Math.max(best, len);
  }
  return best;
}

console.log(longestConsecutive([100, 4, 200, 1, 3, 2])); // 4
console.log(longestConsecutive([])); // 0
