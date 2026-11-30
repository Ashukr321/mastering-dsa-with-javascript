// 8. Partition A String Into All Possible Groups Of Substrings Where Every Substring Is A Palindrome

/**
 * Pattern Used: Backtracking - Choose/Explore/Unchoose With Substring Cuts
 * Why this pattern: Tries every possible prefix cut of the remaining string,
 * only recurses into a cut whose prefix is a palindrome, and backtracks by
 * removing the last chosen substring before trying the next cut length.
 *
 * Interview Scenario:
 * "Asked to test combining string validation with backtracking: given a
 * string, partition it such that every substring in the partition is a
 * palindrome, and return all possible partitions."
 *
 * Example:
 *   Input:  s = "aab"
 *   Output: [["a","a","b"], ["aa","b"]]
 */

// Approach 1: Backtracking
// Time: O(n * 2^n) | Space: O(n)
function partitionPalindromes(s) {
  const result = [];
  const path = [];
  const isPal = (l, r) => {
    while (l < r) if (s[l++] !== s[r--]) return false;
    return true;
  };

  function explore(start) {
    if (start === s.length) {
      result.push([...path]);
      return;
    }
    for (let end = start; end < s.length; end++) {
      if (!isPal(start, end)) continue;
      path.push(s.slice(start, end + 1));
      explore(end + 1);
      path.pop();
    }
  }

  explore(0);
  return result;
}

console.log(JSON.stringify(partitionPalindromes('aab'))); // [["a","a","b"],["aa","b"]]

// Approach 2: Backtracking + DP Table
// Time: O(n * 2^n) | Space: O(n^2)
function partitionPalindromesDP(s) {
  const n = s.length;
  // pal[i][j] = s[i..j] is a palindrome, precomputed so each check is O(1)
  const pal = Array.from({ length: n }, () => new Array(n).fill(false));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) {
      pal[i][j] = s[i] === s[j] && (j - i < 2 || pal[i + 1][j - 1]);
    }
  }

  const result = [];
  const path = [];
  function explore(start) {
    if (start === n) {
      result.push([...path]);
      return;
    }
    for (let end = start; end < n; end++) {
      if (!pal[start][end]) continue;
      path.push(s.slice(start, end + 1));
      explore(end + 1);
      path.pop();
    }
  }

  explore(0);
  return result;
}

console.log(JSON.stringify(partitionPalindromesDP('aab'))); // [["a","a","b"],["aa","b"]]
