// 4. Check If Two Strings Are Anagrams Using A HashMap

/**
 * Pattern Used: Hashing / Character Frequency Comparison
 * Why this pattern: Building a frequency map of characters for one string and
 * decrementing it while scanning the other confirms both strings use exactly
 * the same characters the same number of times, in O(n) time.
 *
 * Interview Scenario:
 * "Given two words, determine if one is an anagram of the other (e.g. for a
 * word-game validator), and explain why counting characters beats sorting
 * both strings first."
 *
 * Example:
 *   Input:  s1 = "listen", s2 = "silent"
 *   Output: true
 */

// Approach 1: Sort and Compare
// Time: O(n log n) | Space: O(n)
function isAnagramSort(s1, s2) {
  if (s1.length !== s2.length) return false;
  return [...s1].sort().join('') === [...s2].sort().join('');
}

console.log(isAnagramSort('listen', 'silent')); // true

// Approach 2: Hash Map
// Time: O(n) | Space: O(k) distinct characters
function isAnagramHashMap(s1, s2) {
  if (s1.length !== s2.length) return false;
  const count = new Map();
  for (const ch of s1) count.set(ch, (count.get(ch) || 0) + 1);
  for (const ch of s2) {
    const c = count.get(ch);
    if (!c) return false; // missing or already used up
    count.set(ch, c - 1);
  }
  return true;
}

console.log(isAnagramHashMap('listen', 'silent')); // true
console.log(isAnagramHashMap('rat', 'car')); // false
