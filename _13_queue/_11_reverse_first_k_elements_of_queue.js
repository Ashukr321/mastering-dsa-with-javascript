// 11. Reverse the First K Elements of a Queue

/**
 * Pattern Used: Queue + Auxiliary Stack (Partial Reversal)
 * Why this pattern: Popping the first k elements into a stack reverses their
 * order via LIFO, then re-enqueuing them followed by rotating the remaining
 * n-k elements to the back restores a valid queue with only the front k
 * elements reversed.
 *
 * Interview Scenario:
 * "Given a queue and an integer k, reverse only the first k elements while
 * keeping the rest of the queue in its original relative order - using only
 * standard queue and stack operations."
 *
 * Example:
 *   Input:  queue = [1, 2, 3, 4, 5], k = 3
 *   Output: [3, 2, 1, 4, 5]
 */

// Approach 1: Queue + Stack
// Time: O(n) | Space: O(k)
// The array is used strictly as a queue: push() = enqueue, shift() = dequeue.
function reverseFirstKQueue(queue, k) {
  if (k < 0 || k > queue.length) throw new Error("k out of range");
  const stack = [];
  for (let i = 0; i < k; i++) stack.push(queue.shift());
  while (stack.length) queue.push(stack.pop());
  // rotate the untouched n-k elements back behind the reversed block
  for (let i = 0; i < queue.length - k; i++) queue.push(queue.shift());
  return queue;
}

console.log(reverseFirstKQueue([1, 2, 3, 4, 5], 3)); // [3, 2, 1, 4, 5]
console.log(reverseFirstKQueue([1, 2, 3], 0)); // [1, 2, 3]
