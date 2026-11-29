// 7. Design A Stack That Supports Get-Minimum In O(1)

/**
 * Pattern Used: Auxiliary Stack (Min-Tracking Companion Stack)
 * Why this pattern: Maintaining a second stack that mirrors the main stack
 * and always tracks the minimum seen so far (pushing a new min whenever one
 * appears, and popping it in sync with the main stack) gives O(1) access to
 * the current minimum without scanning on every query.
 *
 * Interview Scenario:
 * "Popular design-a-data-structure interview question: implement a stack
 * that supports push, pop, top and retrieving the minimum element, all in
 * O(1) time, discussing the trade-off of extra space for the companion
 * stack."
 *
 * Example:
 *   Input:  push(5), push(3), push(7), getMin(), pop(), getMin()
 *   Output: getMin() => 3, after pop() stack top is 3, getMin() => 3
 */

// Approach 1: Two Stacks
// Time: O(1) per op | Space: O(n)
class MinStackTwoStacks {
  constructor() {
    this.stack = [];
    this.mins = []; // mins[i] = min of stack[0..i]
  }

  push(value) {
    this.stack.push(value);
    const currentMin = this.mins.length ? this.mins[this.mins.length - 1] : Infinity;
    this.mins.push(Math.min(value, currentMin));
  }

  pop() {
    if (!this.stack.length) throw new Error("Stack underflow");
    this.mins.pop();
    return this.stack.pop();
  }

  top() {
    return this.stack[this.stack.length - 1];
  }

  getMin() {
    return this.mins[this.mins.length - 1];
  }
}

const minStackA = new MinStackTwoStacks();
minStackA.push(5);
minStackA.push(3);
minStackA.push(7);
console.log(minStackA.getMin()); // 3
minStackA.pop();
console.log(minStackA.top()); // 3
console.log(minStackA.getMin()); // 3

// Approach 2: Value-Min Pairs
// Time: O(1) per op | Space: O(n)
// Same idea in one stack: each entry remembers the min at the time it was pushed.
class MinStackPairs {
  constructor() {
    this.stack = [];
  }

  push(value) {
    const min = this.stack.length ? Math.min(value, this.getMin()) : value;
    this.stack.push([value, min]);
  }

  pop() {
    if (!this.stack.length) throw new Error("Stack underflow");
    return this.stack.pop()[0];
  }

  top() {
    return this.stack[this.stack.length - 1]?.[0];
  }

  getMin() {
    return this.stack[this.stack.length - 1]?.[1];
  }
}

const minStackB = new MinStackPairs();
minStackB.push(5);
minStackB.push(3);
minStackB.push(7);
console.log(minStackB.getMin()); // 3
minStackB.pop();
console.log(minStackB.top()); // 3
console.log(minStackB.getMin()); // 3
