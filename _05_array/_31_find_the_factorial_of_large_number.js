// 31. Find the factorial of large number
/**
 * Pattern Used: Array-based Big Number Arithmetic
 * Why this pattern: Since large factorials overflow standard number types, the result is stored digit-by-digit in an array and multiplied manually with carry propagation, similar to how big integers are handled without BigInt.
 *
 * Interview Scenario:
 * "Asked at Amazon/Adobe for candidates who dismiss overflow: 'Compute 100! exactly, knowing it far exceeds the range of a 64-bit integer.' Tests understanding of manual big-number multiplication using arrays."
 *
 * Example:
 *   Input:  n = 5
 *   Output: 120
 */

// Approach 1: BigInt
// Time: O(n) multiplications | Space: O(digits)
function factorialBigInt(n) {
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) result *= i;
  return result.toString();
}

console.log(factorialBigInt(5)); // 120
console.log(factorialBigInt(25)); // 15511210043330985984000000

// Approach 2: Digit Array
// Time: O(n * digits) | Space: O(digits)
function factorialDigitArray(n) {
  // digits stored least-significant first so carries grow the array at the end
  const digits = [1];
  for (let x = 2; x <= n; x++) {
    let carry = 0;
    for (let i = 0; i < digits.length; i++) {
      const prod = digits[i] * x + carry;
      digits[i] = prod % 10;
      carry = Math.floor(prod / 10);
    }
    while (carry > 0) {
      digits.push(carry % 10);
      carry = Math.floor(carry / 10);
    }
  }
  return digits.reverse().join('');
}

console.log(factorialDigitArray(5)); // 120
console.log(factorialDigitArray(25)); // 15511210043330985984000000
console.log(factorialDigitArray(0)); // 1
