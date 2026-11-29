// 10. First Non-Repeating Character in a Stream Using a Queue

/**
 * Pattern Used: Queue + Frequency Map (Streaming State)
 * Why this pattern: A queue holds candidate characters in arrival order while
 * a frequency map tracks counts, so stale (now-repeated) characters at the
 * front can be dropped lazily, answering "first non-repeating so far" after
 * every new character in O(1) amortized.
 *
 * Interview Scenario:
 * "Characters arrive one at a time from a stream; after each one, report the
 * first character seen so far that hasn't repeated yet - implement this
 * online (no re-scanning the whole stream each time)."
 *
 * Example:
 *   Input:  stream = "aabc"
 *   Output: ["a", "-", "b", "b"] (first non-repeating char after each insertion)
 */

// Approach 1: Rescan Each Step
// Time: O(n^2) | Space: O(n)
function firstNonRepeatingRescan(stream) {
  const freq = new Map();
  const seen = [];
  const result = [];
  for (const ch of stream) {
    freq.set(ch, (freq.get(ch) || 0) + 1);
    seen.push(ch);
    result.push(seen.find((c) => freq.get(c) === 1) ?? "-");
  }
  return result;
}

console.log(firstNonRepeatingRescan("aabc")); // ["a", "-", "b", "b"]

// Approach 2: Queue + Frequency Map
// Time: O(n) amortized | Space: O(n)
function firstNonRepeatingQueue(stream) {
  const freq = new Map();
  const queue = [];
  let head = 0;
  const result = [];
  for (const ch of stream) {
    freq.set(ch, (freq.get(ch) || 0) + 1);
    queue.push(ch);
    // lazily drop characters that have since repeated
    while (head < queue.length && freq.get(queue[head]) > 1) head++;
    result.push(head < queue.length ? queue[head] : "-");
  }
  return result;
}

console.log(firstNonRepeatingQueue("aabc")); // ["a", "-", "b", "b"]
