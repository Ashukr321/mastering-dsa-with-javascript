// 30. Check string is a permutation or not
// LeetCode: https://leetcode.com/problems/permutation-in-string/

/**
 * Pattern Used: Sliding Window + Hashing (Frequency Map)
 * Why this pattern: Checking whether one string's characters can be rearranged to match a window inside another combines a frequency map with a fixed-size sliding window comparison.
 *
 * Interview Scenario:
 * "LeetCode 567 (Permutation in String), commonly asked at Google/Facebook to test combining sliding window with frequency-count comparison for O(n) solutions."
 *
 * Example:
 *   Input:  s1 = "ab", s2 = "eidbaooo"
 *   Output: true
 */

// Approach 1: Sort Every Window
// Time: O(n * m log m) | Space: O(m)
function checkInclusionBrute(s1, s2) {
  const target = [...s1].sort().join('');
  for (let i = 0; i + s1.length <= s2.length; i++) {
    if ([...s2.slice(i, i + s1.length)].sort().join('') === target) return true;
  }
  return false;
}

console.log(checkInclusionBrute('ab', 'eidbaooo')); // true

// Approach 2: Sliding Window
// Time: O(n) | Space: O(1)
// Assumes lowercase a-z. `matches` counts letters whose window count equals s1's count.
function checkInclusion(s1, s2) {
  if (s1.length > s2.length) return false;
  const need = new Array(26).fill(0);
  const have = new Array(26).fill(0);
  for (let i = 0; i < s1.length; i++) {
    need[s1.charCodeAt(i) - 97]++;
    have[s2.charCodeAt(i) - 97]++;
  }
  let matches = 0;
  for (let c = 0; c < 26; c++) if (need[c] === have[c]) matches++;

  const update = (c, delta) => {
    if (have[c] === need[c]) matches--;
    have[c] += delta;
    if (have[c] === need[c]) matches++;
  };
  for (let right = s1.length; right < s2.length; right++) {
    if (matches === 26) return true;
    update(s2.charCodeAt(right) - 97, 1);
    update(s2.charCodeAt(right - s1.length) - 97, -1);
  }
  return matches === 26;
}

console.log(checkInclusion('ab', 'eidbaooo')); // true
console.log(checkInclusion('ab', 'eidboaoo')); // false
