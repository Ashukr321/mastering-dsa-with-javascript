// 9. Find The Length Of The Longest Substring Without Repeating Characters

/**
 * Pattern Used: Hashing / Sliding Window With Last-Seen Index Map
 * Why this pattern: A hash map storing the last index each character was
 * seen at lets a sliding window jump the left boundary directly past a
 * repeated character instead of shrinking one step at a time, giving O(n)
 * time instead of O(n^2).
 *
 * Interview Scenario:
 * "Given a stream of typed characters, find the longest run of text typed
 * without repeating a character, useful for a typing-analytics or
 * autocomplete feature."
 *
 * Example:
 *   Input:  s = "abcabcbb"
 *   Output: 3 ("abc" is the longest substring without repeats)
 */

// Approach 1: Brute Force
// Time: O(n^2) | Space: O(k)
function lengthOfLongestSubstringBrute(s) {
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    const seen = new Set();
    for (let j = i; j < s.length && !seen.has(s[j]); j++) {
      seen.add(s[j]);
    }
    best = Math.max(best, seen.size);
  }
  return best;
}

console.log(lengthOfLongestSubstringBrute('abcabcbb')); // 3

// Approach 2: Sliding Window
// Time: O(n) | Space: O(k)
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map(); // char -> last index
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    // Jump left past the previous copy, but never move it backwards.
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) left = lastSeen.get(ch) + 1;
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

console.log(lengthOfLongestSubstring('abcabcbb')); // 3
console.log(lengthOfLongestSubstring('abba')); // 2
console.log(lengthOfLongestSubstring('')); // 0
