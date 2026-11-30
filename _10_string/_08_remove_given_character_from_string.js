// 8. Remove given character from string

/**
 * Pattern Used: String Filtering (Character Removal)
 * Why this pattern: Iterating through the string and skipping/excluding the target character (or using split/filter/join) removes all its occurrences in one linear pass.
 *
 * Interview Scenario:
 * "Basic string manipulation question asked at service-based companies (TCS/Infosys/Wipro) to test filtering logic and edge-case handling for empty strings or absent characters."
 *
 * Example:
 *   Input:  str = "banana", char = "a"
 *   Output: "bnn"
 */

// Approach 1: Split and Join
// Time: O(n) | Space: O(n)
function removeCharSplit(str, char) {
  return str.split(char).join('');
}

console.log(removeCharSplit('banana', 'a')); // "bnn"

// Approach 2: Single-pass Filter
// Time: O(n) | Space: O(n)
function removeCharLoop(str, char) {
  let result = '';
  for (const ch of str) {
    if (ch !== char) result += ch;
  }
  return result;
}

console.log(removeCharLoop('banana', 'a')); // "bnn"
