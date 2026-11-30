// 6. Find All Pairs In An Array With A Given Sum

/**
 * Pattern Used: Hashing / Complement Lookup With Seen Set
 * Why this pattern: Similar to Two Sum but collecting every valid pair, a
 * hash set of previously seen numbers lets you check for a matching
 * complement in O(1) as you scan, avoiding the O(n^2) brute-force pair
 * enumeration.
 *
 * Interview Scenario:
 * "Given a list of transaction amounts, find every pair of transactions that
 * together refund an exact target amount, for a fraud-review tool."
 *
 * Example:
 *   Input:  arr = [1, 5, 7, -1, 5], target = 6
 *   Output: [[1, 5], [7, -1], [1, 5]] (pairs summing to 6)
 */

// Approach 1: Brute Force
// Time: O(n^2) | Space: O(1) extra
function findPairsBrute(arr, target) {
  const pairs = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) pairs.push([arr[i], arr[j]]);
    }
  }
  return pairs;
}

console.log(JSON.stringify(findPairsBrute([1, 5, 7, -1, 5], 6))); // [[1,5],[1,5],[7,-1]]

// Approach 2: Hash Map
// Time: O(n + p) | Space: O(n), p = number of pairs
function findPairsHashMap(arr, target) {
  const seen = new Map(); // value -> how many times seen so far
  const pairs = [];
  for (const num of arr) {
    const complement = target - num;
    // Each earlier occurrence of the complement forms its own pair.
    const times = seen.get(complement) || 0;
    for (let k = 0; k < times; k++) pairs.push([complement, num]);
    seen.set(num, (seen.get(num) || 0) + 1);
  }
  return pairs;
}

console.log(JSON.stringify(findPairsHashMap([1, 5, 7, -1, 5], 6))); // [[1,5],[7,-1],[1,5]]
