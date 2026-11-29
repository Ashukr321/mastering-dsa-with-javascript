// 22. What are the segment tree and why we use this tree its application

/**
 * Pattern Used: Segment Tree Range Query Structure
 * Why this pattern: Precomputes aggregate values (sum/min/max) over array ranges in a binary-tree layout so both range queries and point updates run in O(log n) instead of O(n) recomputation.
 *
 * Interview Scenario:
 * "Common in 'range sum query - mutable' style interview/competitive-programming problems where a prefix-sum array falls apart because updates would be too slow."
 *
 * Example:
 *   Input:  arr = [1,3,5,7,9,11]; rangeSum(1,3) then update(1,10)
 *   Output: rangeSum(1,3) = 15; after update(1,10), rangeSum(1,3) = 22 - both computed in O(log n)
 */

// Approach 1: Plain Array
// Time: O(n) query, O(1) update | Space: O(1) extra
function rangeSumNaive(arr, left, right) {
  let sum = 0;
  for (let i = left; i <= right; i++) sum += arr[i];
  return sum;
}

const naiveArr = [1, 3, 5, 7, 9, 11];
console.log(rangeSumNaive(naiveArr, 1, 3)); // 15
naiveArr[1] = 10;
console.log(rangeSumNaive(naiveArr, 1, 3)); // 22

// Approach 2: Segment Tree
// Time: O(n) build, O(log n) query/update | Space: O(n)
// Iterative bottom-up layout: leaves at tree[n..2n-1], node i = tree[2i] + tree[2i+1].
class SegmentTree {
  constructor(arr) {
    this.n = arr.length;
    this.tree = new Array(2 * this.n).fill(0);
    for (let i = 0; i < this.n; i++) this.tree[this.n + i] = arr[i];
    for (let i = this.n - 1; i > 0; i--) this.tree[i] = this.tree[2 * i] + this.tree[2 * i + 1];
  }

  update(index, value) {
    let i = index + this.n;
    this.tree[i] = value;
    for (i >>= 1; i >= 1; i >>= 1) this.tree[i] = this.tree[2 * i] + this.tree[2 * i + 1];
  }

  // inclusive [left, right]
  rangeSum(left, right) {
    let sum = 0;
    let l = left + this.n;
    let r = right + this.n + 1;
    while (l < r) {
      if (l & 1) sum += this.tree[l++];
      if (r & 1) sum += this.tree[--r];
      l >>= 1;
      r >>= 1;
    }
    return sum;
  }
}

const seg = new SegmentTree([1, 3, 5, 7, 9, 11]);
console.log(seg.rangeSum(1, 3)); // 15
seg.update(1, 10);
console.log(seg.rangeSum(1, 3)); // 22
console.log(seg.rangeSum(0, 5)); // 43
