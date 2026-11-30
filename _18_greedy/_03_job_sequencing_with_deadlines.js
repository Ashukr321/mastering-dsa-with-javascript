// 3. Job Sequencing With Deadlines

/**
 * Pattern Used: Greedy - Sort by Profit, Schedule at Latest Available Slot
 * Why this pattern: Sorting jobs by descending profit and greedily placing
 * each job in the latest free time slot before its deadline maximizes total
 * profit while respecting the one-job-per-slot and deadline constraints.
 *
 * Interview Scenario:
 * "Each job has a deadline and a profit, and takes one unit of time to
 * complete; only one job can run at a time. Find the sequence of jobs that
 * maximizes total profit, given that a job only earns its profit if it
 * finishes by its deadline."
 *
 * Example:
 *   Input:  jobs = [{id: 'a', deadline: 2, profit: 100}, {id: 'b', deadline: 1, profit: 19}, {id: 'c', deadline: 2, profit: 27}, {id: 'd', deadline: 1, profit: 25}, {id: 'e', deadline: 3, profit: 15}]
 *   Output: ['a', 'c', 'e'] with total profit 142 (jobs scheduled in slots 2, 1, 3 respectively)
 */

// Approach 1: Latest Free Slot Scan
// Time: O(n log n + n * D), D = max deadline | Space: O(D)

function jobSequencing(jobs) {
  const sorted = [...jobs].sort((a, b) => b.profit - a.profit);
  const maxDeadline = Math.max(0, ...jobs.map((j) => j.deadline));
  const slots = new Array(maxDeadline + 1).fill(null); // slots[t] = job run at time t (1-based)
  let profit = 0;
  for (const job of sorted) {
    // Latest free slot keeps earlier slots open for tighter deadlines.
    for (let t = Math.min(job.deadline, maxDeadline); t >= 1; t--) {
      if (!slots[t]) {
        slots[t] = job;
        profit += job.profit;
        break;
      }
    }
  }
  const scheduled = slots.filter(Boolean);
  return { jobs: sorted.filter((j) => scheduled.includes(j)).map((j) => j.id), profit };
}

const jobList = [
  { id: 'a', deadline: 2, profit: 100 },
  { id: 'b', deadline: 1, profit: 19 },
  { id: 'c', deadline: 2, profit: 27 },
  { id: 'd', deadline: 1, profit: 25 },
  { id: 'e', deadline: 3, profit: 15 },
];
console.log(jobSequencing(jobList)); // { jobs: ['a', 'c', 'e'], profit: 142 }

// Approach 2: Union-Find Slots
// Time: O(n log n + n * α(D)) | Space: O(D)

// parent[t] points to the latest free slot <= t; slot 0 means "no slot left".
function jobSequencingDSU(jobs) {
  const sorted = [...jobs].sort((a, b) => b.profit - a.profit);
  const maxDeadline = Math.max(0, ...jobs.map((j) => j.deadline));
  const parent = Array.from({ length: maxDeadline + 1 }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  const chosen = [];
  let profit = 0;
  for (const job of sorted) {
    const slot = find(Math.min(job.deadline, maxDeadline));
    if (slot > 0) {
      parent[slot] = slot - 1; // slot used, next lookup falls to the one before it
      chosen.push(job.id);
      profit += job.profit;
    }
  }
  return { jobs: chosen, profit };
}

console.log(jobSequencingDSU(jobList)); // { jobs: ['a', 'c', 'e'], profit: 142 }
console.log(jobSequencingDSU([])); // { jobs: [], profit: 0 }
