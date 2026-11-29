// 1. Implement Stack Using Array

/**
 * Pattern Used: Stack - LIFO Simulation (Array-Backed)
 * Why this pattern: An array's push/pop already operate on its last element in
 * O(1) amortized time, so it is the simplest concrete backing store for a
 * Last-In-First-Out abstract data type.
 *
 * Interview Scenario:
 * "Foundational question interviewers use to check you understand the stack
 * ADT before its applications: build a Stack class backed by an array
 * exposing push, pop, peek, isEmpty and size, and discuss the O(1) vs O(n)
 * trade-offs versus a linked-list-backed version."
 *
 * Example:
 *   Input:  push(10), push(20), push(30), pop()
 *   Output: 30 removed, stack now [10, 20], peek() => 20
 */

// Approach 1: Array-Backed Stack
// Time: O(1) amortized per op | Space: O(n)
class ArrayStack {
  constructor() {
    this.items = [];
  }

  push(value) {
    this.items.push(value);
  }

  pop() {
    if (this.isEmpty()) throw new Error("Stack underflow");
    return this.items.pop();
  }

  peek() {
    return this.isEmpty() ? undefined : this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }
}

const arrayStack = new ArrayStack();
arrayStack.push(10);
arrayStack.push(20);
arrayStack.push(30);
console.log(arrayStack.pop()); // 30
console.log(arrayStack.items); // [10, 20]
console.log(arrayStack.peek()); // 20
