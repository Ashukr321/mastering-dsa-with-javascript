// 7. Candy Distribution Problem

/**
 * Pattern Used: Greedy - Two-Pass Local Comparison (Left-to-Right, Right-to-Left)
 * Why this pattern: A single greedy pass can't satisfy both neighbor
 * constraints at once, so scanning left-to-right to satisfy the "higher
 * rating than left neighbor" rule and then right-to-left to satisfy the
 * "higher rating than right neighbor" rule (taking the max at each index)
 * greedily minimizes total candies.
 *
 * Interview Scenario:
 * "Each child gets a rating, and children with a higher rating than an
 * adjacent neighbor must receive more candies than that neighbor; every child
 * gets at least one candy. Find the minimum total candies needed."
 *
 * Example:
 *   Input:  ratings = [1, 0, 2]
 *   Output: 5 (distribute candies as [2, 1, 2])
 */

// Approach 1: Two-Pass Greedy
// Time: O(n) | Space: O(n)

function candy(ratings) {
  const n = ratings.length;
  const candies = new Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    if (ratings[i] > ratings[i - 1]) candies[i] = candies[i - 1] + 1;
  }
  for (let i = n - 2; i >= 0; i--) {
    // max keeps the left-neighbor rule from the first pass intact.
    if (ratings[i] > ratings[i + 1]) candies[i] = Math.max(candies[i], candies[i + 1] + 1);
  }
  return { total: candies.reduce((a, b) => a + b, 0), candies };
}

console.log(candy([1, 0, 2])); // { total: 5, candies: [2, 1, 2] }
console.log(candy([1, 2, 2])); // { total: 4, candies: [1, 2, 1] }
console.log(candy([])); // { total: 0, candies: [] }
