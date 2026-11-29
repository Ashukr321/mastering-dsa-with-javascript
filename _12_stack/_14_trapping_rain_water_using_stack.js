// 14. Compute Trapped Rain Water Using A Stack

/**
 * Pattern Used: Monotonic Stack (Decreasing, Bounded-Container Technique)
 * Why this pattern: Keeping a stack of decreasing bar heights lets you
 * detect, the moment a taller bar appears, a bounded "container" between it
 * and the previous taller bar behind the popped valley, so the trapped
 * water above that valley can be computed directly in a single O(n) pass.
 *
 * Interview Scenario:
 * "Well-known hard FAANG question: given an array of non-negative integers
 * representing an elevation map, compute how much rain water it can trap
 * after raining, using a monotonic stack instead of the two-pointer or
 * precomputed max-height-arrays approach."
 *
 * Example:
 *   Input:  height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
 *   Output: 6
 */

// Approach 1: Brute Force
// Time: O(n^2) | Space: O(1)
function trapBrute(height) {
  let water = 0;
  for (let i = 0; i < height.length; i++) {
    let leftMax = 0;
    let rightMax = 0;
    for (let j = 0; j <= i; j++) leftMax = Math.max(leftMax, height[j]);
    for (let j = i; j < height.length; j++) rightMax = Math.max(rightMax, height[j]);
    water += Math.min(leftMax, rightMax) - height[i];
  }
  return water;
}

console.log(trapBrute([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])); // 6

// Approach 2: Monotonic Stack
// Time: O(n) | Space: O(n)
function trapStack(height) {
  const stack = []; // indices with decreasing heights
  let water = 0;
  for (let i = 0; i < height.length; i++) {
    while (stack.length && height[i] > height[stack[stack.length - 1]]) {
      const valley = stack.pop();
      if (!stack.length) break; // no left wall
      const left = stack[stack.length - 1];
      const width = i - left - 1;
      const boundedHeight = Math.min(height[left], height[i]) - height[valley];
      water += width * boundedHeight;
    }
    stack.push(i);
  }
  return water;
}

console.log(trapStack([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])); // 6
