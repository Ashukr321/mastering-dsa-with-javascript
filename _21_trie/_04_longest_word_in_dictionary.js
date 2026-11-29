// 4. Find the longest word that can be built one character at a time by other words in the list
// LeetCode: https://leetcode.com/problems/longest-word-in-dictionary/

/**
 * Pattern Used: Trie + DFS (Valid-Prefix-Chain Traversal)
 * Why this pattern: Inserting every word into a trie and marking end-of-word nodes lets a DFS descend only into children whose node is itself a complete word, efficiently finding the longest buildable chain instead of checking every prefix of every word against the set.
 *
 * Interview Scenario:
 * "Asked to see if a candidate can extend a basic trie beyond insert/search: given a list of words, find the longest word such that every prefix of it (built one letter at a time) is also present, breaking ties by lexicographic order."
 *
 * Example:
 *   Input:  words = ["w","wo","wor","worl","world"]
 *   Output: "world"
 */

// Approach 1: Sort + Hash Set
// Time: O(sum of L * log n) | Space: O(sum of L)
function longestWordSet(words) {
  const sorted = [...words].sort();
  const built = new Set(['']);
  let best = '';
  // sorted order guarantees each prefix is seen before the longer word
  for (const word of sorted) {
    if (built.has(word.slice(0, -1))) {
      built.add(word);
      if (word.length > best.length) best = word;
    }
  }
  return best;
}

console.log(longestWordSet(['w', 'wo', 'wor', 'worl', 'world'])); // "world"

// Approach 2: Trie + DFS
// Time: O(sum of L) | Space: O(sum of L)
function longestWord(words) {
  const root = { children: new Map(), word: '' };
  for (const word of words) {
    let node = root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), word: null });
      node = node.children.get(ch);
    }
    node.word = word;
  }

  let best = '';
  function dfs(node) {
    const w = node.word;
    if (w.length > best.length || (w.length === best.length && w < best)) best = w;
    for (const child of node.children.values()) {
      if (child.word !== null) dfs(child); // only descend through complete words
    }
  }

  dfs(root);
  return best;
}

console.log(longestWord(['w', 'wo', 'wor', 'worl', 'world'])); // "world"
console.log(longestWord(['a', 'banana', 'app', 'appl', 'ap', 'apply', 'apple'])); // "apple"
