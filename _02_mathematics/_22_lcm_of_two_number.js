// 22. LCM of two numbers
/**
 * Pattern Used: Euclidean Algorithm (via GCD Relationship)
 * Why this pattern: The LCM is derived from the identity `lcm(a, b) = (a * b) / gcd(a, b)`, reusing the
 * efficient Euclidean GCD computation instead of iterating through multiples until a common one is found.
 *
 * Interview Scenario:
 * "Tests whether a candidate knows the mathematical relationship between GCD and LCM rather than brute-forcing
 * by checking successive multiples of the larger number, which is far slower for large inputs."
 *
 * Example:
 *   Input:  a = 4, b = 6
 *   Output: 12
 */

// Approach 1: Brute Force
// Time: O(a * b) worst | Space: O(1)
function lcmBrute(a, b) {
  if (a === 0 || b === 0) return 0;
  const max = Math.max(Math.abs(a), Math.abs(b));
  let candidate = max;
  while (candidate % a !== 0 || candidate % b !== 0) candidate += max;
  return candidate;
}

console.log(lcmBrute(4, 6)); // 12

// Approach 2: Via GCD
// Time: O(log min(a, b)) | Space: O(1)
// lcm(a, b) = |a * b| / gcd(a, b); divide first to avoid overflow.
function gcdForLcm(a, b) {
  while (b !== 0) [a, b] = [b, a % b];
  return Math.abs(a);
}

function lcmViaGcd(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs((a / gcdForLcm(a, b)) * b);
}

console.log(lcmViaGcd(4, 6)); // 12
