window.FUNDA_TRACK_DATA = window.FUNDA_TRACK_DATA || {};

window.FUNDA_TRACK_DATA.dsa = {
  id: 'dsa',
  name: 'DSA',
  short: 'DSA',
  route: '/DSA',
  fileExt: 'js',
  scratchpadStarter: `// Free DSA Scratchpad: experiment with Trees, Graphs, Heaps, DP & Complexity!
function binarySearch(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

const arr = [2, 5, 8, 12, 16, 23, 38];
show('Found index of 16', binarySearch(arr, 16));
test('Finds 23 at index 5', binarySearch(arr, 23), 5);
test('Returns -1 when absent', binarySearch(arr, 10), -1);`,

  categories: [
    { id: 'd_arrays', title: '01. Arrays & Prefix Sums', color: '#e2aa5b' },
    { id: 'd_window', title: '02. Two Pointers & Window', color: '#75c6c9' },
    { id: 'd_hashing', title: '03. Hashing & Frequency Maps', color: '#9fd179' },
    { id: 'd_stacks', title: '04. Stacks & Queues', color: '#b2a3ef' },
    { id: 'd_linked', title: '05. Linked Lists', color: '#e5888e' },
    { id: 'd_bsearch', title: '06. Binary Search & Sorting', color: '#e2aa5b' },
    { id: 'd_trees_graphs', title: '07. Trees, Graphs & Tries', color: '#75c6c9' },
    { id: 'd_dp', title: '08. Backtracking & DP', color: '#9fd179' }
  ],

  questions: [
    // 01. Arrays & Prefix Sums (d1 - d6)
    {
      id: 'd1', num: 1, categoryId: 'd_arrays', title: 'Two Sum (O(n) Hash Lookup)', difficulty: 'Easy',
      prompt: 'Given an integer array nums and integer target, return indices [i, j] (i < j) of the two numbers that sum to target. Assume exactly one solution exists.',
      example: 'twoSum([2, 7, 11, 15], 9) -> [0, 1]',
      keyIdea: 'Store value -> index in a Map while scanning once. Look up `target - nums[i]` in O(1) before inserting `nums[i]`.',
      concepts: ['Hash Map', 'Complement lookup', 'O(n) time'],
      starter: `function twoSum(nums, target) {
  // your code here
}
test("Basic pair", twoSum([2, 7, 11, 15], 9), [0, 1]);
test("Non-adjacent pair", twoSum([3, 2, 4], 6), [1, 2]);
test("Duplicate values", twoSum([3, 3], 6), [0, 1]);`
    },
    {
      id: 'd2', num: 2, categoryId: 'd_arrays', title: 'Maximum Subarray (Kadane’s Algorithm)', difficulty: 'Medium',
      prompt: 'Given an integer array nums (containing positives and negatives), return the largest sum of any contiguous non-empty subarray.',
      example: 'maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]) -> 6 (from [4, -1, 2, 1])',
      keyIdea: 'Track `curr = Math.max(n, curr + n)` and `best = Math.max(best, curr)`. Normalize -0 if needed.',
      concepts: ['Kadane’s algorithm', 'Greedy / 1D DP', 'O(n) time'],
      starter: `function maxSubArray(nums) {
  // your code here
}
test("Mixed array", maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
test("All negative", maxSubArray([-5, -2, -9]), -2);`
    },
    {
      id: 'd3', num: 3, categoryId: 'd_arrays', title: 'Product of Array Except Self', difficulty: 'Medium',
      prompt: 'Return an array where output[i] equals the product of all elements of nums except nums[i], WITHOUT using division and in O(n) time.',
      example: 'productExceptSelf([1, 2, 3, 4]) -> [24, 12, 8, 6]',
      keyIdea: 'Run a left-to-right prefix product pass storing left products in `out[i]`, then multiply a running suffix product from right to left.',
      concepts: ['Prefix & Suffix products', 'O(1) extra space', 'Array passes'],
      starter: `function productExceptSelf(nums) {
  // your code here
}
test("Standard array", productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6]);
test("Contains zero", productExceptSelf([-1, 1, 0, -3, 3]).map(x => x || 0), [0, 0, 9, 0, 0]);`
    },
    {
      id: 'd4', num: 4, categoryId: 'd_arrays', title: 'Merge Overlapping Intervals', difficulty: 'Medium',
      prompt: 'Given an array of intervals [start, end], merge all overlapping intervals and return sorted non-overlapping intervals.',
      example: 'mergeIntervals([[1,3],[2,6],[8,10],[15,18]]) -> [[1,6],[8,10],[15,18]]',
      keyIdea: 'Sort by start time ascending. Compare each interval’s start with `merged.at(-1)[1]` and extend the end if overlapping.',
      concepts: ['Sorting', 'Interval scheduling', 'O(n log n)'],
      starter: `function mergeIntervals(intervals) {
  // your code here
}
test("Merges overlaps", mergeIntervals([[1,3],[2,6],[8,10],[15,18]]), [[1,6],[8,10],[15,18]]);
test("Touching intervals", mergeIntervals([[1,4],[4,5]]), [[1,5]]);`
    },
    {
      id: 'd5', num: 5, categoryId: 'd_arrays', title: 'Subarray Sum Equals K (Prefix Sum Map)', difficulty: 'Medium',
      prompt: 'Return the total count of contiguous subarrays whose elements sum to k (array can include negative numbers and zero).',
      example: 'subarraySum([1, 1, 1], 2) -> 2',
      keyIdea: 'Keep a frequency Map of prefix sums initialized with `{ 0: 1 }`. At prefix sum `s`, add `counts.get(s - k) || 0` to answer.',
      concepts: ['Prefix sums', 'Hash Map', 'Negative elements'],
      starter: `function subarraySum(nums, k) {
  // your code here
}
test("Positive sums", subarraySum([1, 1, 1], 2), 2);
test("Includes zero & negatives", subarraySum([1, 2, 3, -3, 3], 3), 5);`
    },
    {
      id: 'd6', num: 6, categoryId: 'd_arrays', title: 'Rotate Array Right by K Steps', difficulty: 'Easy',
      prompt: 'Rotate array nums to the right by k steps in-place and return nums (handle k > nums.length).',
      example: 'rotateRight([1, 2, 3, 4, 5], 2) -> [4, 5, 1, 2, 3]',
      keyIdea: 'Three-reversal trick in O(n) time & O(1) space: reverse entire array, reverse [0..k-1], then reverse [k..n-1] after k %= n.',
      concepts: ['Array reversal trick', 'In-place algorithm', 'Modulo indexing'],
      starter: `function rotateRight(nums, k) {
  // your code here
}
test("Rotates by 2", rotateRight([1, 2, 3, 4, 5], 2), [4, 5, 1, 2, 3]);
test("Handles k > length", rotateRight([10, 20, 30], 4), [30, 10, 20]);`
    },

    // 02. Two Pointers & Window (d7 - d12)
    {
      id: 'd7', num: 7, categoryId: 'd_window', title: 'Best Time to Buy & Sell Stock', difficulty: 'Easy',
      prompt: 'Given prices[i] on day i, return the maximum profit from one buy followed later by one sell (0 if no profit is possible).',
      example: 'maxProfit([7, 1, 5, 3, 6, 4]) -> 5',
      keyIdea: 'Track the lowest price seen so far (`minPrice`) and update `best = Math.max(best, price - minPrice)`.',
      concepts: ['One-pass greedy', 'Running minimum', 'O(n) time'],
      starter: `function maxProfit(prices) {
  // your code here
}
test("Finds max profit", maxProfit([7, 1, 5, 3, 6, 4]), 5);
test("Descending prices", maxProfit([7, 6, 4, 3, 1]), 0);`
    },
    {
      id: 'd8', num: 8, categoryId: 'd_window', title: 'Container With Most Water', difficulty: 'Medium',
      prompt: 'Given height array, pick two lines i < j forming a container with the x-axis holding maximum water: `(j - i) * Math.min(height[i], height[j])`.',
      example: 'maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]) -> 49',
      keyIdea: 'Start pointers at left=0 and right=n-1. Always advance the shorter height inward since moving the taller wall can never improve height.',
      concepts: ['Two pointers', 'Greedy shrinking', 'O(n) time'],
      starter: `function maxArea(height) {
  // your code here
}
test("Classic water container", maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49);
test("Small pair", maxArea([1, 1]), 1);`
    },
    {
      id: 'd9', num: 9, categoryId: 'd_window', title: '3Sum Unique Triplets', difficulty: 'Medium',
      prompt: 'Return all unique triplets [a, b, c] (sorted within each triplet and sorted lexicographically overall) such that a + b + c === 0.',
      example: 'threeSum([-1, 0, 1, 2, -1, -4]) -> [[-1, -1, 2], [-1, 0, 1]]',
      keyIdea: 'Sort ascending. Fix `i` (skipping duplicate nums[i]), then run two-pointer search [i+1 .. n-1] while skipping duplicate matches.',
      concepts: ['Sorting + Two pointers', 'Duplicate skipping', 'O(n²)'],
      starter: `function threeSum(nums) {
  // your code here
}
test("Unique zero-sum triplets", threeSum([-1, 0, 1, 2, -1, -4]), [[-1, -1, 2], [-1, 0, 1]]);
test("No triplets", threeSum([0, 1, 1]), []);`
    },
    {
      id: 'd10', num: 10, categoryId: 'd_window', title: 'Longest Substring Without Repeating Chars', difficulty: 'Medium',
      prompt: 'Given string s, find the length of the longest substring with all distinct characters.',
      example: 'lengthOfLongestSubstring("abcabcbb") -> 3',
      keyIdea: 'Slide a window [left..right] storing each character’s latest seen index in a Map; jump `left = Math.max(left, lastIdx + 1)` on repeat.',
      concepts: ['Sliding window', 'Last-seen Map', 'O(n) time'],
      starter: `function lengthOfLongestSubstring(s) {
  // your code here
}
test("Repeating pattern", lengthOfLongestSubstring("abcabcbb"), 3);
test("All identical", lengthOfLongestSubstring("bbbbb"), 1);
test("Middle substring", lengthOfLongestSubstring("pwwkew"), 3);`
    },
    {
      id: 'd11', num: 11, categoryId: 'd_window', title: 'Maximum Average Subarray of Length K', difficulty: 'Easy',
      prompt: 'Given array nums and window size k, return the maximum sum of any contiguous subarray of exact length k.',
      example: 'maxWindowSum([1, 12, -5, -6, 50, 3], 4) -> 51',
      keyIdea: 'Fixed-size sliding window: compute first k sum, then slide forward by adding `nums[i]` and subtracting `nums[i - k]`.',
      concepts: ['Fixed sliding window', 'Incremental sum', 'O(n) time'],
      starter: `function maxWindowSum(nums, k) {
  // your code here
}
test("Finds max k-window sum", maxWindowSum([1, 12, -5, -6, 50, 3], 4), 51);
test("k = 1", maxWindowSum([-5, -2, -9], 1), -2);`
    },
    {
      id: 'd12', num: 12, categoryId: 'd_window', title: 'Move Zeroes In-Place Preserving Order', difficulty: 'Easy',
      prompt: 'Move all 0s in nums to the end in-place while maintaining the relative order of non-zero elements, and return nums.',
      example: 'moveZeroes([0, 1, 0, 3, 12]) -> [1, 3, 12, 0, 0]',
      keyIdea: 'Slow-fast writer pointer: copy every non-zero element to `nums[write++]`, then fill remaining indices up to `nums.length` with 0.',
      concepts: ['Read/Write pointers', 'In-place partition', 'O(n) time'],
      starter: `function moveZeroes(nums) {
  // your code here
}
test("Shifts zeroes cleanly", moveZeroes([0, 1, 0, 3, 12]), [1, 3, 12, 0, 0]);`
    },

    // 03. Hashing & Frequency Maps (d13 - d17)
    {
      id: 'd13', num: 13, categoryId: 'd_hashing', title: 'Valid Anagram Check', difficulty: 'Easy',
      prompt: 'Return true if string t is an anagram of string s (same character frequencies), false otherwise.',
      example: 'isAnagram("anagram", "nagaram") -> true',
      keyIdea: 'If lengths differ return false; count +1 for s chars and -1 for t chars in one Map/array, checking no count goes negative.',
      concepts: ['Frequency counting', 'O(n) time', 'Hash Map'],
      starter: `function isAnagram(s, t) {
  // your code here
}
test("True anagram", isAnagram("anagram", "nagaram"), true);
test("Different counts", isAnagram("rat", "car"), false);`
    },
    {
      id: 'd14', num: 14, categoryId: 'd_hashing', title: 'Group Anagrams Together', difficulty: 'Medium',
      prompt: 'Group strings into buckets of anagrams. Return an array of groups (sort strings alphabetically inside each group and sort groups by first element for deterministic testing).',
      example: 'groupAnagrams(["eat","tea","tan","ate","nat","bat"])',
      keyIdea: 'Canonical key for each word can be its sorted characters (`word.split("").sort().join("")`) or 26-letter frequency signature.',
      concepts: ['Canonical signatures', 'Hash Map grouping', 'String keys'],
      starter: `function groupAnagrams(strs) {
  // your code here
}
const res = groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
  .map(g => [...g].sort())
  .sort((a, b) => a[0].localeCompare(b[0]));
test("Groups anagram buckets", res, [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]]);`
    },
    {
      id: 'd15', num: 15, categoryId: 'd_hashing', title: 'Top K Frequent Elements (Bucket Sort)', difficulty: 'Medium',
      prompt: 'Given integer array nums and k, return the k most frequent elements (sorted descending by frequency, ties ascending). Solve cleanly in O(n) via bucket sort or heap.',
      example: 'topKFrequent([1, 1, 1, 2, 2, 3], 2) -> [1, 2]',
      keyIdea: 'Count frequencies in a Map, place numbers into buckets indexed by frequency [0..n], and scan buckets top-down.',
      concepts: ['Bucket sort', 'Frequency Map', 'O(n) Top-K'],
      starter: `function topKFrequent(nums, k) {
  // your code here
}
test("Top 2 frequent", topKFrequent([1, 1, 1, 2, 2, 3], 2), [1, 2]);
test("Single element", topKFrequent([7], 1), [7]);`
    },
    {
      id: 'd16', num: 16, categoryId: 'd_hashing', title: 'Longest Consecutive Sequence (O(n))', difficulty: 'Medium',
      prompt: 'Given unsorted integers nums, return the length of the longest sequence of consecutive integers (e.g. [1,2,3,4]) in O(n) time without full sorting.',
      example: 'longestConsecutive([100, 4, 200, 1, 3, 2]) -> 4',
      keyIdea: 'Put all numbers in a Set. Only start counting forward from `n` when `!set.has(n - 1)` (sequence starts)!',
      concepts: ['Hash Set', 'Sequence roots', 'Amortized O(n)'],
      starter: `function longestConsecutive(nums) {
  // your code here
}
test("Unordered array", longestConsecutive([100, 4, 200, 1, 3, 2]), 4);
test("Duplicates included", longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9);
test("Empty input", longestConsecutive([]), 0);`
    },
    {
      id: 'd17', num: 17, categoryId: 'd_hashing', title: 'Isomorphic Strings Check', difficulty: 'Easy',
      prompt: 'Two strings s and t are isomorphic if characters in s can be mapped 1-to-1 (bijection) to characters in t while preserving order.',
      example: 'isIsomorphic("egg", "add") -> true\nisIsomorphic("foo", "bar") -> false',
      keyIdea: 'Track both directions (s->t and t->s Maps) so two different source letters never collide onto the same target letter.',
      concepts: ['Bijection', 'Two-way Hash Map', 'String mapping'],
      starter: `function isIsomorphic(s, t) {
  // your code here
}
test("Valid bijection", isIsomorphic("paper", "title"), true);
test("Many-to-one invalid", isIsomorphic("ab", "aa"), false);`
    },

    // 04. Stacks & Queues (d18 - d23)
    {
      id: 'd18', num: 18, categoryId: 'd_stacks', title: 'Valid Parentheses Matcher', difficulty: 'Easy',
      prompt: 'Given a string of brackets ()[]{}, return true if every opening bracket closes in valid LIFO nesting order.',
      example: 'isValidBrackets("({[]})") -> true\nisValidBrackets("([)]") -> false',
      keyIdea: 'Push expected closing brackets onto a stack when seeing opening brackets; on closing brackets pop and check equality.',
      concepts: ['Stack', 'LIFO', 'Bracket matching'],
      starter: `function isValidBrackets(s) {
  // your code here
}
test("Nested brackets", isValidBrackets("({[]})"), true);
test("Crossed brackets", isValidBrackets("([)]"), false);
test("Unclosed", isValidBrackets("("), false);`
    },
    {
      id: 'd19', num: 19, categoryId: 'd_stacks', title: 'MinStack in O(1) Time', difficulty: 'Medium',
      prompt: 'Design class MinStack supporting push(val), pop(), top(), and getMin() all in strict O(1) time.',
      example: 'ms.push(-2); ms.push(0); ms.push(-3); ms.getMin() -> -3; ms.pop(); ms.getMin() -> -2',
      keyIdea: 'Store pairs `[val, minSoFar]` or maintain an auxiliary monotonic min-stack alongside the main stack.',
      concepts: ['Stack design', 'O(1) getMin', 'Auxiliary tracking'],
      starter: `class MinStack {
  // your code here
}
const ms = new MinStack();
ms.push(-2); ms.push(0); ms.push(-3);
test("Min is -3", ms.getMin(), -3);
ms.pop();
test("Top is 0 & Min is -2", [ms.top(), ms.getMin()], [0, -2]);`
    },
    {
      id: 'd20', num: 20, categoryId: 'd_stacks', title: 'Daily Temperatures (Monotonic Stack)', difficulty: 'Medium',
      prompt: 'Given daily temperatures, return an array answer where answer[i] is how many days you must wait after day i for a warmer temperature (0 if none).',
      example: 'dailyTemperatures([73,74,75,71,69,72,76,73]) -> [1,1,4,2,1,1,0,0]',
      keyIdea: 'Keep indices on a decreasing monotonic stack; when today’s temp exceeds `temps[stackTop]`, pop and record `i - prevIdx`.',
      concepts: ['Monotonic decreasing stack', 'Next Greater Element', 'O(n)'],
      starter: `function dailyTemperatures(temps) {
  // your code here
}
test("Waits for warmer days", dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0]);`
    },
    {
      id: 'd21', num: 21, categoryId: 'd_stacks', title: 'Evaluate Reverse Polish Notation', difficulty: 'Medium',
      prompt: 'Evaluate an arithmetic expression in Reverse Polish Notation tokens (operators +, -, *, / where division truncates toward zero via Math.trunc).',
      example: 'evalRPN(["2", "1", "+", "3", "*"]) -> 9',
      keyIdea: 'Push numbers onto a stack; on an operator, pop `b` then `a` (order matters for `-` and `/`!) and push `a op b`.',
      concepts: ['Postfix evaluation', 'Expression stack', 'Math.trunc'],
      starter: `function evalRPN(tokens) {
  // your code here
}
test("Postfix arithmetic", evalRPN(["4", "13", "5", "/", "+"]), 6);
test("Handles negative truncation", evalRPN(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]), 22);`
    },
    {
      id: 'd22', num: 22, categoryId: 'd_stacks', title: 'Implement Queue Using Two Stacks', difficulty: 'Easy',
      prompt: 'Implement FIFO MyQueue using only two LIFO stacks (arrays with .push/.pop): enqueue(x), dequeue(), peek(), and empty(). Amortized O(1)!',
      example: 'q.enqueue(1); q.enqueue(2); q.dequeue() -> 1',
      keyIdea: 'Push to `inStack`; when popping/peeking and `outStack` is empty, pour all elements from `inStack` into `outStack` once.',
      concepts: ['Amortized O(1)', 'Two-stack queue', 'FIFO from LIFO'],
      starter: `class MyQueue {
  // your code here
}
const q = new MyQueue();
q.enqueue("a"); q.enqueue("b");
test("Peek & dequeue FIFO", [q.peek(), q.dequeue(), q.dequeue(), q.empty()], ["a", "a", "b", true]);`
    },
    {
      id: 'd23', num: 23, categoryId: 'd_stacks', title: 'Sliding Window Maximum (Monotonic Deque)', difficulty: 'Hard',
      prompt: 'Given nums and window size k, return an array of the maximum value in each sliding window of size k in O(n) time.',
      example: 'maxSlidingWindow([1,3,-1,-3,5,3,6,7], 3) -> [3,3,5,5,6,7]',
      keyIdea: 'Keep indices in a decreasing monotonic deque: expire front index `< i - k + 1`, pop back indices smaller than `nums[i]`, push `i`.',
      concepts: ['Monotonic deque', 'Sliding window', 'O(n) time'],
      starter: `function maxSlidingWindow(nums, k) {
  // your code here
}
test("Window size 3", maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3), [3, 3, 5, 5, 6, 7]);`
    },

    // 05. Linked Lists (d24 - d28)
    {
      id: 'd24', num: 24, categoryId: 'd_linked', title: 'Reverse a Singly Linked List', difficulty: 'Easy',
      prompt: 'Given a singly linked list head `{ val, next }`, reverse it iteratively in O(n) time & O(1) space and return the new head.',
      example: '1 -> 2 -> 3 -> null becomes 3 -> 2 -> 1 -> null',
      keyIdea: 'Maintain `prev = null` and `curr = head`. Save `next = curr.next`, flip `curr.next = prev`, advance `prev = curr; curr = next`.',
      concepts: ['Pointer reversal', 'O(1) space', 'Singly linked list'],
      starter: `function ListNode(val, next = null) { this.val = val; this.next = next; }
function toList(arr) { return arr.reduceRight((next, v) => new ListNode(v, next), null); }
function toArr(head) { const out = []; while (head) { out.push(head.val); head = head.next; } return out; }

function reverseList(head) {
  // your code here
}
test("Reverses 4 nodes", toArr(reverseList(toList([1, 2, 3, 4]))), [4, 3, 2, 1]);
test("Handles empty", toArr(reverseList(null)), []);`
    },
    {
      id: 'd25', num: 25, categoryId: 'd_linked', title: 'Merge Two Sorted Linked Lists', difficulty: 'Easy',
      prompt: 'Merge two sorted singly linked lists l1 and l2 into one sorted linked list by splicing existing nodes and return the merged head.',
      example: '[1, 2, 4] + [1, 3, 4] -> [1, 1, 2, 3, 4, 4]',
      keyIdea: 'Create a dummy sentinel node so attaching the head node uses the exact same loop logic as middle nodes.',
      concepts: ['Dummy sentinel node', 'Sorted merge', 'O(n + m)'],
      starter: `function ListNode(val, next = null) { this.val = val; this.next = next; }
function toList(arr) { return arr.reduceRight((next, v) => new ListNode(v, next), null); }
function toArr(head) { const out = []; while (head) { out.push(head.val); head = head.next; } return out; }

function mergeTwoLists(l1, l2) {
  // your code here
}
test("Merges sorted lists", toArr(mergeTwoLists(toList([1, 2, 4]), toList([1, 3, 4]))), [1, 1, 2, 3, 4, 4]);`
    },
    {
      id: 'd26', num: 26, categoryId: 'd_linked', title: 'Linked List Cycle Detection (Floyd)', difficulty: 'Easy',
      prompt: 'Determine if a linked list contains a cycle using O(1) extra space (Floyd’s Tortoise and Hare algorithm).',
      example: 'Node 3 points back to Node 1 -> true',
      keyIdea: 'Advance `slow = slow.next` and `fast = fast.next.next`. If they meet (`slow === fast`), a cycle exists; if `fast` reaches null, no cycle.',
      concepts: ['Fast & slow pointers', 'Cycle detection', 'O(1) space'],
      starter: `function ListNode(val, next = null) { this.val = val; this.next = next; }

function hasCycle(head) {
  // your code here
}
const n1 = new ListNode(1), n2 = new ListNode(2), n3 = new ListNode(3);
n1.next = n2; n2.next = n3; n3.next = n2;
test("Detects cycle", hasCycle(n1), true);
test("No cycle", hasCycle(new ListNode(1, new ListNode(2))), false);`
    },
    {
      id: 'd27', num: 27, categoryId: 'd_linked', title: 'Remove Nth Node From End of List', difficulty: 'Medium',
      prompt: 'Given head and n (1-indexed from end), remove the nth node from the end in ONE pass and return the updated head.',
      example: 'removeNthFromEnd([1,2,3,4,5], 2) -> [1,2,3,5]',
      keyIdea: 'Use a dummy node before head. Advance `fast` by `n` steps ahead of `slow`, then move both until `fast.next === null`.',
      concepts: ['Two-pointer gap', 'One pass', 'Dummy sentinel'],
      starter: `function ListNode(val, next = null) { this.val = val; this.next = next; }
function toList(arr) { return arr.reduceRight((next, v) => new ListNode(v, next), null); }
function toArr(head) { const out = []; while (head) { out.push(head.val); head = head.next; } return out; }

function removeNthFromEnd(head, n) {
  // your code here
}
test("Removes middle node", toArr(removeNthFromEnd(toList([1, 2, 3, 4, 5]), 2)), [1, 2, 3, 5]);
test("Removes head node", toArr(removeNthFromEnd(toList([1]), 1)), []);`
    },
    {
      id: 'd28', num: 28, categoryId: 'd_linked', title: 'Find Middle Node of Linked List', difficulty: 'Easy',
      prompt: 'Return the middle node of a linked list (for even length, return the second middle node).',
      example: '[1,2,3,4,5] -> 3\n[1,2,3,4] -> 3',
      keyIdea: 'While `fast && fast.next`, move `slow = slow.next` and `fast = fast.next.next`. When loop ends, `slow` sits right on the middle node.',
      concepts: ['Tortoise & hare', 'Single pass', 'Even/odd handling'],
      starter: `function ListNode(val, next = null) { this.val = val; this.next = next; }
function toList(arr) { return arr.reduceRight((next, v) => new ListNode(v, next), null); }

function middleNode(head) {
  // your code here
}
test("Odd length middle", middleNode(toList([1, 2, 3, 4, 5])).val, 3);
test("Even length 2nd middle", middleNode(toList([1, 2, 3, 4])).val, 3);`
    },

    // 06. Binary Search & Sorting (d29 - d33)
    {
      id: 'd29', num: 29, categoryId: 'd_bsearch', title: 'Classic Binary Search (Iterative)', difficulty: 'Easy',
      prompt: 'Given sorted ascending array nums and target, return index of target in O(log n) time or -1 if absent.',
      example: 'binarySearch([-1, 0, 3, 5, 9, 12], 9) -> 4',
      keyIdea: 'Compute `mid = lo + ((hi - lo) >> 1)` (avoids overflow!) and shrink `[lo..hi]` strictly each iteration.',
      concepts: ['Binary search', 'O(log n)', 'Loop invariants'],
      starter: `function binarySearch(nums, target) {
  // your code here
}
test("Finds target", binarySearch([-1, 0, 3, 5, 9, 12], 9), 4);
test("Missing target", binarySearch([-1, 0, 3, 5, 9, 12], 2), -1);`
    },
    {
      id: 'd30', num: 30, categoryId: 'd_bsearch', title: 'First & Last Position (Lower/Upper Bound)', difficulty: 'Medium',
      prompt: 'Given sorted array nums with duplicates and target, return [firstIndex, lastIndex] in O(log n), or [-1, -1] if missing.',
      example: 'searchRange([5, 7, 7, 8, 8, 10], 8) -> [3, 4]',
      keyIdea: 'Run binary search twice: once biasing right boundary (`hi = mid - 1` on match) for first index, once biasing left (`lo = mid + 1`) for last index.',
      concepts: ['Lower bound', 'Upper bound', 'Duplicate binary search'],
      starter: `function searchRange(nums, target) {
  // your code here
}
test("Finds bounds", searchRange([5, 7, 7, 8, 8, 10], 8), [3, 4]);
test("Absent target", searchRange([5, 7, 7], 6), [-1, -1]);`
    },
    {
      id: 'd31', num: 31, categoryId: 'd_bsearch', title: 'Search in Rotated Sorted Array', difficulty: 'Medium',
      prompt: 'An ascending array with distinct elements was rotated at an unknown pivot. Find target in O(log n) time, or return -1.',
      example: 'searchRotated([4, 5, 6, 7, 0, 1, 2], 0) -> 4',
      keyIdea: 'At every `mid`, AT LEAST ONE half (`[lo..mid]` or `[mid..hi]`) is normally sorted! Check which half is sorted and whether target lies inside it.',
      concepts: ['Modified binary search', 'Pivot array', 'O(log n)'],
      starter: `function searchRotated(nums, target) {
  // your code here
}
test("Finds in right half", searchRotated([4, 5, 6, 7, 0, 1, 2], 0), 4);
test("Not present", searchRotated([4, 5, 6, 7, 0, 1, 2], 3), -1);`
    },
    {
      id: 'd32', num: 32, categoryId: 'd_bsearch', title: 'Binary Search on Answer (Koko Bananas)', difficulty: 'Medium',
      prompt: 'Given piles of bananas and `h` hours, find minimum integer eating speed `k` per hour so all piles finish within `h` hours (`Math.ceil(pile / k)` per pile).',
      example: 'minEatingSpeed([3, 6, 7, 11], 8) -> 4',
      keyIdea: 'Answer speed lies monotonically in `[1, Math.max(...piles)]`. Binary search for the smallest speed `mid` whose total hours <= `h`.',
      concepts: ['Parametric search', 'Monotonic predicate', 'O(n log M)'],
      starter: `function minEatingSpeed(piles, h) {
  // your code here
}
test("Minimum valid speed", minEatingSpeed([3, 6, 7, 11], 8), 4);
test("Tight deadline", minEatingSpeed([30, 11, 23, 4, 20], 5), 30);`
    },
    {
      id: 'd33', num: 33, categoryId: 'd_bsearch', title: 'Implement Merge Sort from Scratch', difficulty: 'Medium',
      prompt: 'Write stable mergeSort(nums) returning a new sorted ascending array in O(n log n) time WITHOUT calling Array.prototype.sort().',
      example: 'mergeSort([5, 2, 9, 1, 5]) -> [1, 2, 5, 5, 9]',
      keyIdea: 'Recursively split array in halves at `Math.floor(len / 2)` until length <= 1, then merge two sorted halves with two pointers.',
      concepts: ['Divide & Conquer', 'Stable sort', 'O(n log n)'],
      starter: `function mergeSort(nums) {
  // your code here
}
test("Sorts unsorted array", mergeSort([5, 2, 9, 1, 5, 6]), [1, 2, 5, 5, 6, 9]);
test("Handles empty & single", [mergeSort([]), mergeSort([4])], [[], [4]]);`
    },

    // 07. Trees, Graphs & Tries (d34 - d39)
    {
      id: 'd34', num: 34, categoryId: 'd_trees_graphs', title: 'Binary Tree Level Order Traversal (BFS)', difficulty: 'Medium',
      prompt: 'Given binary tree root `{ val, left, right }`, return level-by-level node values as a 2D array using BFS.',
      example: 'Tree [3, [9], [20, [15], [7]]] -> [[3], [9, 20], [15, 7]]',
      keyIdea: 'Use a queue initialized with `[root]`. Each outer step freezes `levelSize = queue.length` and processes exactly that many nodes for the current level.',
      concepts: ['BFS', 'Queue', 'Level-order traversal'],
      starter: `function TreeNode(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }

function levelOrder(root) {
  // your code here
}
const tree = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));
test("Level order BFS", levelOrder(tree), [[3], [9, 20], [15, 7]]);
test("Empty tree", levelOrder(null), []);`
    },
    {
      id: 'd35', num: 35, categoryId: 'd_trees_graphs', title: 'Validate Binary Search Tree (BST)', difficulty: 'Medium',
      prompt: 'Return true if binary tree root is a valid strict BST (every left descendant < node.val and every right descendant > node.val).',
      example: '[2, 1, 3] -> true\n[5, 1, [4, 3, 6]] -> false',
      keyIdea: 'Checking only `left.val < node.val < right.val` fails! Pass valid `(min, max)` bounds down recursion: `(-Infinity, +Infinity)`.',
      concepts: ['BST invariant', 'DFS bounds', 'Recursion'],
      starter: `function TreeNode(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }

function isValidBST(root) {
  // your code here
}
const valid = new TreeNode(2, new TreeNode(1), new TreeNode(3));
const invalid = new TreeNode(5, new TreeNode(1), new TreeNode(4, new TreeNode(3), new TreeNode(6)));
test("Valid BST", isValidBST(valid), true);
test("Subtree violates ancestor bound", isValidBST(invalid), false);`
    },
    {
      id: 'd36', num: 36, categoryId: 'd_trees_graphs', title: 'Lowest Common Ancestor in Binary Tree', difficulty: 'Medium',
      prompt: 'Given binary tree root and two target values pVal, qVal present in the tree, return the value of their Lowest Common Ancestor node.',
      example: 'LCA of 5 and 1 under 3 is 3; LCA of 5 and 4 under 5 is 5',
      keyIdea: 'Post-order DFS: if node matches pVal or qVal return it; recurse left & right. First node where BOTH left and right return non-null is the LCA!',
      concepts: ['Post-order DFS', 'LCA', 'Tree recursion'],
      starter: `function TreeNode(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }

function lowestCommonAncestor(root, pVal, qVal) {
  // your code here (return the node.val or null)
}
const t = new TreeNode(3,
  new TreeNode(5, new TreeNode(6), new TreeNode(2, new TreeNode(7), new TreeNode(4))),
  new TreeNode(1)
);
test("Split at root", lowestCommonAncestor(t, 5, 1), 3);
test("Ancestor is itself", lowestCommonAncestor(t, 5, 4), 5);`
    },
    {
      id: 'd37', num: 37, categoryId: 'd_trees_graphs', title: 'Number of Islands (Grid DFS/BFS)', difficulty: 'Medium',
      prompt: 'Given a 2D grid of "1" (land) and "0" (water), count the number of disconnected islands (4-directional adjacency). Do not mutate caller’s grid if reused, or clone first.',
      example: 'numIslands([["1","1","0"],["1","1","0"],["0","0","1"]]) -> 2',
      keyIdea: 'Scan grid; whenever you hit unvisited "1", increment count and flood-fill its entire connected component via DFS/BFS.',
      concepts: ['Grid graph', 'Flood fill DFS/BFS', 'Connected components'],
      starter: `function numIslands(grid) {
  // your code here
}
const g1 = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
];
test("Counts 3 islands", numIslands(g1), 3);`
    },
    {
      id: 'd38', num: 38, categoryId: 'd_trees_graphs', title: 'Course Schedule (Topological Sort Cycle Check)', difficulty: 'Medium',
      prompt: 'There are numCourses labeled 0..n-1 and prerequisites [course, prereq]. Return true if all courses can be finished (DAG has no cycle).',
      example: 'canFinish(2, [[1,0],[0,1]]) -> false',
      keyIdea: 'Kahn’s BFS topological sort: compute `indegree` per node, enqueue 0-indegree nodes, pop & decrement neighbors, check `visited === numCourses`.',
      concepts: ['DAG', 'Kahn’s algorithm', 'Cycle detection'],
      starter: `function canFinish(numCourses, prerequisites) {
  // your code here
}
test("Valid DAG", canFinish(4, [[1,0],[2,0],[3,1],[3,2]]), true);
test("Cycle detected", canFinish(2, [[1,0],[0,1]]), false);`
    },
    {
      id: 'd39', num: 39, categoryId: 'd_trees_graphs', title: 'Implement Prefix Trie & MinHeap', difficulty: 'Hard',
      prompt: 'Implement class Trie with insert(word), search(word) (exact match), and startsWith(prefix) (prefix match).',
      example: 'trie.insert("apple"); trie.startsWith("app") -> true; trie.search("app") -> false',
      keyIdea: 'Each Trie node holds a character map (`children = {}`) and boolean `isEnd = false`. Walk character by character in O(word.length).',
      concepts: ['Trie (Prefix tree)', 'Autocomplete', 'Tree of maps'],
      starter: `class Trie {
  // your code here
}
const tr = new Trie();
tr.insert("apple");
test("Prefix exists, exact false", [tr.search("apple"), tr.search("app"), tr.startsWith("app")], [true, false, true]);
tr.insert("app");
test("Exact after inserting app", tr.search("app"), true);`
    },

    // 08. Backtracking & DP (d40 - d45)
    {
      id: 'd40', num: 40, categoryId: 'd_dp', title: 'Climbing Stairs (1D Dynamic Programming)', difficulty: 'Easy',
      prompt: 'You are climbing n steps (1 or 2 steps at a time). Return the number of distinct ways to reach the top.',
      example: 'climbStairs(3) -> 3 (1+1+1, 1+2, 2+1)',
      keyIdea: '`ways(n) = ways(n - 1) + ways(n - 2)`. Iterate bottom-up with two variables in O(n) time & O(1) space.',
      concepts: ['1D DP', 'Fibonacci recurrence', 'O(1) space'],
      starter: `function climbStairs(n) {
  // your code here
}
test("Base and n=5", [climbStairs(1), climbStairs(2), climbStairs(5)], [1, 2, 8]);`
    },
    {
      id: 'd41', num: 41, categoryId: 'd_dp', title: 'House Robber (Non-Adjacent Max Sum)', difficulty: 'Medium',
      prompt: 'Given non-negative integers nums representing money in houses along a street, find maximum money you can take without taking from two adjacent houses.',
      example: 'rob([2, 7, 9, 3, 1]) -> 12 (2 + 9 + 1)',
      keyIdea: 'At house i, either skip (`prev1`) or rob (`prev2 + nums[i]`): `next = Math.max(prev1, prev2 + nums[i])`.',
      concepts: ['DP state compression', 'Include/Exclude', 'O(n) time'],
      starter: `function rob(nums) {
  // your code here
}
test("Alternating houses", rob([2, 7, 9, 3, 1]), 12);
test("Skip middle pairs", rob([2, 1, 1, 2]), 4);`
    },
    {
      id: 'd42', num: 42, categoryId: 'd_dp', title: 'Coin Change (Minimum Coins)', difficulty: 'Medium',
      prompt: 'Given coin denominations and target amount, return the fewest coins needed to make up amount, or -1 if impossible (infinite supply per coin).',
      example: 'coinChange([1, 2, 5], 11) -> 3 (5 + 5 + 1)',
      keyIdea: 'Bottom-up DP array `dp[0..amount]` filled with `Infinity` and `dp[0] = 0`; for each `a`, `dp[a] = Math.min(dp[a], dp[a - coin] + 1)`.',
      concepts: ['Unbounded knapsack', 'Bottom-up DP', 'O(amount * coins)'],
      starter: `function coinChange(coins, amount) {
  // your code here
}
test("Makes 11 in 3 coins", coinChange([1, 2, 5], 11), 3);
test("Impossible amount", coinChange([2], 3), -1);
test("Zero amount", coinChange([1], 0), 0);`
    },
    {
      id: 'd43', num: 43, categoryId: 'd_dp', title: 'Longest Common Subsequence (2D DP)', difficulty: 'Medium',
      prompt: 'Given two strings text1 and text2, return the length of their longest common subsequence (characters in relative order, not necessarily contiguous).',
      example: 'longestCommonSubsequence("abcde", "ace") -> 3',
      keyIdea: 'If `text1[i] === text2[j]` -> `1 + dp[i+1][j+1]`; else `Math.max(dp[i+1][j], dp[i][j+1])`.',
      concepts: ['2D DP grid', 'Subsequence alignment', 'Diff algorithm'],
      starter: `function longestCommonSubsequence(text1, text2) {
  // your code here
}
test("Finds LCS 3", longestCommonSubsequence("abcde", "ace"), 3);
test("Disjoint strings", longestCommonSubsequence("abc", "def"), 0);`
    },
    {
      id: 'd44', num: 44, categoryId: 'd_dp', title: 'Generate All Subsets (Backtracking)', difficulty: 'Medium',
      prompt: 'Given array nums of unique integers, return all possible subsets (the power set) sorted cleanly.',
      example: 'subsets([1, 2]) -> [[], [1], [1, 2], [2]]',
      keyIdea: 'Backtrack with `dfs(index, path)`: either skip or push `nums[i]`, recurse `i + 1`, then `path.pop()`.',
      concepts: ['Backtracking', 'Decision tree', 'Power set O(n·2^n)'],
      starter: `function subsets(nums) {
  // your code here
}
const res = subsets([1, 2, 3]).map(a => [...a].sort((x, y) => x - y));
test("Has 2^3 = 8 subsets", res.length, 8);
test("Contains empty and full", res.some(x => x.length === 0) && res.some(x => x.length === 3), true);`
    },
    {
      id: 'd45', num: 45, categoryId: 'd_dp', title: 'Word Break Segmentation (DP)', difficulty: 'Medium',
      prompt: 'Given string s and wordDict array, return true if s can be segmented into a space-separated sequence of one or more dictionary words.',
      example: 'wordBreak("leetcode", ["leet", "code"]) -> true\nwordBreak("catsandog", ["cats","dog","sand","and","cat"]) -> false',
      keyIdea: 'Let `dp[i]` mean `s.slice(0, i)` is segmentable. `dp[0] = true`; `dp[i] = true` if any `j < i` has `dp[j]` true AND `dictSet.has(s.slice(j, i))`.',
      concepts: ['Prefix DP', 'Set lookup', 'Segmentation'],
      starter: `function wordBreak(s, wordDict) {
  // your code here
}
test("Valid split", wordBreak("applepenapple", ["apple", "pen"]), true);
test("Invalid split", wordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"]), false);`
    }
  ],

  cheatsheets: [
    {
      title: '1. Big-O Time Cheat Guide',
      note: 'Match input size n to target time complexity quickly.',
      code: `n <= 12    -> O(n!) Backtracking / Permutations
n <= 20    -> O(2^n) Subsets / Bitmask
n <= 10^3  -> O(n^2) 2D DP / Nested loops
n <= 10^5  -> O(n log n) Sorting / Heap / Binary Search
n <= 10^7  -> O(n) Two Pointers / Sliding Window / Hash Map`
    },
    {
      title: '2. Sliding Window & Two Pointers',
      note: 'Use when asked for contiguous subarrays/substrings or sorted pairs.',
      code: `let left = 0;
for (let right = 0; right < nums.length; right++) {
  // expand window with nums[right]
  while (windowInvalid()) {
    // shrink from left++
  }
}`
    },
    {
      title: '3. Monotonic Stack Pattern',
      note: 'Finds Next Greater / Smaller Element in O(n) single pass.',
      code: `const stack = []; // stores indices
for (let i = 0; i < arr.length; i++) {
  while (stack.length && arr[i] > arr[stack.at(-1)]) {
    const idx = stack.pop();
    ans[idx] = i - idx;
  }
  stack.push(i);
}`
    },
    {
      title: '4. Binary Search Template',
      note: 'Avoid overflow and infinite loops with inclusive bounds.',
      code: `let lo = 0, hi = arr.length - 1;
while (lo <= hi) {
  const mid = lo + ((hi - lo) >> 1);
  if (arr[mid] === target) return mid;
  arr[mid] < target ? (lo = mid + 1) : (hi = mid - 1);
}`
    },
    {
      title: '5. Tree DFS & Level BFS',
      note: 'DFS for paths/heights/BST validation; BFS for shortest path & levels.',
      code: `const q = root ? [root] : [];
while (q.length) {
  const size = q.length;
  for (let i = 0; i < size; i++) {
    const node = q.shift();
    if (node.left) q.push(node.left);
    if (node.right) q.push(node.right);
  }
}`
    },
    {
      title: '6. Backtracking Skeleton',
      note: 'Choose -> Explore -> Unchoose (pop).',
      code: `function backtrack(start, path) {
  res.push([...path]);
  for (let i = start; i < nums.length; i++) {
    path.push(nums[i]);
    backtrack(i + 1, path);
    path.pop();
  }
}`
    }
  ],

  quizzes: [
    {
      id: 'dq1', topic: 'Complexity',
      question: 'What is the time complexity of finding an element in a balanced Binary Search Tree of n nodes?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      answer: 1,
      explanation: 'Each comparison halves the remaining search subtree in a balanced BST, giving O(log n) height.'
    },
    {
      id: 'dq2', topic: 'Complexity',
      question: 'Why does `arr.shift()` inside a loop make a BFS over n nodes O(n²) instead of O(n)?',
      options: ['shift() sorts the array', 'Removing index 0 shifts every remaining element left by 1 in O(n)', 'V8 copies functions', 'shift() uses recursion'],
      answer: 1,
      explanation: 'Array.shift() is O(n). Using a head pointer index `front++` or a linked queue keeps BFS strictly O(n).'
    },
    {
      id: 'dq3', topic: 'Arrays & Hashing',
      question: 'Which data structure turns Two Sum from O(n²) brute force into O(n) single-pass?',
      options: ['Binary Heap', 'Hash Map (or Set)', 'Stack', 'Adjacency Matrix'],
      answer: 1,
      explanation: 'A Hash Map supports average O(1) lookup for the complement `target - nums[i]`.'
    },
    {
      id: 'dq4', topic: 'Arrays & Hashing',
      question: 'When can Prefix Sums + Hash Map solve "Subarray Sum Equals K" while Sliding Window CANNOT?',
      options: ['When array contains only positive numbers', 'When the array contains negative numbers', 'When k > 100', 'When the array is sorted'],
      answer: 1,
      explanation: 'Sliding Window relies on monotonic sum growth as the window expands; negative numbers break monotonicity, whereas prefix sums handle negatives in O(n).'
    },
    {
      id: 'dq5', topic: 'Stacks & Queues',
      question: 'Which pattern solves "Daily Temperatures" and "Next Greater Element" in O(n)?',
      options: ['Monotonic Stack', 'Binary Search', 'Union-Find', 'Bellman-Ford'],
      answer: 0,
      explanation: 'A monotonic decreasing stack pops all smaller waiting indices in amortized O(1) each when a larger value arrives.'
    },
    {
      id: 'dq6', topic: 'Stacks & Queues',
      question: 'What is the amortized time complexity of enqueue/dequeue in a Two-Stack Queue?',
      options: ['O(log n)', 'O(1)', 'O(n)', 'O(n log n)'],
      answer: 1,
      explanation: 'Every element is pushed and popped at most twice across its entire lifetime, making each operation amortized O(1).'
    },
    {
      id: 'dq7', topic: 'Linked Lists',
      question: 'How does Floyd’s algorithm detect a cycle in a linked list using O(1) space?',
      options: ['Stores visited nodes in a Set', 'Moves slow pointer by 1 and fast pointer by 2 until they meet or reach null', 'Reverses the list', 'Counts total nodes'],
      answer: 1,
      explanation: 'If a cycle exists, the fast pointer closes the gap by 1 node per step and is guaranteed to meet slow inside the cycle.'
    },
    {
      id: 'dq8', topic: 'Linked Lists',
      question: 'Why are dummy sentinel nodes commonly created before `head` in linked-list problems?',
      options: ['To save memory', 'To eliminate edge-case branching when deleting or inserting at head', 'To make lists doubly linked', 'To sort automatically'],
      answer: 1,
      explanation: 'A dummy node ensures `head` always has a `.next` predecessor, unifying head updates with interior node updates.'
    },
    {
      id: 'dq9', topic: 'Trees & Graphs',
      question: 'Which tree traversal visits BST nodes in ascending sorted order?',
      options: ['Pre-order (Root, Left, Right)', 'In-order (Left, Root, Right)', 'Post-order (Left, Right, Root)', 'Level-order (BFS)'],
      answer: 1,
      explanation: 'In-order visits smaller left subtree first, then root, then larger right subtree.'
    },
    {
      id: 'dq10', topic: 'Trees & Graphs',
      question: 'Which algorithm finds the shortest path (minimum edges) in an UNWEIGHTED graph?',
      options: ['DFS', 'BFS (Breadth-First Search)', 'Dijkstra with priority queue only', 'Kruskal’s MST'],
      answer: 1,
      explanation: 'BFS explores nodes in increasing hop distance layer by layer, guaranteeing the shortest unweighted path on first visit.'
    },
    {
      id: 'dq11', topic: 'Trees & Graphs',
      question: 'If Kahn’s topological sort finishes with fewer than `V` visited vertices, what does that prove?',
      options: ['Graph is disconnected', 'Graph contains at least one directed cycle', 'Graph has negative weights', 'Edges are undirected'],
      answer: 1,
      explanation: 'Nodes trapped in a cycle never drop to indegree 0, so fewer than V nodes are processed.'
    },
    {
      id: 'dq12', topic: 'Trees & Graphs',
      question: 'What is the time complexity to look up a prefix of length L inside a Trie storing N words?',
      options: ['O(N)', 'O(N log N)', 'O(L)', 'O(1)'],
      answer: 2,
      explanation: 'Trie lookup steps once per character of the query prefix (`L`), completely independent of how many words `N` exist!'
    },
    {
      id: 'dq13', topic: 'Dynamic Programming',
      question: 'What two properties qualify a problem for Dynamic Programming?',
      options: ['Sorted input & unique elements', 'Overlapping subproblems & optimal substructure', 'Tree structure & positive weights', 'Recursion & global state'],
      answer: 1,
      explanation: 'DP avoids recomputing overlapping subproblems by caching results built from optimal sub-solutions.'
    },
    {
      id: 'dq14', topic: 'Dynamic Programming',
      question: 'In Coin Change (minimum coins), why is the outer loop `amount` (or coin) evaluated bottom-up up to `amount`?',
      options: ['To reuse solutions for smaller sub-amounts already finalized', 'Greedy largest-coin always works', 'Coins must be prime', 'To avoid arrays'],
      answer: 0,
      explanation: 'Greedy fails on sets like coins=[1,3,4], amount=6 (greedy picks 4+1+1=3, DP finds 3+3=2).'
    },
    {
      id: 'dq15', topic: 'Binary Search',
      question: 'In Binary Search, why write `mid = lo + ((hi - lo) >> 1)` instead of `(lo + hi) / 2`?',
      options: ['It is slower', 'It avoids integer overflow when `lo + hi` is huge and ensures integer index without Math.floor', 'It skips duplicate checks', 'It works on unsorted arrays'],
      answer: 1,
      explanation: 'Computing offset `(hi - lo) >> 1` avoids sum overflow and always yields an integer mid index.'
    }
  ]
};
