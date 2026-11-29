// 6. Merge k sorted lists using a heap
// LeetCode: https://leetcode.com/problems/merge-k-sorted-lists/

/**
 * Pattern Used: K-way Merge using Heap
 * Why this pattern: Pushing the head node of each of the k lists into a
 * min-heap lets you repeatedly pop the overall smallest node, append it to
 * the result, and push its successor, merging all lists in O(N log k) where
 * N is the total number of nodes.
 *
 * Interview Scenario:
 * "Hard-tier linked-list question asked at almost every big tech company:
 * given k sorted linked lists, merge them into one sorted linked list, and
 * explain why a heap-based k-way merge beats merging the lists two at a
 * time."
 *
 * Example:
 *   Input:  lists = [[1,4,5],[1,3,4],[2,6]]
 *   Output: [1,1,2,3,4,4,5,6]
 */

// Approach 1: Merge One by One
// Time: O(N * k) | Space: O(1)

class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function fromArray(values) {
  const dummy = new ListNode(0);
  let tail = dummy;
  for (const v of values) tail = tail.next = new ListNode(v);
  return dummy.next;
}

function toArray(head) {
  const out = [];
  for (let node = head; node; node = node.next) out.push(node.val);
  return out;
}

function mergeTwo(a, b) {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (a && b) {
    if (a.val <= b.val) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }
    tail = tail.next;
  }
  tail.next = a || b;
  return dummy.next;
}

function mergeKListsSequential(lists) {
  let merged = null;
  for (const list of lists) merged = mergeTwo(merged, list);
  return merged;
}

console.log(toArray(mergeKListsSequential([[1, 4, 5], [1, 3, 4], [2, 6]].map(fromArray)))); // [1, 1, 2, 3, 4, 4, 5, 6]

// Approach 2: Min-Heap K-way Merge
// Time: O(N log k) | Space: O(k)

class NodeMinHeap {
  constructor() {
    this.h = [];
  }

  size() {
    return this.h.length;
  }

  push(node) {
    const h = this.h;
    h.push(node);
    let i = h.length - 1;
    while (i > 0 && h[(i - 1) >> 1].val > h[i].val) {
      const p = (i - 1) >> 1;
      [h[p], h[i]] = [h[i], h[p]];
      i = p;
    }
  }

  pop() {
    const h = this.h;
    const top = h[0];
    const last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        let s = i;
        if (l < h.length && h[l].val < h[s].val) s = l;
        if (r < h.length && h[r].val < h[s].val) s = r;
        if (s === i) break;
        [h[s], h[i]] = [h[i], h[s]];
        i = s;
      }
    }
    return top;
  }
}

function mergeKListsHeap(lists) {
  const heap = new NodeMinHeap();
  for (const head of lists) if (head) heap.push(head);
  const dummy = new ListNode(0);
  let tail = dummy;
  while (heap.size()) {
    const node = heap.pop();
    tail = tail.next = node;
    if (node.next) heap.push(node.next);
  }
  return dummy.next;
}

console.log(toArray(mergeKListsHeap([[1, 4, 5], [1, 3, 4], [2, 6]].map(fromArray)))); // [1, 1, 2, 3, 4, 4, 5, 6]
console.log(toArray(mergeKListsHeap([]))); // []
console.log(toArray(mergeKListsHeap([null]))); // []
