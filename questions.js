window.JS_FUNDA_DATA = {
  scratchpadStarter: `// Free Scratchpad — write any JavaScript and press Ctrl+Enter (or Run Code)!

const skills = ["Closures", "Promises", "Arrays", "Prototypes"];
console.log("Practicing:", skills);

show("Filtered", skills.filter(s => s.length > 6));

console.table([
  { id: 1, topic: "Variables & Types", ready: true },
  { id: 2, topic: "Async & Event Loop", ready: true }
]);

test("2 + 2 equals 4", 2 + 2, 4);`,

  categories: [
    { id: 'foundations', title: '01. Foundations & Types', color: '#e2aa5b' },
    { id: 'strings', title: '02. Strings & Numbers', color: '#75c6c9' },
    { id: 'arrays', title: '03. Arrays & Iteration', color: '#9fd179' },
    { id: 'objects', title: '04. Objects & Prototypes', color: '#b2a3ef' },
    { id: 'closures', title: '05. Functions & Closures', color: '#e5888e' },
    { id: 'async', title: '06. Async & Event Loop', color: '#e2aa5b' },
    { id: 'es6', title: '07. ES6+ & Iterables', color: '#75c6c9' },
    { id: 'logic', title: '08. Logic & Classics', color: '#9fd179' }
  ],

  questions: [
    // 01. Foundations & Types (1 - 6)
    {
      id: 'q1',
      num: 1,
      categoryId: 'foundations',
      title: 'Swap Two Variables Without Temp',
      difficulty: 'Easy',
      prompt: 'Given two values a and b inside an array [a, b], return them swapped [b, a] without declaring a third temporary variable.',
      example: 'swap(10, 25) -> [25, 10]\nswap("js", "ts") -> ["ts", "js"]',
      keyIdea: 'Array destructuring [a, b] = [b, a] swaps any data type in one expression. For numbers only, arithmetic or XOR also works.',
      concepts: ['Destructuring assignment', 'In-place swap', 'Expression evaluation'],
      starter: `function swap(a, b) {
  // your code here (return [b, a] without a 3rd temp variable)
}
test("Swaps numbers", swap(10, 25), [25, 10]);
test("Swaps strings", swap("js", "ts"), ["ts", "js"]);`
    },
    {
      id: 'q2',
      num: 2,
      categoryId: 'foundations',
      title: 'Accurate Type Inspector',
      difficulty: 'Easy',
      prompt: 'typeof has famous quirks (typeof null === "object", typeof [] === "object"). Write getType(val) returning "null", "array", "date", "regexp", "map", "set", or the normal typeof.',
      example: 'getType(null) -> "null"\ngetType([1, 2]) -> "array"\ngetType(new Map()) -> "map"',
      keyIdea: 'Object.prototype.toString.call(val) returns "[object Type]" reliably for every built-in value, including null and primitives.',
      concepts: ['typeof quirks', 'Object.prototype.toString', 'Primitive vs Reference'],
      starter: `function getType(val) {
  // your code here
}
test("Detects null", getType(null), "null");
test("Detects array", getType([1, 2]), "array");
test("Detects NaN/number", getType(42), "number");`
    },
    {
      id: 'q3',
      num: 3,
      categoryId: 'foundations',
      title: 'Remove All Falsy Values',
      difficulty: 'Easy',
      prompt: 'Write compact(arr) that removes all falsy values (false, 0, -0, 0n, "", null, undefined, NaN) from an array without mutating the original.',
      example: 'compact([0, 1, false, 2, "", 3, null, NaN]) -> [1, 2, 3]',
      keyIdea: 'Passing the Boolean constructor directly into arr.filter(Boolean) converts each element using ToBoolean and keeps only truthy ones.',
      concepts: ['Truthy vs Falsy', 'Array.prototype.filter', 'Immutability'],
      starter: `function compact(arr) {
  // your code here
}
test("Filters falsy items", compact([0, 1, false, 2, "", 3, null, NaN]), [1, 2, 3]);`
    },
    {
      id: 'q4',
      num: 4,
      categoryId: 'foundations',
      title: 'Strict Equality vs Object.is',
      difficulty: 'Easy',
      prompt: 'Write sameValue(a, b) that behaves like Object.is without calling Object.is: NaN equals NaN, and +0 does NOT equal -0.',
      example: 'sameValue(NaN, NaN) -> true\nsameValue(+0, -0) -> false\nsameValue(5, 5) -> true',
      keyIdea: 'For 0, check 1 / a === 1 / b (since 1/+0 is Infinity and 1/-0 is -Infinity). For NaN, only NaN satisfies x !== x.',
      concepts: ['=== vs Object.is', 'Signed zero (+0 / -0)', 'NaN self-inequality'],
      starter: `function sameValue(a, b) {
  // your code here
}
test("NaN equals NaN", sameValue(NaN, NaN), true);
test("+0 !== -0", sameValue(+0, -0), false);
test("Normal numbers", sameValue(42, 42), true);`
    },
    {
      id: 'q5',
      num: 5,
      categoryId: 'foundations',
      title: 'Safe Integer Parser',
      difficulty: 'Medium',
      prompt: 'Write safeInt(input, fallback = 0) that parses numbers or numeric strings cleanly, rejecting booleans, empty strings, Infinity, and NaN.',
      example: 'safeInt("42") -> 42\nsafeInt("  ") -> 0\nsafeInt(true, -1) -> -1',
      keyIdea: 'Number("") and Number(true) coerce to 0 and 1! Guard typeof, trim whitespace, and verify Number.isSafeInteger().',
      concepts: ['Type coercion traps', 'Number.isSafeInteger', 'Defensive parsing'],
      starter: `function safeInt(input, fallback = 0) {
  // your code here
}
test("Parses string", safeInt("42"), 42);
test("Rejects blank string", safeInt("   ", -1), -1);
test("Rejects boolean", safeInt(true, -1), -1);`
    },
    {
      id: 'q6',
      num: 6,
      categoryId: 'foundations',
      title: 'Deep Clone Plain Values',
      difficulty: 'Medium',
      prompt: 'Implement deepClone(value) for primitives, arrays, Dates, and plain nested objects without using structuredClone or JSON.stringify.',
      example: 'const copy = deepClone({ a: 1, b: [2, { c: 3 }] });\ncopy.b[1].c = 99; // original stays 3',
      keyIdea: 'Recursively copy arrays and plain objects while returning primitives as-is. Handle Date instances with new Date(val.getTime()).',
      concepts: ['Reference vs Value', 'Recursion', 'Mutating nested state'],
      starter: `function deepClone(val) {
  // your code here
}
const orig = { a: 1, b: [2, { c: 3 }] };
const copy = deepClone(orig);
copy.b[1].c = 99;
test("Original unchanged", orig.b[1].c, 3);`
    },

    // 02. Strings & Numbers (7 - 13)
    {
      id: 'q7',
      num: 7,
      categoryId: 'strings',
      title: 'Reverse String (Unicode Safe)',
      difficulty: 'Easy',
      prompt: 'Reverse a string without mutating arrays improperly, and make sure emojis/surrogate pairs stay intact.',
      example: 'reverseStr("hello") -> "olleh"\nreverseStr("JS🚀") -> "🚀SJ"',
      keyIdea: 'Using [...str] spreads by Unicode code points instead of UTF-16 code units like str.split("") does.',
      concepts: ['Spread syntax on strings', 'UTF-16 surrogate pairs', 'Array reverse & join'],
      starter: `function reverseStr(str) {
  // your code here
}
test("ASCII string", reverseStr("hello"), "olleh");
test("Emoji safe", reverseStr("JS🚀"), "🚀SJ");`
    },
    {
      id: 'q8',
      num: 8,
      categoryId: 'strings',
      title: 'Alphanumeric Palindrome Check',
      difficulty: 'Easy',
      prompt: 'Return true if a string reads the same forward and backward after ignoring case, spaces, and punctuation.',
      example: 'isPalindrome("A man, a plan, a canal: Panama") -> true\nisPalindrome("race a car") -> false',
      keyIdea: 'Normalize with .toLowerCase().replace(/[^a-z0-9]/g, "") then use two pointers from left and right toward the center.',
      concepts: ['RegExp character classes', 'Two-pointer technique', 'String normalization'],
      starter: `function isPalindrome(str) {
  // your code here
}
test("Classic phrase", isPalindrome("A man, a plan, a canal: Panama"), true);
test("Non-palindrome", isPalindrome("race a car"), false);`
    },
    {
      id: 'q9',
      num: 9,
      categoryId: 'strings',
      title: 'Count Vowels & Consonants',
      difficulty: 'Easy',
      prompt: 'Given a string, return an object { vowels, consonants } counting English letters (case-insensitive) and ignoring spaces/digits/symbols.',
      example: 'countLetters("JavaScript 101") -> { vowels: 3, consonants: 7 }',
      keyIdea: 'Filter to /[a-z]/i characters first or check membership in a Set(["a","e","i","o","u"]).',
      concepts: ['Set lookups', 'Regex matching', 'Object accumulators'],
      starter: `function countLetters(str) {
  // your code here
}
test("Mixed string", countLetters("JavaScript 101"), { vowels: 3, consonants: 7 });`
    },
    {
      id: 'q10',
      num: 10,
      categoryId: 'strings',
      title: 'Title Case Sentence',
      difficulty: 'Easy',
      prompt: 'Convert a sentence with irregular spacing into Title Case where every word starts uppercase and the rest is lowercase.',
      example: 'titleCase("  hELLo   wORld js ") -> "Hello World Js"',
      keyIdea: 'Trim, split on /\\s+/, transform word[0].toUpperCase() + word.slice(1).toLowerCase(), and join with a single space.',
      concepts: ['String slicing', 'Whitespace regex', 'Array.prototype.map'],
      starter: `function titleCase(str) {
  // your code here
}
test("Irregular spacing", titleCase("  hELLo   wORld js "), "Hello World Js");`
    },
    {
      id: 'q11',
      num: 11,
      categoryId: 'strings',
      title: 'Valid Anagram Check',
      difficulty: 'Easy',
      prompt: 'Return true if string s1 and string s2 are anagrams of each other (ignoring spaces and case).',
      example: 'isAnagram("Listen", "Silent") -> true\nisAnagram("hello", "bello") -> false',
      keyIdea: 'Use a frequency map: increment counts for s1, decrement for s2, and ensure all counts reach zero in O(n) time.',
      concepts: ['Frequency counter pattern', 'O(n) vs O(n log n)', 'Character mapping'],
      starter: `function isAnagram(s1, s2) {
  // your code here
}
test("Listen / Silent", isAnagram("Listen", "Silent"), true);
test("Mismatch", isAnagram("hello", "bello"), false);`
    },
    {
      id: 'q12',
      num: 12,
      categoryId: 'strings',
      title: 'First Non-Repeating Character',
      difficulty: 'Medium',
      prompt: 'Find and return the first character in a string that appears only once. Return null if every character repeats.',
      example: 'firstUniqueChar("swiss") -> "w"\nfirstUniqueChar("aabb") -> null',
      keyIdea: 'Pass 1: build a Map of character counts (Map preserves insertion order!). Pass 2: return the first key with count === 1.',
      concepts: ['Map insertion order', 'Two-pass linear scan', 'Edge case null'],
      starter: `function firstUniqueChar(str) {
  // your code here
}
test("Finds w in swiss", firstUniqueChar("swiss"), "w");
test("Returns null", firstUniqueChar("aabb"), null);`
    },
    {
      id: 'q13',
      num: 13,
      categoryId: 'strings',
      title: 'Run-Length String Compression',
      difficulty: 'Medium',
      prompt: 'Compress consecutive repeated characters into char+count. Only return the compressed string if it is strictly shorter than the original.',
      example: 'compress("aaabbc") -> "a3b2c1" (Wait: same length 6 -> returns "aaabbc")\ncompress("aabcccccaaa") -> "a2b1c5a3"',
      keyIdea: 'Track current char and run count as you scan; flush on change and at the end, then compare lengths.',
      concepts: ['Run-length encoding', 'Loop boundary flush', 'String building'],
      starter: `function compress(str) {
  // your code here
}
test("Compresses when shorter", compress("aabcccccaaa"), "a2b1c5a3");
test("Keeps original if not shorter", compress("abc"), "abc");`
    },

    // 03. Arrays & Iteration (14 - 21)
    {
      id: 'q14',
      num: 14,
      categoryId: 'arrays',
      title: 'Find Second Largest Unique Number',
      difficulty: 'Easy',
      prompt: 'Return the second largest distinct number in an array in a single pass without sorting. Return null if fewer than 2 distinct numbers exist.',
      example: 'secondLargest([10, 5, 20, 20, 8]) -> 10\nsecondLargest([7, 7]) -> null',
      keyIdea: 'Maintain first = -Infinity and second = -Infinity; ignore duplicates equal to first before demoting.',
      concepts: ['Single-pass O(n)', 'Infinity sentinels', 'Duplicate handling'],
      starter: `function secondLargest(nums) {
  // your code here
}
test("Handles duplicate max", secondLargest([10, 5, 20, 20, 8]), 10);
test("All identical", secondLargest([7, 7]), null);`
    },
    {
      id: 'q15',
      num: 15,
      categoryId: 'arrays',
      title: 'Deduplicate While Preserving Order',
      difficulty: 'Easy',
      prompt: 'Remove duplicate primitive values from an array while keeping first-seen order. Bonus: deduplicate objects by a key selector.',
      example: 'unique([3, 1, 3, 2, 1]) -> [3, 1, 2]',
      keyIdea: '[...new Set(arr)] works for primitives. For objects by key, track seen keys inside a Set while filtering.',
      concepts: ['Set uniqueness', 'Order preservation', 'Key selector callback'],
      starter: `function unique(arr) {
  // your code here
}
test("Preserves first-seen order", unique([3, 1, 3, 2, 1]), [3, 1, 2]);`
    },
    {
      id: 'q16',
      num: 16,
      categoryId: 'arrays',
      title: 'Flatten Nested Array (Custom Depth)',
      difficulty: 'Medium',
      prompt: 'Implement flatten(arr, depth = Infinity) without calling Array.prototype.flat().',
      example: 'flatten([1, [2, [3, [4]]]], 2) -> [1, 2, 3, [4]]\nflatten([1, [2, [3]]]) -> [1, 2, 3]',
      keyIdea: 'Recursively reduce elements: if Array.isArray(item) && depth > 0, concat flatten(item, depth - 1); else push item.',
      concepts: ['Recursion with depth', 'Array.isArray', 'Stack vs Recursive flatten'],
      starter: `function flatten(arr, depth = Infinity) {
  // your code here
}
test("Depth 2", flatten([1, [2, [3, [4]]]], 2), [1, 2, 3, [4]]);
test("Deep flatten", flatten([1, [2, [3, [4]]]]), [1, 2, 3, 4]);`
    },
    {
      id: 'q17',
      num: 17,
      categoryId: 'arrays',
      title: 'Chunk Array into Groups',
      difficulty: 'Easy',
      prompt: 'Split an array into sub-arrays of length size. The final chunk may be smaller if items do not divide evenly.',
      example: 'chunk([1, 2, 3, 4, 5], 2) -> [[1, 2], [3, 4], [5]]',
      keyIdea: 'Step a loop index by size (i += size) and push arr.slice(i, i + size) on each iteration.',
      concepts: ['Array.prototype.slice', 'Stepped loop', 'Pagination logic'],
      starter: `function chunk(arr, size) {
  // your code here
}
test("Chunks of 2", chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);`
    },
    {
      id: 'q18',
      num: 18,
      categoryId: 'arrays',
      title: 'Array Intersection (Unique)',
      difficulty: 'Easy',
      prompt: 'Return a new array containing unique elements present in both arr1 and arr2.',
      example: 'intersect([1, 2, 2, 3], [2, 3, 4]) -> [2, 3]',
      keyIdea: 'Convert arr2 to a Set for O(1) lookup, then filter unique items from arr1 that exist in the Set.',
      concepts: ['Set.prototype.has', 'Time complexity O(n+m)', 'Set intersection'],
      starter: `function intersect(a, b) {
  // your code here
}
test("Common items", intersect([1, 2, 2, 3], [2, 3, 4]), [2, 3]);`
    },
    {
      id: 'q19',
      num: 19,
      categoryId: 'arrays',
      title: 'Rotate Array Right by K Steps',
      difficulty: 'Medium',
      prompt: 'Rotate an array to the right by k positions (handle k larger than arr.length cleanly).',
      example: 'rotate([1, 2, 3, 4, 5], 2) -> [4, 5, 1, 2, 3]\nrotate([1, 2], 5) -> [2, 1]',
      keyIdea: 'Normalize steps = k % arr.length. Slice the last steps elements and place them before the remaining prefix.',
      concepts: ['Modulo wrap-around', 'Slice & Spread', 'In-place triple-reverse'],
      starter: `function rotate(arr, k) {
  // your code here
}
test("Rotate by 2", rotate([1, 2, 3, 4, 5], 2), [4, 5, 1, 2, 3]);
test("k > length", rotate([1, 2], 5), [2, 1]);`
    },
    {
      id: 'q20',
      num: 20,
      categoryId: 'arrays',
      title: 'Implement groupBy(arr, fn)',
      difficulty: 'Medium',
      prompt: 'Group array items into an object keyed by the result of calling keyFn(item) (or property name string).',
      example: 'groupBy(["one", "two", "three"], s => s.length)\n-> { 3: ["one", "two"], 5: ["three"] }',
      keyIdea: 'Use reduce with an empty object {}; initialize acc[key] ??= [] before pushing the current item.',
      concepts: ['Array.prototype.reduce', 'Nullish assignment ??=', 'Higher-order functions'],
      starter: `function groupBy(arr, keyOrFn) {
  // your code here
}
test("Group by length", groupBy(["one", "two", "three"], s => s.length), {
  3: ["one", "two"],
  5: ["three"]
});`
    },
    {
      id: 'q21',
      num: 21,
      categoryId: 'arrays',
      title: 'Polyfill myMap & myReduce',
      difficulty: 'Medium',
      prompt: 'Write standalone myMap(arr, cb) and myReduce(arr, cb, initial) functions matching native Array.map and Array.reduce behavior.',
      example: 'myMap([1, 2, 3], x => x * 2) -> [2, 4, 6]\nmyReduce([1, 2, 3], (a, b) => a + b, 0) -> 6',
      keyIdea: 'Remember myReduce without an initial value uses arr[0] as accumulator and starts iterating from index 1 (throwing on empty array).',
      concepts: ['Callbacks (val, idx, arr)', 'Accumulator edge cases', 'Higher-order APIs'],
      starter: `function myMap(arr, cb) {
  // your code here
}
function myReduce(arr, cb, initial) {
  // your code here
}
test("myMap", myMap([1, 2, 3], x => x * 2), [2, 4, 6]);
test("myReduce", myReduce([1, 2, 3, 4], (a, b) => a + b, 0), 10);`
    },

    // 04. Objects & Prototypes (22 - 27)
    {
      id: 'q22',
      num: 22,
      categoryId: 'objects',
      title: 'Deep Equality (deepEqual)',
      difficulty: 'Medium',
      prompt: 'Write deepEqual(a, b) that compares primitives, nested arrays, and plain objects by value (ignoring key order).',
      example: 'deepEqual({ a: 1, b: [2, 3] }, { b: [2, 3], a: 1 }) -> true',
      keyIdea: 'Check === first; if both are non-null objects, compare Array.isArray match, Object.keys length, and recurse on every key.',
      concepts: ['Structural equality', 'Object.keys', 'Recursive comparison'],
      starter: `function deepEqual(a, b) {
  // your code here
}
test("Different key order", deepEqual({ a: 1, b: [2, 3] }, { b: [2, 3], a: 1 }), true);
test("Value mismatch", deepEqual({ a: 1 }, { a: 2 }), false);`
    },
    {
      id: 'q23',
      num: 23,
      categoryId: 'objects',
      title: 'Invert Object Keys & Values',
      difficulty: 'Easy',
      prompt: 'Swap an object’s keys and values. If multiple keys share a value, the latest key wins (or group into array as bonus).',
      example: 'invert({ a: "1", b: "2" }) -> { 1: "a", 2: "b" }',
      keyIdea: 'Object.entries(obj) gives [key, val] pairs; transform with Object.fromEntries(entries.map(([k, v]) => [v, k])).',
      concepts: ['Object.entries', 'Object.fromEntries', 'Key coercion to string'],
      starter: `function invert(obj) {
  // your code here
}
test("Swaps keys and values", invert({ a: "1", b: "2" }), { 1: "a", 2: "b" });`
    },
    {
      id: 'q24',
      num: 24,
      categoryId: 'objects',
      title: 'Pick & Omit Utility Functions',
      difficulty: 'Easy',
      prompt: 'Implement pick(obj, keys) returning a new object with only listed keys, and omit(obj, keys) excluding listed keys.',
      example: 'pick({ a: 1, b: 2, c: 3 }, ["a", "c"]) -> { a: 1, c: 3 }\nomit({ a: 1, b: 2, c: 3 }, ["b"]) -> { a: 1, c: 3 }',
      keyIdea: 'Check Object.prototype.hasOwnProperty (or Object.hasOwn) in pick so missing keys are not added as undefined.',
      concepts: ['Object.hasOwn', 'Immutable object transforms', 'Set membership'],
      starter: `function pick(obj, keys) {
  // your code here
}
function omit(obj, keys) {
  // your code here
}
test("pick", pick({ a: 1, b: 2, c: 3 }, ["a", "c"]), { a: 1, c: 3 });
test("omit", omit({ a: 1, b: 2, c: 3 }, ["b"]), { a: 1, c: 3 });`
    },
    {
      id: 'q25',
      num: 25,
      categoryId: 'objects',
      title: 'Safe Deep Path Getter',
      difficulty: 'Medium',
      prompt: 'Write get(obj, path, defaultValue) supporting dot paths like "user.profile.name" and array paths like ["user", "profile", "name"].',
      example: 'get({ user: { name: "Asha" } }, "user.name") -> "Asha"\nget({}, "a.b.c", "N/A") -> "N/A"',
      keyIdea: 'Normalize string paths via path.split(".") and walk step by step; stop early and return defaultValue when current is null/undefined.',
      concepts: ['Nullish coalescing', 'Path traversal', 'Optional chaining semantics'],
      starter: `function get(obj, path, defaultValue) {
  // your code here
}
const data = { user: { profile: { name: "Asha" } } };
test("Finds nested value", get(data, "user.profile.name"), "Asha");
test("Returns fallback", get(data, "user.age", 18), 18);`
    },
    {
      id: 'q26',
      num: 26,
      categoryId: 'objects',
      title: 'Deep Merge Objects',
      difficulty: 'Medium',
      prompt: 'Implement mergeDeep(target, source) so nested plain objects merge recursively instead of overwriting each other.',
      example: 'mergeDeep({ a: { x: 1 }, b: 2 }, { a: { y: 2 }, c: 3 })\n-> { a: { x: 1, y: 2 }, b: 2, c: 3 }',
      keyIdea: 'Only recurse when both target[k] and source[k] are plain objects (not null, not arrays); otherwise source[k] replaces.',
      concepts: ['Plain object check', 'Recursive merging', 'Immutability'],
      starter: `function mergeDeep(target, source) {
  // your code here
}
test("Merges nested keys", mergeDeep({ a: { x: 1 }, b: 2 }, { a: { y: 2 }, c: 3 }), {
  a: { x: 1, y: 2 },
  b: 2,
  c: 3
});`
    },
    {
      id: 'q27',
      num: 27,
      categoryId: 'objects',
      title: 'Simulate the `new` Operator',
      difficulty: 'Hard',
      prompt: 'Write myNew(Constructor, ...args) that creates a fresh object linked to Constructor.prototype, invokes Constructor with it, and returns the object.',
      example: 'function Person(name) { this.name = name; }\nconst p = myNew(Person, "Dev"); // p instanceof Person === true',
      keyIdea: '1) const obj = Object.create(Constructor.prototype). 2) const res = Constructor.apply(obj, args). 3) Return res if it is an object/function, else obj.',
      concepts: ['Prototype chain', 'Object.create', 'Constructor return rules'],
      starter: `function myNew(Constructor, ...args) {
  // your code here
}
function User(name) { this.name = name; }
const u = myNew(User, "Kiran");
test("Sets property", u.name, "Kiran");
test("Links prototype", u instanceof User, true);`
    },

    // 05. Functions & Closures (28 - 34)
    {
      id: 'q28',
      num: 28,
      categoryId: 'closures',
      title: 'Private Counter with Closure',
      difficulty: 'Easy',
      prompt: 'Write createCounter(start = 0) returning { inc, dec, reset, value } where the internal count cannot be mutated directly from outside.',
      example: 'const c = createCounter(5);\nc.inc(); c.inc(); c.dec(); // c.value() === 6',
      keyIdea: 'Local variables inside createCounter stay alive in the lexical environment of the returned methods even after createCounter returns.',
      concepts: ['Lexical scope', 'Closures', 'Encapsulation'],
      starter: `function createCounter(start = 0) {
  // your code here
}
const c = createCounter(5);
c.inc(); c.inc(); c.dec();
test("Counter value", c.value(), 6);
c.reset();
test("Counter reset", c.value(), 5);`
    },
    {
      id: 'q29',
      num: 29,
      categoryId: 'closures',
      title: 'Implement once(fn)',
      difficulty: 'Easy',
      prompt: 'Create once(fn) so fn runs at most one time. Any subsequent calls return the cached result of the first invocation.',
      example: 'const init = once((x) => x * 2);\ninit(5) -> 10\ninit(99) -> 10',
      keyIdea: 'Keep boolean called = false and cachedResult in closure; preserve `this` context using fn.apply(this, args).',
      concepts: ['Closures', 'this forwarding (.apply)', 'Idempotency'],
      starter: `function once(fn) {
  // your code here
}
let calls = 0;
const init = once((x) => { calls++; return x * 2; });
test("First call", init(5), 10);
test("Second call cached", init(99), 10);
test("Called once", calls, 1);`
    },
    {
      id: 'q30',
      num: 30,
      categoryId: 'closures',
      title: 'Memoize Expensive Function',
      difficulty: 'Medium',
      prompt: 'Implement memoize(fn) that caches return values by arguments so repeated calls with identical args skip recomputing.',
      example: 'const fastFib = memoize((n) => n < 2 ? n : fastFib(n - 1) + fastFib(n - 2));',
      keyIdea: 'Use a Map keyed by JSON.stringify(args) (or nested Maps for reference args). Watch out for caching undefined results via cache.has(key)!',
      concepts: ['Map.has vs truthiness', 'Caching / DP', 'Cache key serialization'],
      starter: `function memoize(fn) {
  // your code here
}
let runs = 0;
const square = memoize((n) => { runs++; return n * n; });
test("Computes 6*6", square(6), 36);
test("Uses cache", square(6), 36);
test("Ran only once", runs, 1);`
    },
    {
      id: 'q31',
      num: 31,
      categoryId: 'closures',
      title: 'Function Currying (curry)',
      difficulty: 'Medium',
      prompt: 'Transform a multi-argument function fn(a, b, c) into curried form so sum(1)(2)(3), sum(1, 2)(3), and sum(1, 2, 3) all work.',
      example: 'const add3 = curry((a, b, c) => a + b + c);\nadd3(1)(2)(3) -> 6\nadd3(1, 2)(3) -> 6',
      keyIdea: 'Compare args.length >= fn.length (arity). If enough args collected, invoke fn(...args); otherwise return (...next) => curried(...args, ...next).',
      concepts: ['Function.length arity', 'Partial application', 'Recursive closure'],
      starter: `function curry(fn) {
  // your code here
}
const add3 = curry((a, b, c) => a + b + c);
test("add3(1)(2)(3)", add3(1)(2)(3), 6);
test("add3(1, 2)(3)", add3(1, 2)(3), 6);`
    },
    {
      id: 'q32',
      num: 32,
      categoryId: 'closures',
      title: 'Pipe & Compose Pipelines',
      difficulty: 'Easy',
      prompt: 'Implement pipe(...fns) (left-to-right execution) and compose(...fns) (right-to-left execution).',
      example: 'pipe(x => x + 1, x => x * 10)(2) -> 30\ncompose(x => x + 1, x => x * 10)(2) -> 21',
      keyIdea: 'pipe uses fns.reduce((acc, fn) => fn(acc), initialVal) and compose uses reduceRight!',
      concepts: ['Functional composition', 'reduce vs reduceRight', 'Data pipelines'],
      starter: `const pipe = (...fns) => (x) => {
  // your code here (left to right)
};
const compose = (...fns) => (x) => {
  // your code here (right to left)
};
const add1 = x => x + 1;
const mul10 = x => x * 10;
test("pipe", pipe(add1, mul10)(2), 30);
test("compose", compose(add1, mul10)(2), 21);`
    },
    {
      id: 'q33',
      num: 33,
      categoryId: 'closures',
      title: 'Debounce Utility',
      difficulty: 'Medium',
      prompt: 'Write debounce(fn, waitMs) so fn only executes after waitMs milliseconds have elapsed since the LAST call.',
      example: 'const save = debounce(fn, 200); // rapid calls reset the 200ms timer',
      keyIdea: 'Store timerId in closure; on every call, clearTimeout(timerId) and schedule a fresh setTimeout invoking fn.apply(this, args).',
      concepts: ['setTimeout / clearTimeout', 'Closures', 'Search input optimization'],
      starter: `function debounce(fn, wait) {
  // your code here
}
let count = 0;
const d = debounce(() => { count++; show("Debounced count", count); }, 50);
d(); d(); d();
test("Not run synchronously", count, 0);`
    },
    {
      id: 'q34',
      num: 34,
      categoryId: 'closures',
      title: 'Throttle Utility',
      difficulty: 'Medium',
      prompt: 'Write throttle(fn, limitMs) so fn executes at most once every limitMs milliseconds during continuous calls.',
      example: 'const onScroll = throttle(fn, 100);',
      keyIdea: 'Track lastRun timestamp (or boolean coolingDown flag). Execute immediately if Date.now() - lastRun >= limitMs and update lastRun.',
      concepts: ['Rate limiting', 'Timestamps', 'Scroll/resize performance'],
      starter: `function throttle(fn, limit) {
  // your code here
}
let calls = 0;
const t = throttle(() => calls++, 100);
t(); t(); t();
test("Runs once in burst", calls, 1);`
    },

    // 06. Async & Event Loop (35 - 40)
    {
      id: 'q35',
      num: 35,
      categoryId: 'async',
      title: 'Promisified Sleep / Delay',
      difficulty: 'Easy',
      prompt: 'Implement sleep(ms, value) returning a Promise that resolves with value after ms milliseconds.',
      example: 'await sleep(100, "done") -> "done"',
      keyIdea: 'Wrap setTimeout inside new Promise(resolve => setTimeout(() => resolve(value), ms)).',
      concepts: ['Promise constructor', 'async / await', 'Timers'],
      starter: `function sleep(ms, val) {
  // your code here (return a Promise)
}
sleep(30, "awake!").then(v => test("Sleep resolved", v, "awake!"));`
    },
    {
      id: 'q36',
      num: 36,
      categoryId: 'async',
      title: 'Polyfill Promise.all',
      difficulty: 'Hard',
      prompt: 'Implement promiseAll(iterable) resolving with results in INPUT order (not completion order), or rejecting on the first failure.',
      example: 'await promiseAll([Promise.resolve(1), 2, sleep(20, 3)]) -> [1, 2, 3]',
      keyIdea: 'Use Promise.resolve(item) on each element, assign results[index] = val (not .push!), track remaining count, and handle empty arrays.',
      concepts: ['Promise concurrency', 'Index preservation', 'Empty iterable edge case'],
      starter: `function promiseAll(items) {
  // your code here
}
promiseAll([
  new Promise(r => setTimeout(() => r("first"), 30)),
  "second",
  Promise.resolve("third")
]).then(res => test("Preserves input order", res, ["first", "second", "third"]));`
    },
    {
      id: 'q37',
      num: 37,
      categoryId: 'async',
      title: 'Async Retry with Backoff',
      difficulty: 'Medium',
      prompt: 'Write retry(asyncFn, retries = 3, delayMs = 50) that retries a failing async function up to retries times before rejecting.',
      example: 'await retry(flakyFetch, 3, 50)',
      keyIdea: 'Use an async loop with try/catch; on error, if attempts remain, await sleep(delayMs) and continue; otherwise throw the last error.',
      concepts: ['try / catch with await', 'Resilience patterns', 'Backoff timing'],
      starter: `async function retry(fn, retries = 3, delay = 20) {
  // your code here
}
let attempt = 0;
const flaky = async () => {
  attempt++;
  if (attempt < 3) throw new Error("Network blip");
  return "ok";
};
retry(flaky, 3, 10).then(res => test("Recovered on 3rd try", res, "ok"));`
    },
    {
      id: 'q38',
      num: 38,
      categoryId: 'async',
      title: 'Timeout Wrapper for Promises',
      difficulty: 'Medium',
      prompt: 'Write withTimeout(promise, ms) that rejects with Error("Timed out") if the promise does not settle within ms milliseconds.',
      example: 'await withTimeout(slowApi(), 100)',
      keyIdea: 'Use Promise.race([promise, timeoutPromise]) and clearTimeout in .finally() so no dangling timer stays active.',
      concepts: ['Promise.race', 'Timer cleanup', 'Error propagation'],
      starter: `function withTimeout(promise, ms) {
  // your code here
}
const fast = new Promise(r => setTimeout(() => r("fast"), 15));
withTimeout(fast, 100).then(v => test("Resolves before timeout", v, "fast"));`
    },
    {
      id: 'q39',
      num: 39,
      categoryId: 'async',
      title: 'Event Loop Execution Order',
      difficulty: 'Medium',
      prompt: 'Predict and verify the exact log order of synchronous code, Promise.then microtasks, and setTimeout macrotasks.',
      example: 'sync -> microtask -> macrotask',
      keyIdea: 'JS drains the entire call stack first, then drains ALL microtasks (Promise.then / queueMicrotask) before picking ONE macrotask (setTimeout).',
      concepts: ['Call stack', 'Microtask queue', 'Macrotask queue'],
      starter: `const order = [];
order.push("1: sync start");
setTimeout(() => {
  order.push("4: setTimeout");
  test("Event loop sequence", order, ["1: sync start", "2: sync end", "3: microtask", "4: setTimeout"]);
}, 0);
Promise.resolve().then(() => order.push("3: microtask"));
order.push("2: sync end");`
    },
    {
      id: 'q40',
      num: 40,
      categoryId: 'async',
      title: 'Concurrent Task Queue (Pool Limit)',
      difficulty: 'Hard',
      prompt: 'Run an array of promise-returning tasks with at most `limit` running concurrently, resolving results in original order.',
      example: 'await runWithLimit(tasks, 2)',
      keyIdea: 'Spawn `Math.min(limit, tasks.length)` async worker loops that pull the next shared index `i++` until all tasks finish.',
      concepts: ['Concurrency limiting', 'Worker pool pattern', 'Async scheduling'],
      starter: `async function runWithLimit(tasks, limit) {
  // your code here
}
const tasks = [10, 20, 30, 40].map(v => () => Promise.resolve(v * 2));
runWithLimit(tasks, 2).then(res => test("All tasks complete", res, [20, 40, 60, 80]));`
    },

    // 07. ES6+ & Iterables (41 - 45)
    {
      id: 'q41',
      num: 41,
      categoryId: 'es6',
      title: 'Symmetric Difference of Two Arrays',
      difficulty: 'Easy',
      prompt: 'Return elements that appear in either arr1 or arr2, but NOT in both (no duplicates).',
      example: 'symDiff([1, 2, 3], [2, 3, 4]) -> [1, 4]',
      keyIdea: 'Build two Sets s1 and s2. Collect items in s1 not in s2, plus items in s2 not in s1.',
      concepts: ['ES6 Set', 'Symmetric difference', 'Spread operator'],
      starter: `function symDiff(a, b) {
  // your code here
}
test("Symmetric diff", symDiff([1, 2, 3], [2, 3, 4]), [1, 4]);`
    },
    {
      id: 'q42',
      num: 42,
      categoryId: 'es6',
      title: 'Custom Iterable Range Object',
      difficulty: 'Medium',
      prompt: 'Create makeRange(start, end) returning an object that works with `for (const n of makeRange(1, 5))` and `[...makeRange(1, 5)]`.',
      example: '[...makeRange(1, 4)] -> [1, 2, 3, 4]',
      keyIdea: 'Define [Symbol.iterator]() returning an object with next() -> { value, done }, or use a generator *[Symbol.iterator]()!',
      concepts: ['Iteration protocol', 'Symbol.iterator', 'Lazy sequences'],
      starter: `function makeRange(start, end) {
  // your code here
}
test("Spreads range", [...makeRange(1, 5)], [1, 2, 3, 4, 5]);`
    },
    {
      id: 'q43',
      num: 43,
      categoryId: 'es6',
      title: 'Fibonacci Generator',
      difficulty: 'Medium',
      prompt: 'Write a generator function* fibGen() yielding the infinite Fibonacci sequence 0, 1, 1, 2, 3, 5, 8... on demand.',
      example: 'const g = fibGen(); take(g, 6) -> [0, 1, 1, 2, 3, 5]',
      keyIdea: 'Inside while (true), yield a then destructure [a, b] = [b, a + b]. Lazy evaluation uses O(1) memory.',
      concepts: ['Generator functions (function*)', 'yield keyword', 'Infinite lazy streams'],
      starter: `function* fibGen() {
  // your code here
}
const g = fibGen();
const first6 = Array.from({ length: 6 }, () => g.next().value);
test("First 6 Fibonacci", first6, [0, 1, 1, 2, 3, 5]);`
    },
    {
      id: 'q44',
      num: 44,
      categoryId: 'es6',
      title: 'Bind Context Polyfill (myBind)',
      difficulty: 'Hard',
      prompt: 'Implement Function.prototype.myBind (or standalone myBind(fn, ctx, ...preset)) supporting pre-filled arguments.',
      example: 'const bound = myBind(greet, { name: "Sam" }, "Hello");\nbound("!") -> "Hello, Sam!"',
      keyIdea: 'Return (...laterArgs) => fn.apply(ctx, [...preset, ...laterArgs]). For `new` support, check `this instanceof boundFn`.',
      concepts: ['Explicit this binding', 'call / apply / bind', 'Partial application'],
      starter: `function myBind(fn, ctx, ...preset) {
  // your code here
}
function greet(hi, punct) { return hi + ", " + this.name + punct; }
const g = myBind(greet, { name: "Sam" }, "Hello");
test("Binds this & args", g("!"), "Hello, Sam!");`
    },
    {
      id: 'q45',
      num: 45,
      categoryId: 'es6',
      title: 'Tiny EventEmitter Class',
      difficulty: 'Medium',
      prompt: 'Build an EventEmitter class with .on(event, fn), .off(event, fn), .once(event, fn), and .emit(event, ...args).',
      example: 'bus.on("ping", x => log(x)); bus.emit("ping", 42);',
      keyIdea: 'Store listeners in a Map<string, Set<Function>>. For once(), wrap fn in a helper that calls off() before invoking fn.',
      concepts: ['ES6 Classes', 'Pub/Sub pattern', 'Map & Set'],
      starter: `class EventEmitter {
  // your code here
}
const bus = new EventEmitter();
let total = 0;
bus.on("add", n => total += n);
bus.once("add", n => total += n);
bus.emit("add", 5);
bus.emit("add", 5);
test("on + once total", total, 15);`
    },

    // 08. Logic & Classics (46 - 50)
    {
      id: 'q46',
      num: 46,
      categoryId: 'logic',
      title: 'Two Sum (O(n) Hash Map)',
      difficulty: 'Easy',
      prompt: 'Given an array of integers and a target, return indices [i, j] of the two numbers that add up to target.',
      example: 'twoSum([2, 7, 11, 15], 9) -> [0, 1]',
      keyIdea: 'As you iterate, store value -> index in a Map. Before inserting, check if Map already has (target - nums[i]).',
      concepts: ['Complement lookup', 'Hash Map O(n)', 'Index pairs'],
      starter: `function twoSum(nums, target) {
  // your code here
}
test("Finds pair", twoSum([2, 7, 11, 15], 9), [0, 1]);
test("Non-adjacent pair", twoSum([3, 2, 4], 6), [1, 2]);`
    },
    {
      id: 'q47',
      num: 47,
      categoryId: 'logic',
      title: 'Valid Balanced Parentheses',
      difficulty: 'Medium',
      prompt: 'Determine if a string containing (), {}, and [] has properly matched and nested brackets.',
      example: 'isValid("({[]})") -> true\nisValid("([)]") -> false',
      keyIdea: 'Push expected closing brackets onto a stack when seeing opening ones; when seeing a closing bracket, stack.pop() must match it.',
      concepts: ['Stack (LIFO)', 'Lookup map', 'Bracket matching'],
      starter: `function isValid(s) {
  // your code here
}
test("Nested valid", isValid("({[]})"), true);
test("Crossed invalid", isValid("([)]"), false);`
    },
    {
      id: 'q48',
      num: 48,
      categoryId: 'logic',
      title: 'Binary Search (Iterative)',
      difficulty: 'Easy',
      prompt: 'Given a sorted array of numbers and a target, return its index using binary search in O(log n), or -1 if not found.',
      example: 'binarySearch([1, 3, 5, 7, 9, 11], 7) -> 3\nbinarySearch([1, 3, 5], 4) -> -1',
      keyIdea: 'Maintain left = 0, right = arr.length - 1; compute mid = Math.floor((left + right) / 2) and narrow half each iteration.',
      concepts: ['Divide & conquer', 'O(log n) bounds', 'Midpoint calculation'],
      starter: `function binarySearch(arr, target) {
  // your code here
}
test("Finds 7", binarySearch([1, 3, 5, 7, 9, 11], 7), 3);
test("Missing returns -1", binarySearch([1, 3, 5], 4), -1);`
    },
    {
      id: 'q49',
      num: 49,
      categoryId: 'logic',
      title: 'Merge Overlapping Intervals',
      difficulty: 'Medium',
      prompt: 'Given an array of [start, end] intervals, merge all overlapping intervals and return the sorted result.',
      example: 'mergeIntervals([[1,3],[2,6],[8,10],[15,18]]) -> [[1,6],[8,10],[15,18]]',
      keyIdea: 'Sort intervals by start time first. Compare each interval’s start with the last merged interval’s end; extend max(end) if overlapping.',
      concepts: ['Sorting comparators', 'Interval sweep', 'Greedy merge'],
      starter: `function mergeIntervals(intervals) {
  // your code here
}
test("Merges overlaps", mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]]), [
  [1, 6],
  [8, 10],
  [15, 18]
]);`
    },
    {
      id: 'q50',
      num: 50,
      categoryId: 'logic',
      title: 'LRU Cache (O(1) Get & Put)',
      difficulty: 'Hard',
      prompt: 'Implement an LRUCache(capacity) with get(key) (returns -1 if absent) and put(key, value) evicting the least recently used key.',
      example: 'const lru = new LRUCache(2);\nlru.put(1, 1); lru.put(2, 2); lru.get(1); lru.put(3, 3); // evicts 2',
      keyIdea: 'JavaScript’s built-in Map preserves insertion order! Delete & re-insert a key on get/put to move it to newest; evict map.keys().next().value when size > capacity.',
      concepts: ['Map insertion order', 'Eviction policy', 'O(1) cache design'],
      starter: `class LRUCache {
  // your code here
}
const lru = new LRUCache(2);
lru.put("a", 1);
lru.put("b", 2);
lru.get("a");       // "b" is now least recently used
lru.put("c", 3);    // evicts "b"
test("a kept", lru.get("a"), 1);
test("b evicted", lru.get("b"), -1);`
    }
  ],

  cheatsheets: [
    {
      title: 'Type Checking & Coercion Traps',
      note: 'Use Object.prototype.toString.call(x) for exact built-in type names.',
      code: `typeof null          // "object" (historical bug)
typeof []            // "object"
Array.isArray([])    // true
Number.isNaN(NaN)    // true (unlike global isNaN("hi"))
Object.is(NaN, NaN)  // true
Object.is(+0, -0)    // false`
    },
    {
      title: '8 Falsy Values in JavaScript',
      note: 'Everything else — including [], {}, "0", "false", and new Boolean(false) — is truthy.',
      code: `false, 0, -0, 0n, "", null, undefined, NaN

// Quick array compaction:
[0, 1, "", "js", null].filter(Boolean) // [1, "js"]`
    },
    {
      title: 'Array Methods Cheat Sheet',
      note: 'Prefer non-mutating methods when practicing pure functions.',
      code: `// Non-mutating:
map, filter, reduce, slice, concat, flat, flatMap, toSorted, toReversed

// Mutating (careful!):
push, pop, shift, unshift, splice, sort, reverse`
    },
    {
      title: 'Event Loop Priority Order',
      note: 'Microtasks always drain completely before the next macrotask.',
      code: `1. Synchronous call stack
2. Microtasks: Promise.then / catch / finally, queueMicrotask
3. Macrotasks: setTimeout, setInterval, I/O, UI events`
    },
    {
      title: 'The 4 Rules of `this`',
      note: 'Arrow functions have NO own `this` — they capture lexical `this` from enclosing scope.',
      code: `1. new Fn()          -> newly created object
2. fn.call/apply/bind -> explicitly passed object
3. obj.fn()          -> obj (the receiver)
4. fn()              -> undefined (strict) or window`
    },
    {
      title: 'Built-in Editor Helpers & Shortcuts',
      note: 'Press Ctrl+Enter to run your code anytime. Standard console.* plus these helpers work out of the box:',
      code: `console.log(val)          // Interactive object/array tree
console.table(arrayOfObj) // Styled data table
show("Label", value)      // Highlighted result card
test("desc", got, expect) // Deep-equal check + auto-solve
section("Heading")        // Purple divider card`
    }
  ],

  quizzes: [
    {
      id: 'qz1',
      topic: 'Types & Coercion',
      question: 'What does typeof null evaluate to in JavaScript?',
      code: `console.log(typeof null);`,
      options: ['"null"', '"object"', '"undefined"', '"boolean"'],
      answer: 1,
      explanation: 'Due to a legacy bug from the first version of JavaScript, typeof null returns "object". Always check val === null explicitly.'
    },
    {
      id: 'qz2',
      topic: 'Types & Coercion',
      question: 'What is the output of comparing NaN with itself?',
      code: `console.log(NaN === NaN, Object.is(NaN, NaN));`,
      options: ['true true', 'false false', 'false true', 'true false'],
      answer: 2,
      explanation: 'Per IEEE-754, NaN is never === to anything, including itself. Object.is(NaN, NaN) and Number.isNaN(NaN) both return true.'
    },
    {
      id: 'qz3',
      topic: 'Types & Coercion',
      question: 'What does [] + [] evaluate to?',
      code: `console.log([] + []);`,
      options: ['[]', '"[object Object]"', '"" (empty string)', '0'],
      answer: 2,
      explanation: 'The + operator converts both arrays to strings via .toString(). [].toString() is "", so "" + "" gives "".'
    },
    {
      id: 'qz4',
      topic: 'Types & Coercion',
      question: 'Which value is TRUTHY in JavaScript?',
      code: `Boolean(value)`,
      options: ['0n', 'NaN', '"false"', '""'],
      answer: 2,
      explanation: 'Any non-empty string — including "false" and "0" — is truthy! Only false, 0, -0, 0n, "", null, undefined, and NaN are falsy.'
    },
    {
      id: 'qz5',
      topic: 'Types & Coercion',
      question: 'What is logged by null ?? "fallback" vs 0 || "fallback"?',
      code: `console.log(0 ?? "fallback", 0 || "fallback");`,
      options: ['"fallback" "fallback"', '0 "fallback"', '0 0', '"fallback" 0'],
      answer: 1,
      explanation: 'Nullish coalescing (??) only falls back for null or undefined, so 0 ?? "fallback" stays 0. Logical OR (||) falls back for any falsy value.'
    },
    {
      id: 'qz6',
      topic: 'Scope & Closures',
      question: 'What will this classic loop print after 10ms?',
      code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 10);
}`,
      options: ['0 1 2', '3 3 3', '0 0 0', 'ReferenceError'],
      answer: 1,
      explanation: 'var is function-scoped, so all 3 callbacks share the same variable i, which has already reached 3 by the time the timers run.'
    },
    {
      id: 'qz7',
      topic: 'Scope & Closures',
      question: 'What happens when accessing a `let` variable before its declaration?',
      code: `console.log(score);
let score = 100;`,
      options: ['undefined', 'null', 'ReferenceError (TDZ)', '100'],
      answer: 2,
      explanation: 'let and const are hoisted into the Temporal Dead Zone (TDZ) and cannot be read until execution reaches their declaration line.'
    },
    {
      id: 'qz8',
      topic: 'Scope & Closures',
      question: 'What does calling outer()()() return here?',
      code: `function makeAdder(x) {
  return (y) => x + y;
}
const add5 = makeAdder(5);
console.log(add5(3));`,
      options: ['undefined', '8', '53', 'NaN'],
      answer: 1,
      explanation: 'The inner arrow function forms a closure over x = 5, keeping it alive even after makeAdder finishes executing.'
    },
    {
      id: 'qz9',
      topic: 'Scope & Closures',
      question: 'Which statement about `const obj = { a: 1 }` is true?',
      code: `const user = { name: "Ada" };
user.name = "Grace";`,
      options: [
        'Throws TypeError because user is const',
        'user.name becomes "Grace" cleanly',
        'user becomes frozen automatically',
        'SyntaxError'
      ],
      answer: 1,
      explanation: 'const prevents reassigning the variable binding (`user = ...`), NOT mutating properties of the object it points to. Use Object.freeze() for shallow immutability.'
    },
    {
      id: 'qz10',
      topic: 'Arrays & Objects',
      question: 'What does [10, 2, 1].sort() return?',
      code: `console.log([10, 2, 1].sort());`,
      options: ['[1, 2, 10]', '[1, 10, 2]', '[10, 2, 1]', '[2, 1, 10]'],
      answer: 1,
      explanation: 'Without a comparator function, Array.prototype.sort() converts elements to strings and sorts lexicographically ("1" < "10" < "2"). Use (a, b) => a - b for numbers.'
    },
    {
      id: 'qz11',
      topic: 'Arrays & Objects',
      question: 'What is the output when mutating a shallow copy?',
      code: `const a = [{ x: 1 }];
const b = [...a];
b[0].x = 99;
console.log(a[0].x);`,
      options: ['1', '99', 'undefined', 'TypeError'],
      answer: 1,
      explanation: 'Spread [...a] creates a shallow copy: the outer array is new, but nested object references are still shared with a.'
    },
    {
      id: 'qz12',
      topic: 'Arrays & Objects',
      question: 'What does [1, 2, 3].map(parseInt) return?',
      code: `console.log(["1", "2", "3"].map(parseInt));`,
      options: ['[1, 2, 3]', '[1, NaN, NaN]', '[NaN, NaN, NaN]', '[1, 2, NaN]'],
      answer: 1,
      explanation: 'map passes (element, index, array) to parseInt(str, radix): parseInt("1", 0) -> 1, parseInt("2", 1) -> NaN (radix 1 invalid), parseInt("3", 2) -> NaN ("3" invalid in base 2).'
    },
    {
      id: 'qz13',
      topic: 'Arrays & Objects',
      question: 'Which method does NOT mutate the original array?',
      code: `const nums = [3, 1, 2];`,
      options: ['nums.sort()', 'nums.reverse()', 'nums.splice(0, 1)', 'nums.slice(0, 1)'],
      answer: 3,
      explanation: 'slice() returns a new shallow sub-array without changing nums, whereas sort(), reverse(), and splice() mutate in place.'
    },
    {
      id: 'qz14',
      topic: 'This & Prototypes',
      question: 'What does obj.getName() vs detached() log in strict mode?',
      code: `const obj = {
  name: "funda",
  getName() { return this.name; }
};
const fn = obj.getName;
console.log(obj.getName(), fn());`,
      options: ['"funda" "funda"', '"funda" undefined (or TypeError)', 'undefined "funda"', 'TypeError on first call'],
      answer: 1,
      explanation: '`this` is determined at call time. obj.getName() binds `this` to obj, while calling fn() standalone loses the receiver (TypeError in strict mode / undefined on window).'
    },
    {
      id: 'qz15',
      topic: 'This & Prototypes',
      question: 'Why does an arrow method fail to bind `this` to `user`?',
      code: `const user = {
  score: 42,
  getScore: () => this.score
};
console.log(user.getScore());`,
      options: [
        'Arrow functions cannot return numbers',
        'Arrow functions capture lexical `this` from outer scope, not user',
        'getScore is missing `function` keyword',
        'Object literals ignore arrow functions'
      ],
      answer: 1,
      explanation: 'Arrow functions have no own `this` binding; they inherit `this` from the enclosing lexical scope where the object literal was created.'
    },
    {
      id: 'qz16',
      topic: 'This & Prototypes',
      question: 'What does Object.create(proto) do?',
      code: `const proto = { greet() { return "hi"; } };
const child = Object.create(proto);`,
      options: [
        'Copies all properties of proto onto child',
        'Creates a new object whose [[Prototype]] is proto',
        'Mutates proto directly',
        'Freezes proto'
      ],
      answer: 1,
      explanation: 'Object.create(proto) creates an empty object linked directly to proto via the prototype chain.'
    },
    {
      id: 'qz17',
      topic: 'Async & Event Loop',
      question: 'In what order do these logs execute?',
      code: `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");`,
      options: ['A B C D', 'A D B C', 'A D C B', 'A C D B'],
      answer: 2,
      explanation: 'Synchronous logs (A, D) run first, then the microtask queue drains completely (C), and finally the macrotask queue runs setTimeout (B).'
    },
    {
      id: 'qz18',
      topic: 'Async & Event Loop',
      question: 'What does an `async` function ALWAYS return?',
      code: `async function getValue() {
  return 42;
}
console.log(getValue());`,
      options: ['42', 'A Promise that resolves to 42', 'undefined', 'A Generator'],
      answer: 1,
      explanation: 'Every async function wraps its return value inside a resolved Promise (or a rejected Promise if it throws).'
    },
    {
      id: 'qz19',
      topic: 'Async & Event Loop',
      question: 'How does Promise.all differ from Promise.allSettled?',
      code: `Promise.all([Promise.resolve(1), Promise.reject("err")])`,
      options: [
        'Promise.all waits for all to finish even on error',
        'Promise.all rejects immediately on the first rejection; allSettled waits for every outcome',
        'Promise.allSettled throws synchronously',
        'They behave identically'
      ],
      answer: 1,
      explanation: 'Promise.all short-circuits and rejects as soon as any input promise rejects, while Promise.allSettled waits for all promises and returns { status, value | reason }.'
    },
    {
      id: 'qz20',
      topic: 'Async & Event Loop',
      question: 'Which runs first if both are queued inside the same synchronous turn?',
      code: `setTimeout(() => console.log("timeout"), 0);
queueMicrotask(() => console.log("microtask"));`,
      options: ['"timeout" then "microtask"', '"microtask" then "timeout"', 'Order is random', 'Only "microtask" runs'],
      answer: 1,
      explanation: 'queueMicrotask schedules onto the microtask queue (same priority tier as Promise.then), which always runs before the next macrotask (setTimeout).'
    }
  ]
};
