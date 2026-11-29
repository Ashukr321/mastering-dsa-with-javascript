// 12. Circular Tour / Gas Station Using Queue Logic

/**
 * Pattern Used: Circular Queue Traversal / Greedy Prefix Sum
 * Why this pattern: Treating the gas stations as a circular queue and walking
 * forward while tracking a running fuel surplus lets you detect the single
 * feasible starting point in one O(n) pass, resetting the candidate start
 * whenever the running total goes negative.
 *
 * Interview Scenario:
 * "Given circular arrays of gas amounts and costs between stations, find the
 * starting station index from which a car can complete the full circular
 * tour without running out of fuel, or return -1 if none exists."
 *
 * Example:
 *   Input:  gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]
 *   Output: 3 (starting at station index 3 completes the circuit)
 */

// Approach 1: Try Every Start
// Time: O(n^2) | Space: O(1)
function canCompleteCircuitBrute(gas, cost) {
  const n = gas.length;
  for (let start = 0; start < n; start++) {
    let tank = 0;
    let steps = 0;
    while (steps < n) {
      const i = (start + steps) % n;
      tank += gas[i] - cost[i];
      if (tank < 0) break;
      steps++;
    }
    if (steps === n) return start;
  }
  return -1;
}

console.log(canCompleteCircuitBrute([1, 2, 3, 4, 5], [3, 4, 5, 1, 2])); // 3

// Approach 2: Greedy One Pass
// Time: O(n) | Space: O(1)
// If the tank goes negative at i, no station between start and i can be the start either.
function canCompleteCircuitGreedy(gas, cost) {
  let total = 0;
  let tank = 0;
  let start = 0;
  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    total += diff;
    tank += diff;
    if (tank < 0) {
      start = i + 1;
      tank = 0;
    }
  }
  return total >= 0 ? start : -1;
}

console.log(canCompleteCircuitGreedy([1, 2, 3, 4, 5], [3, 4, 5, 1, 2])); // 3
console.log(canCompleteCircuitGreedy([2, 3, 4], [3, 4, 3])); // -1
