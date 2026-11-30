// 10. Generate All Possible Letter Combinations That A Given Digit String Could Represent On A Phone Keypad

/**
 * Pattern Used: Backtracking - Choose/Explore/Unchoose Across A Digit-To-Letters Mapping
 * Why this pattern: Recurses digit by digit, trying each letter mapped to the
 * current digit, appending it to the path before recursing into the next
 * digit and removing it again (unchoose) to try the next letter option.
 *
 * Interview Scenario:
 * "Classic phone-keypad backtracking question: given a string of digits from
 * 2-9, return all possible letter combinations the number could represent,
 * using the standard telephone keypad mapping."
 *
 * Example:
 *   Input:  digits = "23"
 *   Output: ["ad","ae","af","bd","be","bf","cd","ce","cf"]
 */

// Approach 1: Iterative BFS
// Time: O(4^n * n) | Space: O(4^n * n)
const PHONE_KEYS = {
  2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz',
};

function letterCombinationsIterative(digits) {
  if (!digits) return [];
  let result = [''];
  for (const d of digits) {
    const next = [];
    for (const prefix of result) {
      for (const ch of PHONE_KEYS[d]) next.push(prefix + ch);
    }
    result = next;
  }
  return result;
}

console.log(letterCombinationsIterative('23')); // ["ad","ae","af","bd","be","bf","cd","ce","cf"]

// Approach 2: Backtracking
// Time: O(4^n * n) | Space: O(n) recursion
function letterCombinations(digits) {
  if (!digits) return [];
  const result = [];
  const path = [];

  function explore(i) {
    if (i === digits.length) {
      result.push(path.join(''));
      return;
    }
    for (const ch of PHONE_KEYS[digits[i]]) {
      path.push(ch);
      explore(i + 1);
      path.pop();
    }
  }

  explore(0);
  return result;
}

console.log(letterCombinations('23')); // ["ad","ae","af","bd","be","bf","cd","ce","cf"]
