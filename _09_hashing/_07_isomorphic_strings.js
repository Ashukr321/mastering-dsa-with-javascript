// 7. Check If Two Strings Are Isomorphic

/**
 * Pattern Used: Hashing / Two-Way Character Mapping
 * Why this pattern: Maintaining two hash maps - one from each character of
 * the first string to the corresponding character of the second, and vice
 * versa - lets you verify a consistent one-to-one character substitution in
 * a single O(n) pass.
 *
 * Interview Scenario:
 * "Given two strings, determine if the characters of one can be consistently
 * replaced to obtain the other (e.g. validating that an encoding scheme maps
 * each letter to exactly one substitute)."
 *
 * Example:
 *   Input:  s = "egg", t = "add"
 *   Output: true (e->a, g->d, consistent both ways)
 */

// Approach 1: Two Hash Maps
// Time: O(n) | Space: O(k) distinct characters
function isIsomorphic(s, t) {
  if (s.length !== t.length) return false;
  const sToT = new Map();
  const tToS = new Map();
  for (let i = 0; i < s.length; i++) {
    const a = s[i];
    const b = t[i];
    if ((sToT.has(a) && sToT.get(a) !== b) || (tToS.has(b) && tToS.get(b) !== a)) return false;
    sToT.set(a, b);
    tToS.set(b, a);
  }
  return true;
}

console.log(isIsomorphic('egg', 'add')); // true
console.log(isIsomorphic('foo', 'bar')); // false
console.log(isIsomorphic('badc', 'baba')); // false

// Approach 2: First-Seen Index
// Time: O(n) | Space: O(k)
// Two strings are isomorphic when every position's character was first seen at the same index.
function isIsomorphicIndex(s, t) {
  if (s.length !== t.length) return false;
  const firstS = new Map();
  const firstT = new Map();
  for (let i = 0; i < s.length; i++) {
    if (!firstS.has(s[i])) firstS.set(s[i], i);
    if (!firstT.has(t[i])) firstT.set(t[i], i);
    if (firstS.get(s[i]) !== firstT.get(t[i])) return false;
  }
  return true;
}

console.log(isIsomorphicIndex('egg', 'add')); // true
console.log(isIsomorphicIndex('badc', 'baba')); // false
