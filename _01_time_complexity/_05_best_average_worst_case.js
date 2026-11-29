// 5. Best Case, Average Case, And Worst Case Analysis

/**
 * Pattern Used: Case-Based Asymptotic Analysis
 * Why this pattern: The same algorithm can behave differently depending on
 * the input arrangement, so complexity is analyzed across the luckiest input
 * (best case), a typical/random input (average case), and the unluckiest
 * input (worst case) - interviewers usually care most about worst case since
 * it guarantees an upper bound regardless of input.
 *
 * Interview Scenario:
 * "Classic follow-up on Quicksort: explain why its average case is O(n log n)
 * but its worst case is O(n^2) when the pivot is always the smallest or
 * largest element, and how pivot selection strategy affects which case
 * dominates in practice."
 *
 * Example:
 *   Input:  Linear search for target in arr = [5, 3, 8, 1, 9]
 *   Output: Best case O(1) (target is first), Worst case O(n) (target is last or missing)
 */

// Approach 1: Linear Search
// Time: O(1) best, O(n) average/worst | Space: O(1)
function linearSearchWithSteps(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return { index: i, steps: i + 1 };
  }
  return { index: -1, steps: arr.length };
}

const searchArr = [5, 3, 8, 1, 9];
console.log(linearSearchWithSteps(searchArr, 5)); // { index: 0, steps: 1 } -> best case O(1)
console.log(linearSearchWithSteps(searchArr, 9)); // { index: 4, steps: 5 } -> worst case O(n)
console.log(linearSearchWithSteps(searchArr, 7)); // { index: -1, steps: 5 } -> missing, O(n)
