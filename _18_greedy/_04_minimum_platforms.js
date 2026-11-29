// 4. Minimum Number of Platforms Needed

/**
 * Pattern Used: Greedy - Sort Arrivals and Departures, Two Pointer Sweep
 * Why this pattern: Sorting arrival and departure times separately and
 * sweeping through them lets you track the number of trains present at any
 * moment, greedily allocating/freeing a platform for each arrival/departure
 * to find the peak concurrent need.
 *
 * Interview Scenario:
 * "You're given arrival and departure times of trains at a railway station.
 * Find the minimum number of platforms required so that no train has to
 * wait."
 *
 * Example:
 *   Input:  arrival = [900, 940, 950, 1100, 1500, 1800], departure = [910, 1200, 1120, 1130, 1900, 2000]
 *   Output: 3 (at most 3 trains are at the station simultaneously)
 */

// Approach 1: Brute Force Overlap Count
// Time: O(n^2) | Space: O(1)

// For each train, count how many trains are at the station when it arrives.
function minPlatformsBrute(arrival, departure) {
  let best = 0;
  for (let i = 0; i < arrival.length; i++) {
    let count = 0;
    for (let j = 0; j < arrival.length; j++) {
      if (arrival[j] <= arrival[i] && departure[j] >= arrival[i]) count++;
    }
    best = Math.max(best, count);
  }
  return best;
}

console.log(minPlatformsBrute([900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000])); // 3

// Approach 2: Sort and Two Pointers
// Time: O(n log n) | Space: O(n)

function minPlatforms(arrival, departure) {
  const arr = [...arrival].sort((a, b) => a - b);
  const dep = [...departure].sort((a, b) => a - b);
  let platforms = 0;
  let best = 0;
  let j = 0;
  for (let i = 0; i < arr.length; i++) {
    // A train leaving at the same minute another arrives still needs its platform.
    while (j < dep.length && dep[j] < arr[i]) {
      platforms--;
      j++;
    }
    platforms++;
    best = Math.max(best, platforms);
  }
  return best;
}

console.log(minPlatforms([900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000])); // 3
console.log(minPlatforms([], [])); // 0
