// 5. Replace every derivative word in a sentence with its shortest dictionary root
// LeetCode: https://leetcode.com/problems/replace-words/

/**
 * Pattern Used: Trie (Shortest-Prefix Lookup)
 * Why this pattern: Storing all dictionary roots in a trie lets each sentence word be resolved by walking down the trie and stopping at the first end-of-word marker, giving the shortest matching root in O(word length) instead of testing every root as a prefix.
 *
 * Interview Scenario:
 * "Practical NLP-flavored interview question: given a dictionary of word roots and a sentence, replace all derivative words in the sentence with their shortest matching root, e.g. stemming 'cattle' down to 'cat'."
 *
 * Example:
 *   Input:  dictionary = ["cat","bat","rat"], sentence = "the cattle was rattled by the battery"
 *   Output: "the cat was rat by the bat"
 */

// Approach 1: Hash Set Of Roots
// Time: O(sum of L^2) | Space: O(dictionary size)
function replaceWordsSet(dictionary, sentence) {
  const roots = new Set(dictionary);
  return sentence
    .split(' ')
    .map((word) => {
      for (let len = 1; len <= word.length; len++) {
        const prefix = word.slice(0, len);
        if (roots.has(prefix)) return prefix; // first hit is the shortest root
      }
      return word;
    })
    .join(' ');
}

console.log(replaceWordsSet(['cat', 'bat', 'rat'], 'the cattle was rattled by the battery'));
// "the cat was rat by the bat"

// Approach 2: Trie
// Time: O(sum of L) | Space: O(dictionary characters)
function replaceWords(dictionary, sentence) {
  const root = {};
  for (const word of dictionary) {
    let node = root;
    for (const ch of word) node = node[ch] ??= {};
    node.isEnd = true;
  }

  const shortestRoot = (word) => {
    let node = root;
    for (let i = 0; i < word.length; i++) {
      node = node[word[i]];
      if (!node) return word;
      if (node.isEnd) return word.slice(0, i + 1);
    }
    return word;
  };

  return sentence.split(' ').map(shortestRoot).join(' ');
}

console.log(replaceWords(['cat', 'bat', 'rat'], 'the cattle was rattled by the battery'));
// "the cat was rat by the bat"
