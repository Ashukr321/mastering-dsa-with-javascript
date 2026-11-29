// 10. Count the number of vowel, consonants, spaces in string

/**
 * Pattern Used: Single-Pass Character Classification
 * Why this pattern: A single loop over the string classifying each character (vowel/consonant/space) via conditionals or a Set gives all three counts in O(n).
 *
 * Interview Scenario:
 * "A common entry-level interview/HR-round coding question at product-based startups to test basic string traversal and conditional logic."
 *
 * Example:
 *   Input:  str = "Hello World"
 *   Output: vowels = 3, consonants = 7, spaces = 1
 */

// Approach 1: Single Pass
// Time: O(n) | Space: O(1)
function countChars(str) {
  const vowelSet = new Set('aeiou');
  let vowels = 0;
  let consonants = 0;
  let spaces = 0;
  for (const ch of str.toLowerCase()) {
    if (vowelSet.has(ch)) vowels++;
    else if (ch >= 'a' && ch <= 'z') consonants++;
    else if (ch === ' ') spaces++;
  }
  return { vowels, consonants, spaces };
}

console.log(countChars('Hello World')); // { vowels: 3, consonants: 7, spaces: 1 }
