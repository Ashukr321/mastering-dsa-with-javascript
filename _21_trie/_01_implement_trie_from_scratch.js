// 1. Implement a Trie (insert, search, startsWith) from scratch
// LeetCode: https://leetcode.com/problems/implement-trie-prefix-tree/

/**
 * Pattern Used: Trie / Prefix Tree
 * Why this pattern: A trie stores strings character by character along root-to-node paths so words sharing a prefix share the same nodes, giving O(word length) insert, search, and prefix-lookup instead of scanning every stored word.
 *
 * Interview Scenario:
 * "Classic data-structure-design round asked at almost every big tech company: build a Trie class from scratch supporting insert(word), search(word), and startsWith(prefix), then be ready to discuss a 26-array vs. a Map at each node."
 *
 * Example:
 *   Input:  insert("apple"); search("apple"); search("app"); startsWith("app")
 *   Output: true, false, true
 */

// Approach 1: Map Children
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

  // returns the node at the end of `prefix`, or null
  walk(prefix) {
    let node = this.root;
    for (const ch of prefix) {
      node = node.children.get(ch);
      if (!node) return null;
    }
    return node;
  }

  search(word) {
    const node = this.walk(word);
    return node !== null && node.isEnd;
  }

  startsWith(prefix) {
    return this.walk(prefix) !== null;
  }
}

const trie = new Trie();
trie.insert('apple');
console.log(trie.search('apple'), trie.search('app'), trie.startsWith('app')); // true false true

// Approach 2: Fixed 26-Array Children
// Time: O(L) per operation | Space: O(26 * nodes)
class ArrayTrieNode {
  constructor() {
    this.children = new Array(26).fill(null); // lowercase a-z only
    this.isEnd = false;
  }
}

class ArrayTrie {
  constructor() {
    this.root = new ArrayTrieNode();
  }

  insert(word) {
    let node = this.root;
    for (let i = 0; i < word.length; i++) {
      const idx = word.charCodeAt(i) - 97;
      if (!node.children[idx]) node.children[idx] = new ArrayTrieNode();
      node = node.children[idx];
    }
    node.isEnd = true;
  }

  walk(prefix) {
    let node = this.root;
    for (let i = 0; i < prefix.length && node; i++) {
      node = node.children[prefix.charCodeAt(i) - 97];
    }
    return node;
  }

  search(word) {
    const node = this.walk(word);
    return Boolean(node && node.isEnd);
  }

  startsWith(prefix) {
    return Boolean(this.walk(prefix));
  }
}

const arrayTrie = new ArrayTrie();
arrayTrie.insert('apple');
console.log(arrayTrie.search('apple'), arrayTrie.search('app'), arrayTrie.startsWith('app')); // true false true
