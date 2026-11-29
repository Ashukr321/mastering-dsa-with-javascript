// 9. Task Scheduler (arrange CPU tasks with a cooldown using a heap)
// LeetCode: https://leetcode.com/problems/task-scheduler/

/**
 * Pattern Used: Max-Heap / Greedy Scheduling via Heap
 * Why this pattern: Always picking the most frequent remaining task off a
 * max-heap first (and holding recently-used tasks in a cooldown queue) is the
 * greedy strategy that minimizes total idle CPU cycles while respecting the
 * required cooldown between repeats of the same task.
 *
 * Interview Scenario:
 * "CPU-scheduling question popular at Facebook/Meta: given a list of tasks
 * and a cooldown period n between two same tasks, find the minimum number of
 * intervals (including idle slots) needed to complete all tasks, using a
 * max-heap to always schedule the most frequent task next."
 *
 * Example:
 *   Input:  tasks = ["A","A","A","B","B","B"], n = 2
 *   Output: 8 (e.g. A -> B -> idle -> A -> B -> idle -> A -> B)
 */

// Approach 1: Max-Heap Simulation
// Time: O(T log 26), T = total intervals | Space: O(26)

class MaxHeap {
  constructor() {
    this.h = [];
  }

  size() {
    return this.h.length;
  }

  push(v) {
    const h = this.h;
    h.push(v);
    let i = h.length - 1;
    while (i > 0 && h[(i - 1) >> 1] < h[i]) {
      const p = (i - 1) >> 1;
      [h[p], h[i]] = [h[i], h[p]];
      i = p;
    }
  }

  pop() {
    const h = this.h;
    const top = h[0];
    const last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        let s = i;
        if (l < h.length && h[l] > h[s]) s = l;
        if (r < h.length && h[r] > h[s]) s = r;
        if (s === i) break;
        [h[s], h[i]] = [h[i], h[s]];
        i = s;
      }
    }
    return top;
  }
}

// Each tick run the most frequent ready task; used tasks wait in a cooldown queue until time + n.
function leastIntervalHeap(tasks, n) {
  const freq = new Map();
  for (const t of tasks) freq.set(t, (freq.get(t) || 0) + 1);
  const heap = new MaxHeap();
  for (const count of freq.values()) heap.push(count);
  const cooldown = []; // [remainingCount, readyTime]
  let time = 0;
  while (heap.size() || cooldown.length) {
    time++;
    if (heap.size()) {
      const remaining = heap.pop() - 1;
      if (remaining > 0) cooldown.push([remaining, time + n]);
    }
    if (cooldown.length && cooldown[0][1] === time) heap.push(cooldown.shift()[0]);
  }
  return time;
}

console.log(leastIntervalHeap(['A', 'A', 'A', 'B', 'B', 'B'], 2)); // 8
console.log(leastIntervalHeap(['A', 'A', 'A', 'B', 'B', 'B'], 0)); // 6

// Approach 2: Counting Formula
// Time: O(T) | Space: O(26)

// The most frequent task forms (maxFreq - 1) frames of size n + 1, plus one slot per task tied at maxFreq.
function leastIntervalMath(tasks, n) {
  const freq = new Map();
  for (const t of tasks) freq.set(t, (freq.get(t) || 0) + 1);
  const counts = [...freq.values()];
  if (!counts.length) return 0;
  const maxFreq = Math.max(...counts);
  const maxCount = counts.filter((c) => c === maxFreq).length;
  return Math.max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount);
}

console.log(leastIntervalMath(['A', 'A', 'A', 'B', 'B', 'B'], 2)); // 8
console.log(leastIntervalMath([], 2)); // 0
