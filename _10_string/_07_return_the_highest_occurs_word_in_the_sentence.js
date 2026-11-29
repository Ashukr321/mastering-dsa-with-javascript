// 7. Return the highest occurs word(string) in the sentence

/**
 * Pattern Used: Hashing / Frequency Map
 * Why this pattern: Splitting the sentence into words and counting occurrences in a hash map lets us find the most frequent word in a single pass.
 *
 * Interview Scenario:
 * "Common at Adobe/Flipkart to test word-frequency counting, a building block for problems like word clouds or top-k frequent words."
 *
 * Example:
 *   Input:  sentence = "the quick fox the lazy the"
 *   Output: "the"
 */

// Approach 1: Frequency Map
// Time: O(n) | Space: O(w) distinct words
function mostFrequentWord(sentence) {
  const words = sentence.trim().split(/\s+/).filter(Boolean);
  const freq = new Map();
  let best = '';
  let bestCount = 0;
  for (const word of words) {
    const count = (freq.get(word) || 0) + 1;
    freq.set(word, count);
    if (count > bestCount) {
      best = word;
      bestCount = count;
    }
  }
  return best;
}

console.log(mostFrequentWord('the quick fox the lazy the')); // "the"
console.log(mostFrequentWord('')); // ""
