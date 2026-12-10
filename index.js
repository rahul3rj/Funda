// ============================================================================
// JS Funda — Your Practice Playground!
// Write any JavaScript here, save, and see live formatted results in index.html.
//
// Standard console.* works automatically:
//   console.log(...)   console.table(...)   console.warn(...)   console.error(...)
//
// Optional portal helpers:
//   section("Title")              -> Purple section header card
//   show("Label", value)          -> Highlighted result card
//   test("name", actual, expect)  -> Deep-equality assertion + score tracker
// ============================================================================

section("Welcome to JS Funda — Live Practice Portal");

// 1. Standard console.log with primitives, arrays, and nested objects
const learner = {
  topic: "JavaScript Fundamentals",
  goal: 50,
  concepts: ["Closures", "Prototypes", "Event Loop", "Arrays"],
  progress: { solved: 1, streakDays: 1 }
};

console.log("Ready to practice!", learner);

// 2. Q01 Sample Solution
section("Q01: Swap Two Variables Without Temp");

function swap(a, b) {
  [a, b] = [b, a];
  return [a, b];
}

show("swap(10, 25)", swap(10, 25));
test("Swaps numbers", swap(10, 25), [25, 10]);
test("Swaps strings", swap("js", "ts"), ["ts", "js"]);

// 3. console.table() renders as a clean data table
console.table([
  { module: "01. Foundations", problems: 6, focus: "Types & Coercion" },
  { module: "03. Arrays", problems: 8, focus: "map / reduce / flatten" },
  { module: "05. Closures", problems: 7, focus: "debounce / curry / memoize" },
  { module: "06. Async JS", problems: 6, focus: "Promises & Event Loop" }
]);
