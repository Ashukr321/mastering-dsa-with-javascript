// 11. Find The Largest Rectangular Area In A Histogram

/**
 * Pattern Used: Monotonic Stack (Increasing, With Index Tracking)
 * Why this pattern: Keeping a stack of bar indices with increasing heights
 * lets you detect, the moment a shorter bar appears, exactly how far the
 * taller bars behind it can extend as a rectangle's width, resolving every
 * bar's maximal rectangle in a single O(n) pass instead of checking every
 * pair of bars.
 *
 * Interview Scenario:
 * "Hard but frequently asked FAANG question: given an array of bar heights
 * representing a histogram, find the area of the largest rectangle that
 * fits entirely under the histogram outline, using a monotonic stack to
 * avoid the O(n^2) brute-force approach."
 *
 * Example:
 *   Input:  heights = [2, 1, 5, 6, 2, 3]
 *   Output: 10  (rectangle formed by bars of height 5 and 6, width 2)
 */

// Approach 1: Brute Force
// Time: O(n^2) | Space: O(1)
function largestRectangleBrute(heights) {
  let best = 0;
  for (let i = 0; i < heights.length; i++) {
    let minHeight = Infinity;
    for (let j = i; j < heights.length; j++) {
      minHeight = Math.min(minHeight, heights[j]);
      best = Math.max(best, minHeight * (j - i + 1));
    }
  }
  return best;
}

console.log(largestRectangleBrute([2, 1, 5, 6, 2, 3])); // 10

// Approach 2: Monotonic Stack
// Time: O(n) | Space: O(n)
function largestRectangleStack(heights) {
  const stack = []; // indices with increasing heights
  let best = 0;
  // i === heights.length acts as a height-0 sentinel that flushes the stack
  for (let i = 0; i <= heights.length; i++) {
    const h = i === heights.length ? 0 : heights[i];
    while (stack.length && heights[stack[stack.length - 1]] >= h) {
      const height = heights[stack.pop()];
      const left = stack.length ? stack[stack.length - 1] : -1;
      best = Math.max(best, height * (i - left - 1));
    }
    stack.push(i);
  }
  return best;
}

console.log(largestRectangleStack([2, 1, 5, 6, 2, 3])); // 10
