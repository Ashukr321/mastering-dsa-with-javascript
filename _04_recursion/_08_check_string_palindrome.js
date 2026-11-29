// 8. Check string is palindrome or not
// LeetCode: https://leetcode.com/problems/valid-palindrome/
/**
 * Pattern Used: Two-Pointer Recursion
 * Why this pattern: Comparing the first and last characters and recursing inward on the substring between them is a natural recursive analogue of the iterative two-pointer palindrome check.
 *
 * Interview Scenario:
 * "Frequently asked at product-based companies (Flipkart, Paytm) as a quick recursion + string check combo question, often with the follow-up 'now do it in O(1) extra space using indices instead of substrings'."
 *
 * Example:
 *   Input:  str = "madam"
 *   Output: true
 */

// Approach 1: Substring Recursion
// Time: O(n^2) | Space: O(n^2)
function isPalindrome(str) {
  if (str.length <= 1) return true;
  if (str[0] !== str[str.length - 1]) return false;
  return isPalindrome(str.slice(1, -1));
}

console.log(isPalindrome('madam')); // true
console.log(isPalindrome('hello')); // false

// Approach 2: Index Recursion
// Time: O(n) | Space: O(n)
// Compare via indices instead of substrings; ignores case and non-alphanumerics (LeetCode 125).
function isPalindromeIdx(str) {
  const s = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  const check = (l, r) => (l >= r ? true : s[l] === s[r] && check(l + 1, r - 1));
  return check(0, s.length - 1);
}

console.log(isPalindromeIdx('madam')); // true
console.log(isPalindromeIdx('A man, a plan, a canal: Panama')); // true
