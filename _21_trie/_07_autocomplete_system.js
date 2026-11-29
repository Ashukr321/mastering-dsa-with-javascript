// 7. Design a search autocomplete system that suggests top sentences as the user types
// LeetCode: https://leetcode.com/problems/design-search-autocomplete-system/

/**
 * Pattern Used: Trie + Heap/Sorting (Ranked Prefix Suggestions)
 * Why this pattern: Historical sentences are stored in a trie keyed by character with hot-degree counts at terminal nodes, so as the user types each character the system walks to the matching trie node and collects/ranks all completions beneath it by frequency then lexicographic order.
 *
 * Interview Scenario:
 * "System-design-flavored coding round asked at Google/Uber: build an AutocompleteSystem that, given a stream of typed characters ending in '#', returns the top 3 historical sentences matching the current input prefix ranked by hot degree then alphabetically."
 *
 * Example:
 *   Input:  sentences = ["i love you","island","iroman","i love leetcode"], times = [5,3,2,2]; input('i'); input(' '); input('a'); input('#')
 *   Output: [["i love you","island","i love leetcode"], ["i love you","i love leetcode"], [], []]
 */

// Approach 1: Trie + Sorting
// Time: input O(p + k log k), k = completions under the prefix | Space: O(total characters)
class AutocompleteSystem {
  constructor(sentences, times) {
    this.root = { children: new Map(), count: 0 };
    this.typed = '';
    this.node = this.root; // trie node for the current prefix (null = no match)
    sentences.forEach((s, i) => this.add(s, times[i]));
  }

  add(sentence, times) {
    let node = this.root;
    for (const ch of sentence) {
      if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), count: 0 });
      node = node.children.get(ch);
    }
    node.count += times;
  }

  input(c) {
    if (c === '#') {
      this.add(this.typed, 1);
      this.typed = '';
      this.node = this.root;
      return [];
    }
    this.typed += c;
    this.node = this.node ? this.node.children.get(c) ?? null : null;
    if (!this.node) return [];

    // collect every completion under this prefix, then rank
    const found = [];
    const collect = (node, text) => {
      if (node.count > 0) found.push([text, node.count]);
      for (const [ch, child] of node.children) collect(child, text + ch);
    };
    collect(this.node, this.typed);

    found.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
    return found.slice(0, 3).map(([text]) => text);
  }
}

const system = new AutocompleteSystem(['i love you', 'island', 'iroman', 'i love leetcode'], [5, 3, 2, 2]);
console.log(JSON.stringify([system.input('i'), system.input(' '), system.input('a'), system.input('#')]));
// [["i love you","island","i love leetcode"],["i love you","i love leetcode"],[],[]]
