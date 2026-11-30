// 6. Generate Binary Numbers From 1 to N Using a Queue

/**
 * Pattern Used: BFS-Style Level Generation via Queue
 * Why this pattern: Seeding a queue with "1" and repeatedly appending "0" and
 * "1" to the dequeued front builds each next binary number from a shorter
 * valid one, guaranteeing correctness without arithmetic-to-binary conversion.
 *
 * Interview Scenario:
 * "Generate binary representations of the numbers 1 through n, in order,
 * using a queue instead of converting each number with toString(2) - shows
 * you understand queue-driven generation, not just a built-in shortcut."
 *
 * Example:
 *   Input:  n = 5
 *   Output: ["1", "10", "11", "100", "101"]
 */

// Approach 1: Built-in Conversion
// Time: O(n log n) | Space: O(n log n)
function generateBinaryToString(n) {
  return Array.from({ length: Math.max(0, n) }, (_, i) => (i + 1).toString(2));
}

console.log(generateBinaryToString(5)); // ["1", "10", "11", "100", "101"]

// Approach 2: Queue Generation
// Time: O(n log n) | Space: O(n log n)
// Each dequeued number x spawns x+"0" and x+"1", which are the next binary numbers in order.
function generateBinaryQueue(n) {
  const result = [];
  const queue = ["1"];
  let head = 0; // index pointer avoids O(n) shift()
  while (result.length < n) {
    const current = queue[head++];
    result.push(current);
    queue.push(current + "0", current + "1");
  }
  return result;
}

console.log(generateBinaryQueue(5)); // ["1", "10", "11", "100", "101"]
console.log(generateBinaryQueue(0)); // []
