// 8. Non-overlapping Intervals Removal

/**
 * Pattern Used: Greedy - Sort by End Time, Keep Earliest Finishing Interval
 * Why this pattern: Sorting intervals by end time and always keeping the
 * interval that finishes earliest whenever an overlap occurs greedily
 * maximizes the number of intervals kept, which minimizes the number removed.
 *
 * Interview Scenario:
 * "You're given a collection of intervals. Find the minimum number of
 * intervals you must remove so that the rest of the intervals are
 * non-overlapping."
 *
 * Example:
 *   Input:  intervals = [[1, 2], [2, 3], [3, 4], [1, 3]]
 *   Output: 1 (remove [1, 3] to leave the rest non-overlapping)
 */

// Approach 1: Sort by End Time
// Time: O(n log n) | Space: O(n)

function eraseOverlapIntervals(intervals) {
  const sorted = [...intervals].sort((a, b) => a[1] - b[1]);
  let removed = 0;
  let lastEnd = -Infinity;
  for (const [start, end] of sorted) {
    if (start >= lastEnd) {
      lastEnd = end; // keep it: touching endpoints don't overlap
    } else {
      removed++; // overlaps the kept interval, which ends earlier, so drop this one
    }
  }
  return removed;
}

console.log(eraseOverlapIntervals([[1, 2], [2, 3], [3, 4], [1, 3]])); // 1
console.log(eraseOverlapIntervals([[1, 2], [1, 2], [1, 2]])); // 2
console.log(eraseOverlapIntervals([])); // 0
