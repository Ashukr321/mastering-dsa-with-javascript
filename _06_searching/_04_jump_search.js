// 4. Jump Search

/**
 * Pattern Used: Jump Search (Fixed Block-Step Search Space Reduction)
 * Why this pattern: Jumps ahead in fixed-size blocks (typically sqrt(n)) over a
 * sorted array to find the block that could contain the target, then performs
 * a linear scan within that block, giving O(sqrt n) time - a middle ground
 * between linear and binary search when backward jumps are expensive.
 *
 * Interview Scenario:
 * "Useful when discussing search on sorted data stored on media where random
 * access/backtracking is costly (e.g. searching a sorted array on disk or
 * tape): find a target while minimizing the number of costly jumps."
 *
 * Example:
 *   Input:  arr = [1, 3, 5, 7, 9, 11, 13, 15], target = 11, blockSize = sqrt(8) ~ 3
 *   Output: 5 (index of 11, found by jumping in blocks of 3 then scanning linearly)
 */

// Approach 1: Jump Search
// Time: O(sqrt n) | Space: O(1)
// Jump block by block until the block's last value >= target, then scan that block.
function jumpSearch(arr, target) {
  const n = arr.length;
  if (n === 0) return -1;
  const step = Math.floor(Math.sqrt(n)) || 1;
  let prev = 0;
  let curr = step;
  while (curr < n && arr[curr - 1] < target) {
    prev = curr;
    curr += step;
  }
  for (let i = prev; i < Math.min(curr, n); i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

console.log(jumpSearch([1, 3, 5, 7, 9, 11, 13, 15], 11)); // 5
console.log(jumpSearch([1, 3, 5, 7, 9, 11, 13, 15], 15)); // 7
console.log(jumpSearch([1, 3, 5, 7, 9, 11, 13, 15], 4)); // -1
