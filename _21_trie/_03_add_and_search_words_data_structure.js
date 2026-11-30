// 3. Design a data structure that supports adding words and searching with '.' wildcards
// LeetCode: https://leetcode.com/problems/design-add-and-search-words-data-structure/

/**
 * Pattern Used: Trie + DFS (Wildcard Backtracking)
 * Why this pattern: Words are stored in a trie so shared prefixes stay compact, and a '.' in the search query is handled by branching the DFS into every child at that level instead of following one deterministic path.
 *
 * Interview Scenario:
 * "Common follow-up to Implement Trie in interviews: design a WordDictionary class with addWord(word) and search(word) where search may contain '.' to match any single letter, testing whether you can combine trie traversal with backtracking."
 *
 * Example:
 *   Input:  addWord("bad"); addWord("dad"); addWord("mad"); search("pad"); search(".ad"); search("b..")
 *   Output: false, true, true
 */

// Approach 1: Trie + DFS
// Time: addWord O(L), search O(26^dots * L) | Space: O(total characters)
class WordDictionary {
  constructor() {
    this.root = { children: new Map(), isEnd: false };
  }

  addWord(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), isEnd: false });
      node = node.children.get(ch);
    }
    node.isEnd = true;
  }

  search(word) {
    const dfs = (node, i) => {
      if (i === word.length) return node.isEnd;
      const ch = word[i];
      if (ch === '.') {
        // wildcard: try every child at this level
        for (const child of node.children.values()) {
          if (dfs(child, i + 1)) return true;
        }
        return false;
      }
      const next = node.children.get(ch);
      return next ? dfs(next, i + 1) : false;
    };
    return dfs(this.root, 0);
  }
}

const dict = new WordDictionary();
dict.addWord('bad');
dict.addWord('dad');
dict.addWord('mad');
console.log(dict.search('pad'), dict.search('.ad'), dict.search('b..')); // false true true
