// 6. Amortized Time Complexity (Dynamic Array Push)

/**
 * Pattern Used: Amortized Analysis
 * Why this pattern: Some individual operations are occasionally expensive but
 * rare enough that, averaged over a long sequence of operations, the cost per
 * operation is small - a dynamic array (like JavaScript's Array.push) doubles
 * its backing storage and copies existing elements only occasionally, so push
 * is O(n) in the rare resize case but O(1) amortized across many pushes.
 *
 * Interview Scenario:
 * "Interviewers ask why 'push is O(1)' is only true on average: explain how
 * doubling the capacity of a dynamic array on overflow keeps the total cost
 * of n pushes at O(n), giving O(1) amortized time per push."
 *
 * Example:
 *   Input:  arr.push(x) called n times on a dynamic array that doubles capacity on overflow
 *   Output: O(n) total cost across all n pushes -> O(1) amortized per push
 */

// Approach 1: Doubling Dynamic Array
// Time: O(1) amortized per push | Space: O(n)
// Copies happen only at sizes 1, 2, 4, 8..., so total copy work is < 2n.
class DynamicArray {
  constructor() {
    this.capacity = 1;
    this.length = 0;
    this.data = new Array(1);
    this.copies = 0;
  }

  push(x) {
    if (this.length === this.capacity) {
      this.capacity *= 2;
      const next = new Array(this.capacity);
      for (let i = 0; i < this.length; i++) {
        next[i] = this.data[i];
        this.copies++;
      }
      this.data = next;
    }
    this.data[this.length++] = x;
  }
}

const dynArr = new DynamicArray();
const pushes = 1000;
for (let i = 0; i < pushes; i++) dynArr.push(i);
const totalCost = pushes + dynArr.copies;
console.log(totalCost); // 2023 -> O(n) total
console.log((totalCost / pushes).toFixed(2)); // 2.02 -> O(1) amortized per push
