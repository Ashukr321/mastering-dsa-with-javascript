// 9. Assign Cookies Problem

/**
 * Pattern Used: Greedy - Sort Both Arrays, Two Pointer Matching
 * Why this pattern: Sorting children's greed factors and cookie sizes lets
 * you greedily match the smallest cookie that can still satisfy the least
 * greedy remaining child, maximizing the number of content children.
 *
 * Interview Scenario:
 * "Each child has a greed factor and each cookie has a size; a child is
 * content only if given a cookie of size at least equal to their greed
 * factor. Maximize the number of content children given limited cookies."
 *
 * Example:
 *   Input:  greed = [1, 2, 3], cookies = [1, 1]
 *   Output: 1 (only one child can be satisfied with the available cookies)
 */

// Approach 1: Sort and Two Pointers
// Time: O(n log n + m log m) | Space: O(n + m)

function findContentChildren(greed, cookies) {
  const g = [...greed].sort((a, b) => a - b);
  const s = [...cookies].sort((a, b) => a - b);
  let child = 0;
  for (let c = 0; c < s.length && child < g.length; c++) {
    // Smallest cookie that satisfies the least greedy child; too-small cookies are skipped.
    if (s[c] >= g[child]) child++;
  }
  return child;
}

console.log(findContentChildren([1, 2, 3], [1, 1])); // 1
console.log(findContentChildren([1, 2], [1, 2, 3])); // 2
console.log(findContentChildren([], [1])); // 0
