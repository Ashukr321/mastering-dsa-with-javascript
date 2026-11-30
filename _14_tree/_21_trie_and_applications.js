// 21. What is the trie and its applications
// LeetCode: https://leetcode.com/problems/implement-trie-prefix-tree/

/**
 * Pattern Used: Trie (Prefix Tree) Traversal
 * Why this pattern: Stores strings character-by-character along root-to-node paths so that shared prefixes are shared paths, allowing insert/search/startsWith in O(word length) instead of scanning every stored string.
 *
 * Interview Scenario:
 * "LeetCode 208-style question used heavily in autocomplete/search-suggestion interview scenarios to test whether candidates model a 26-ary (or map-based) branching structure correctly."
 *
 * Example:
 *   Input:  insert('cat'), insert('car'); startsWith('ca')
 *   Output: true - 'c'->'a' path is shared, then branches to 't' and 'r'
 */

// Approach 1: Array Scan
// Time: O(n * L) per query | Space: O(n * L)
// Baseline without a trie: check every stored word.
class WordListDictionary {
  constructor() {
    this.words = [];
  }

  insert(word) {
    this.words.push(word);
  }

  search(word) {
    return this.words.includes(word);
  }

  startsWith(prefix) {
    return this.words.some((w) => w.startsWith(prefix));
  }
}

const list = new WordListDictionary();
list.insert("cat");
list.insert("car");
console.log(list.startsWith("ca")); // true
console.log(list.search("ca")); // false

// Approach 2: Trie
// Time: O(L) per operation | Space: O(total characters)
class TrieNode {
  constructor() {
    this.children = new Map();
    this.isEnd = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
      node = node.children.get(ch);
    }
    node.isEnd = true;
  }

  walk(prefix) {
    let node = this.root;
    for (const ch of prefix) {
      node = node.children.get(ch);
      if (!node) return null;
    }
    return node;
  }

  search(word) {
    return this.walk(word)?.isEnd === true;
  }

  startsWith(prefix) {
    return this.walk(prefix) !== null;
  }

  // Application: autocomplete
  suggest(prefix) {
    const out = [];
    const collect = (node, path) => {
      if (node.isEnd) out.push(path);
      for (const [ch, child] of node.children) collect(child, path + ch);
    };
    const start = this.walk(prefix);
    if (start) collect(start, prefix);
    return out;
  }
}

const trie = new Trie();
trie.insert("cat");
trie.insert("car");
console.log(trie.startsWith("ca")); // true
console.log(trie.search("ca")); // false
console.log(trie.search("car")); // true
console.log(trie.suggest("ca")); // ["cat", "car"]
