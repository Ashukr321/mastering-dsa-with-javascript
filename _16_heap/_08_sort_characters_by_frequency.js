// 8. Sort characters in a string by frequency using a heap
// LeetCode: https://leetcode.com/problems/sort-characters-by-frequency/

/**
 * Pattern Used: Top-K Elements via Heap
 * Why this pattern: Counting each character's frequency with a hash map and
 * then draining a max-heap ordered by frequency produces characters from most
 * to least frequent, letting the output string be rebuilt in
 * O(n + k log k) where k is the number of distinct characters.
 *
 * Interview Scenario:
 * "String-processing question that reuses the top-k heap idea: given a
 * string, rearrange its characters so they appear in decreasing order of
 * frequency, and be ready to discuss the tie-breaking behavior when
 * frequencies are equal."
 *
 * Example:
 *   Input:  s = "tree"
 *   Output: "eert" (or "eetr" - both e's must be adjacent-first since frequency 2 > 1)
 */

// Approach 1: Sort by Frequency
// Time: O(n + k log k) | Space: O(n)

function frequencySortSort(s) {
  const freq = new Map();
  for (const ch of s) freq.set(ch, (freq.get(ch) || 0) + 1);
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([ch, count]) => ch.repeat(count))
    .join('');
}

console.log(frequencySortSort('tree')); // "eetr"

// Approach 2: Max-Heap
// Time: O(n + k log k), k = distinct characters | Space: O(n)

class Heap {
  constructor(compare) {
    this.compare = compare;
    this.items = [];
  }

  size() {
    return this.items.length;
  }

  push(item) {
    const h = this.items;
    h.push(item);
    let i = h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.compare(h[i], h[p]) >= 0) break;
      [h[p], h[i]] = [h[i], h[p]];
      i = p;
    }
  }

  pop() {
    const h = this.items;
    const top = h[0];
    const last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        let s = i;
        if (l < h.length && this.compare(h[l], h[s]) < 0) s = l;
        if (r < h.length && this.compare(h[r], h[s]) < 0) s = r;
        if (s === i) break;
        [h[s], h[i]] = [h[i], h[s]];
        i = s;
      }
    }
    return top;
  }
}

function frequencySortHeap(s) {
  const freq = new Map();
  for (const ch of s) freq.set(ch, (freq.get(ch) || 0) + 1);
  // Highest count first; ties broken by character so the output is deterministic.
  const heap = new Heap((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  for (const entry of freq) heap.push(entry);
  let result = '';
  while (heap.size()) {
    const [ch, count] = heap.pop();
    result += ch.repeat(count);
  }
  return result;
}

console.log(frequencySortHeap('tree')); // "eert"
console.log(frequencySortHeap('')); // ""
