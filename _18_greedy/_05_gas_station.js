// 5. Gas Station Circular Tour

/**
 * Pattern Used: Greedy - Track Running Total, Reset Start on Deficit
 * Why this pattern: If the total gas is at least the total cost, a valid
 * starting station must exist; walking around once and resetting the
 * candidate start whenever the running tank goes negative greedily finds
 * that unique starting point in a single pass.
 *
 * Interview Scenario:
 * "There are n gas stations arranged in a circle, each with a gas amount and
 * a cost to travel to the next station. Determine the starting station index
 * from which you can complete the full circuit, or return -1 if impossible."
 *
 * Example:
 *   Input:  gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]
 *   Output: 3 (starting at station index 3 allows completing the full circuit)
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

// Approach 2: Greedy Single Pass
// Time: O(n) | Space: O(1)

// If the tank goes negative at i, no station between start and i can be the start either.
function canCompleteCircuit(gas, cost) {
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
  return total >= 0 && gas.length ? start : -1;
}

console.log(canCompleteCircuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2])); // 3
console.log(canCompleteCircuit([2, 3, 4], [3, 4, 3])); // -1
