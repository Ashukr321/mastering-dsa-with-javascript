// 8. Group Anagrams Together

/**
 * Pattern Used: Hashing / Canonical Key Grouping
 * Why this pattern: Sorting (or frequency-encoding) each string produces a
 * canonical key shared by all its anagrams, so a hash map from that key to a
 * list of original strings groups every anagram together in roughly
 * O(n * k log k) time.
 *
 * Interview Scenario:
 * "Given a large list of words, group all words that are anagrams of each
 * other, as a preprocessing step for a word-game or dictionary feature."
 *
 * Example:
 *   Input:  strs = ["eat", "tea", "tan", "ate", "nat", "bat"]
 *   Output: [["eat","tea","ate"], ["tan","nat"], ["bat"]]
 */

// Approach 1: Sorted Key
// Time: O(n * k log k) | Space: O(n * k)
function groupAnagramsSorted(strs) {
  const groups = new Map();
  for (const word of strs) {
    const key = [...word].sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}

console.log(JSON.stringify(groupAnagramsSorted(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']))); // [["eat","tea","ate"],["tan","nat"],["bat"]]

// Approach 2: Count Key
// Time: O(n * k) | Space: O(n * k)
// Assumes lowercase a-z; the 26 letter counts form the key, avoiding a sort per word.
function groupAnagramsCount(strs) {
  const groups = new Map();
  for (const word of strs) {
    const count = new Array(26).fill(0);
    for (const ch of word) count[ch.charCodeAt(0) - 97]++;
    const key = count.join('#');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}

console.log(JSON.stringify(groupAnagramsCount(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']))); // [["eat","tea","ate"],["tan","nat"],["bat"]]
