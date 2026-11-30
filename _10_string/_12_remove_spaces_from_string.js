// 12. Remove spaces from string

/**
 * Pattern Used: String Filtering (Two Pointers)
 * Why this pattern: Scanning the string and skipping whitespace characters (or using split/join/replace) compacts it into a space-free string in one pass.
 *
 * Interview Scenario:
 * "Frequently asked at Capgemini/Cognizant as a quick string-cleaning task before feeding data into a parser."
 *
 * Example:
 *   Input:  str = "  hello   world  "
 *   Output: "helloworld"
 */

// Approach 1: Regex Replace
// Time: O(n) | Space: O(n)
function removeSpacesRegex(str) {
  return str.replace(/\s+/g, '');
}

console.log(removeSpacesRegex('  hello   world  ')); // "helloworld"

// Approach 2: Two Pointers
// Time: O(n) | Space: O(n)
// Write pointer only advances for non-space chars, compacting the array in place.
function removeSpacesTwoPointers(str) {
  const chars = [...str];
  let write = 0;
  for (let read = 0; read < chars.length; read++) {
    if (chars[read] !== ' ') chars[write++] = chars[read];
  }
  chars.length = write;
  return chars.join('');
}

console.log(removeSpacesTwoPointers('  hello   world  ')); // "helloworld"
