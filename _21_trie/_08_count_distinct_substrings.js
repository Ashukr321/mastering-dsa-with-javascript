// 8. Count the number of distinct substrings of a string using a trie
// LeetCode: https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/

/**
 * Pattern Used: Trie (Suffix Insertion Counting)
 * Why this pattern: Inserting every suffix of the string into a trie one character at a time makes each newly created node correspond to exactly one distinct substring, so counting the total new nodes created gives the distinct-substring count in O(n^2) instead of hashing every substring.
 *
 * Interview Scenario:
 * "String-algorithms interview question testing whether a candidate connects tries to suffix structures: given a string, count how many distinct non-empty substrings it has without generating and hashing all of them separately."
 *
 * Example:
 *   Input:  s = "aabbaba"
 *   Output: 21
 */

// Approach 1: Hash Set Of Substrings
// Time: O(n^3) | Space: O(n^3)
function countDistinctSet(s) {
  const seen = new Set();
  for (let i = 0; i < s.length; i++) {
    for (let j = i + 1; j <= s.length; j++) seen.add(s.slice(i, j));
  }
  return seen.size;
}

console.log(countDistinctSet('aabbaba')); // 21

// Approach 2: Suffix Trie
// Time: O(n^2) | Space: O(n^2)
function countDistinctSubstrings(s) {
  const root = new Map();
  let count = 0;
  // each new node = one substring never seen before
  for (let i = 0; i < s.length; i++) {
    let node = root;
    for (let j = i; j < s.length; j++) {
      if (!node.has(s[j])) {
        node.set(s[j], new Map());
        count++;
      }
      node = node.get(s[j]);
    }
  }
  return count;
}

console.log(countDistinctSubstrings('aabbaba')); // 21
