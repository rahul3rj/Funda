window.FUNDA_TRACK_DATA = window.FUNDA_TRACK_DATA || {};

window.FUNDA_TRACK_DATA.python = {
  id: 'python',
  name: 'Python',
  short: 'Python',
  route: '/Python',
  fileExt: 'py',
  scratchpadStarter: `# Free Python Scratchpad: runs CPython in WebAssembly!
nums = [3, 1, 4, 1, 5, 9]
squares = [n * n for n in nums if n > 2]

print("Squares > 2:", squares)
show("Summary", {"count": len(squares), "max": max(squares)})
test("Filtered squares", squares, [9, 16, 25, 81])`,

  categories: [
    { id: 'py_core', title: '1. Core Syntax & Slicing', color: '#3776AB' },
    { id: 'py_collections', title: '2. Dicts, Sets & Comprehensions', color: '#FFD43B' },
    { id: 'py_functions', title: '3. Functions, *args & Decorators', color: '#9FD179' },
    { id: 'py_oop', title: '4. OOP, Dunder & Generators', color: '#C586C0' },
    { id: 'py_algos', title: '5. Pythonic Interview Patterns', color: '#E2AA5B' }
  ],

  questions: [
    // 1. Core Syntax & Slicing
    {
      id: 'py1', num: 1, categoryId: 'py_core', title: 'Swap Two Variables in One Line', difficulty: 'Easy',
      prompt: 'Write `swap(a, b)` returning `[b, a]` using Python tuple unpacking without a temporary variable.',
      example: 'swap(10, 25) -> [25, 10]',
      keyIdea: '`a, b = b, a` evaluates the right-hand tuple `(b, a)` first, then unpacks left-to-right.',
      concepts: ['Tuple unpacking', 'Multiple assignment', 'Zero temp'],
      starter: `def swap(a, b):
    # your code here
    pass

test("Swap ints", swap(10, 25), [25, 10])
test("Swap strings", swap("py", "js"), ["js", "py"])`
    },
    {
      id: 'py2', num: 2, categoryId: 'py_core', title: 'Reverse String & Palindrome Check', difficulty: 'Easy',
      prompt: 'Write `is_palindrome(s)` ignoring case and non-alphanumeric characters using slicing.',
      example: 'is_palindrome("A man, a plan, a canal: Panama") -> True',
      keyIdea: 'Filter with `c.isalnum()`, `.lower()`, and compare `clean == clean[::-1]`.',
      concepts: ['Extended slicing', 'isalnum()', 'String normalization'],
      starter: `def is_palindrome(s):
    # your code here
    pass

test("Classic phrase", is_palindrome("A man, a plan, a canal: Panama"), True)
test("Not palindrome", is_palindrome("race a car"), False)`
    },
    {
      id: 'py3', num: 3, categoryId: 'py_core', title: 'FizzBuzz with List Comprehension', difficulty: 'Easy',
      prompt: 'Write `fizzbuzz(n)` returning a list from 1 to n with "Fizz", "Buzz", "FizzBuzz", or string numbers.',
      example: 'fizzbuzz(5) -> ["1", "2", "Fizz", "4", "Buzz"]',
      keyIdea: 'Check divisibility by 15 (or build `"Fizz"*(i%3==0) + "Buzz"*(i%5==0) or str(i)`).',
      concepts: ['Conditionals', 'Boolean multiplication', 'List output'],
      starter: `def fizzbuzz(n):
    # your code here
    pass

test("First 5", fizzbuzz(5), ["1", "2", "Fizz", "4", "Buzz"])
test("At 15", fizzbuzz(15)[-1], "FizzBuzz")`
    },
    {
      id: 'py4', num: 4, categoryId: 'py_core', title: 'Rotate List Right by K Steps', difficulty: 'Easy',
      prompt: 'Write `rotate_right(nums, k)` returning a new list rotated right by k positions (handle k > len(nums)).',
      example: 'rotate_right([1, 2, 3, 4, 5], 2) -> [4, 5, 1, 2, 3]',
      keyIdea: 'Normalize `k %= len(nums)` when non-empty, then slice `nums[-k:] + nums[:-k]`.',
      concepts: ['Negative slicing', 'Modulo wrap', 'Edge case empty list'],
      starter: `def rotate_right(nums, k):
    # your code here
    pass

test("Rotate 2", rotate_right([1, 2, 3, 4, 5], 2), [4, 5, 1, 2, 3])
test("Empty", rotate_right([], 3), [])`
    },
    {
      id: 'py5', num: 5, categoryId: 'py_core', title: 'Chunk List into Fixed-Size Batches', difficulty: 'Easy',
      prompt: 'Write `chunk(items, size)` splitting `items` into sublists of length `size` (last batch may be smaller).',
      example: 'chunk([1, 2, 3, 4, 5], 2) -> [[1, 2], [3, 4], [5]]',
      keyIdea: 'Use `range(0, len(items), size)` with `[items[i:i + size] for i in ...]`.',
      concepts: ['range step', 'List slicing', 'Batching'],
      starter: `def chunk(items, size):
    # your code here
    pass

test("Odd split", chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]])
test("Exact split", chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]])`
    },
    {
      id: 'py6', num: 6, categoryId: 'py_core', title: 'Safe Nested Dict Lookup', difficulty: 'Easy',
      prompt: 'Write `deep_get(d, path, default=None)` where `path` is a dot-separated string like `"user.profile.city"`.',
      example: 'deep_get({"a": {"b": 42}}, "a.b") -> 42',
      keyIdea: 'Split `path.split(".")`, walk step-by-step verifying `isinstance(cur, dict)` and membership.',
      concepts: ['isinstance', 'dict.get', 'Safe traversal'],
      starter: `def deep_get(d, path, default=None):
    # your code here
    pass

sample = {"user": {"profile": {"city": "Pune"}}}
test("Found", deep_get(sample, "user.profile.city"), "Pune")
test("Missing", deep_get(sample, "user.role.name", "guest"), "guest")`
    },
    {
      id: 'py7', num: 7, categoryId: 'py_core', title: 'Count Vowels & Consonants', difficulty: 'Easy',
      prompt: 'Write `count_letters(text)` returning `{"vowels": v, "consonants": c}` ignoring non-alpha characters.',
      example: 'count_letters("Hello!") -> {"vowels": 2, "consonants": 3}',
      keyIdea: 'Check `ch.isalpha()` first on `text.lower()`, then check `ch in "aeiou"`.',
      concepts: ['isalpha()', 'Membership', 'Character loop'],
      starter: `def count_letters(text):
    # your code here
    pass

test("Hello!", count_letters("Hello!"), {"vowels": 2, "consonants": 3})
test("Digits ignored", count_letters("Py 3.12"), {"vowels": 0, "consonants": 2})`
    },

    // 2. Dicts, Sets & Comprehensions
    {
      id: 'py8', num: 8, categoryId: 'py_collections', title: 'Word Frequency Counter', difficulty: 'Easy',
      prompt: 'Write `word_freq(text)` returning a dict of lowercase word counts (split on whitespace, strip basic punctuation `.,!?`).',
      example: 'word_freq("Go, go code!") -> {"go": 2, "code": 1}',
      keyIdea: 'Normalize with `w.strip(".,!?").lower()` and accumulate with `counts[w] = counts.get(w, 0) + 1`.',
      concepts: ['dict.get', 'Frequency map', 'String strip'],
      starter: `def word_freq(text):
    # your code here
    pass

test("Sentence", word_freq("Go, go code!"), {"go": 2, "code": 1})
test("Empty", word_freq("   "), {})`
    },
    {
      id: 'py9', num: 9, categoryId: 'py_collections', title: 'Group Words by Anagram Signature', difficulty: 'Medium',
      prompt: 'Write `group_anagrams(words)` returning lists of grouped anagrams sorted internally and by first word.',
      example: 'group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]) -> [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]]',
      keyIdea: 'Use `"".join(sorted(word))` as key in a `defaultdict(list)`, then sort groups.',
      concepts: ['defaultdict', 'Canonical key', 'sorted()'],
      starter: `from collections import defaultdict

def group_anagrams(words):
    # your code here
    pass

test("Grouped", group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]), [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]])`
    },
    {
      id: 'py10', num: 10, categoryId: 'py_collections', title: 'Invert a Many-to-One Dictionary', difficulty: 'Easy',
      prompt: 'Write `invert_dict(d)` grouping original keys into sorted lists keyed by their original values.',
      example: 'invert_dict({"a": 1, "b": 2, "c": 1}) -> {1: ["a", "c"], 2: ["b"]}',
      keyIdea: 'Use `out.setdefault(v, []).append(k)` and sort each bucket.',
      concepts: ['setdefault', 'Reverse index', 'List aggregation'],
      starter: `def invert_dict(d):
    # your code here
    pass

test("Inverted", invert_dict({"a": 1, "b": 2, "c": 1}), {1: ["a", "c"], 2: ["b"]})`
    },
    {
      id: 'py11', num: 11, categoryId: 'py_collections', title: 'Deduplicate While Preserving Order', difficulty: 'Easy',
      prompt: 'Write `unique_ordered(items)` returning unique items in first-seen order without using `list(set(items))`.',
      example: 'unique_ordered([3, 1, 2, 3, 2, 4]) -> [3, 1, 2, 4]',
      keyIdea: 'In Python 3.7+, `list(dict.fromkeys(items))` preserves insertion order in O(n) time!',
      concepts: ['dict.fromkeys', 'O(n) dedup', 'Insertion order'],
      starter: `def unique_ordered(items):
    # your code here
    pass

test("Preserve order", unique_ordered([3, 1, 2, 3, 2, 4]), [3, 1, 2, 4])
test("Strings", unique_ordered(["b", "a", "b"]), ["b", "a"])`
    },
    {
      id: 'py12', num: 12, categoryId: 'py_collections', title: 'Flatten One Level & Transpose Matrix', difficulty: 'Easy',
      prompt: 'Write `transpose(matrix)` using `zip(*matrix)` to turn rows into columns as lists.',
      example: 'transpose([[1, 2, 3], [4, 5, 6]]) -> [[1, 4], [2, 5], [3, 6]]',
      keyIdea: '`[list(col) for col in zip(*matrix)]` unpacks row tuples cleanly.',
      concepts: ['zip(*matrix)', 'Unpacking', 'Nested comprehension'],
      starter: `def transpose(matrix):
    # your code here
    pass

test("2x3 to 3x2", transpose([[1, 2, 3], [4, 5, 6]]), [[1, 4], [2, 5], [3, 6]])
test("Empty", transpose([]), [])`
    },
    {
      id: 'py13', num: 13, categoryId: 'py_collections', title: 'Top K Frequent Elements', difficulty: 'Medium',
      prompt: 'Write `top_k_frequent(nums, k)` returning the k most common integers (break ties by smaller integer).',
      example: 'top_k_frequent([1, 1, 1, 2, 2, 3], 2) -> [1, 2]',
      keyIdea: 'Count with `Counter(nums)` and sort with key `lambda item: (-item[1], item[0])`.',
      concepts: ['collections.Counter', 'Custom sort key', 'Tie-breaking'],
      starter: `from collections import Counter

def top_k_frequent(nums, k):
    # your code here
    pass

test("Top 2", top_k_frequent([1, 1, 1, 2, 2, 3], 2), [1, 2])
test("Tie break", top_k_frequent([4, 2, 4, 2, 9], 2), [2, 4])`
    },
    {
      id: 'py14', num: 14, categoryId: 'py_collections', title: 'Set Difference & Symmetric Diff', difficulty: 'Easy',
      prompt: 'Write `diff_roles(old_roles, new_roles)` returning `{"added": sorted_list, "removed": sorted_list}`.',
      example: 'diff_roles(["read", "write"], ["read", "admin"]) -> {"added": ["admin"], "removed": ["write"]}',
      keyIdea: 'Convert to `set`: `new_set - old_set` gives added, `old_set - new_set` gives removed.',
      concepts: ['Set algebra', 'sorted()', 'Permissions diff'],
      starter: `def diff_roles(old_roles, new_roles):
    # your code here
    pass

test("Role diff", diff_roles(["read", "write"], ["read", "admin"]), {"added": ["admin"], "removed": ["write"]})`
    },

    // 3. Functions, *args & Decorators
    {
      id: 'py15', num: 15, categoryId: 'py_functions', title: 'Avoid Mutable Default Argument Bug', difficulty: 'Easy',
      prompt: 'Write `append_tag(tag, tags=None)` returning a new/updated list without sharing state across calls when `tags` is omitted.',
      example: 'append_tag("py"); append_tag("js") -> ["js"]',
      keyIdea: 'Never write `tags=[]` as default! Use `tags=None` and initialize `if tags is None: tags = []`.',
      concepts: ['Mutable default trap', 'None sentinel', 'Function state'],
      starter: `def append_tag(tag, tags=None):
    # your code here
    pass

first = append_tag("py")
second = append_tag("js")
test("Independent", [first, second], [["py"], ["js"]])
test("Existing list", append_tag("ts", ["js"]), ["js", "ts"])`
    },
    {
      id: 'py16', num: 16, categoryId: 'py_functions', title: 'Fix Late-Binding Closure in Loop', difficulty: 'Medium',
      prompt: 'Write `make_multipliers(n)` returning a list of functions `[f0, f1, ..., f_{n-1}]` where `fi(x)` returns `i * x`.',
      example: '[fn(10) for fn in make_multipliers(3)] -> [0, 10, 20]',
      keyIdea: 'Bind loop variable immediately via default arg `lambda x, i=i: i * x` or a helper factory.',
      concepts: ['Late binding closure', 'Default arg binding', 'Lexical scope'],
      starter: `def make_multipliers(n):
    # your code here
    pass

fns = make_multipliers(4)
test("Multiply by 5", [fn(5) for fn in fns], [0, 5, 10, 15])`
    },
    {
      id: 'py17', num: 17, categoryId: 'py_functions', title: 'Memoize Recursive Function with Decorator', difficulty: 'Medium',
      prompt: 'Implement `@memoize` caching positional arguments so `fib(n)` runs in O(n) time instead of exponential.',
      example: 'fib(35) -> 9227465',
      keyIdea: 'Keep a `cache = {}` dict inside `memoize(fn)`, check `if args in cache` inside `wrapper(*args)`.',
      concepts: ['Decorator', 'functools.wraps', '*args caching'],
      starter: `from functools import wraps

def memoize(fn):
    # your code here
    pass

@memoize
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

test("Fib 10", fib(10), 55)
test("Fib 35 fast", fib(35), 9227465)`
    },
    {
      id: 'py18', num: 18, categoryId: 'py_functions', title: 'Compose Functions Left-to-Right', difficulty: 'Medium',
      prompt: 'Write `pipe(*fns)` returning a function that feeds `x` sequentially through every function in `fns`.',
      example: 'pipe(lambda x: x + 1, lambda x: x * 3)(4) -> 15',
      keyIdea: 'Start with `val = x`, loop `for fn in fns: val = fn(val)`, return `val`.',
      concepts: ['*args', 'Higher-order functions', 'Pipeline'],
      starter: `def pipe(*fns):
    # your code here
    pass

transform = pipe(lambda x: x + 1, lambda x: x * 3, str)
test("Pipeline", transform(4), "15")
test("Identity", pipe()(9), 9)`
    },
    {
      id: 'py19', num: 19, categoryId: 'py_functions', title: 'Merge Config Dictionaries with **kwargs', difficulty: 'Easy',
      prompt: 'Write `build_config(defaults, **overrides)` returning a new merged dict without mutating `defaults`.',
      example: 'build_config({"port": 3000, "debug": False}, debug=True) -> {"port": 3000, "debug": True}',
      keyIdea: 'Use `{**defaults, **overrides}` (or `defaults | overrides` in Python 3.9+).',
      concepts: ['**kwargs', 'Dict unpacking', 'Immutability'],
      starter: `def build_config(defaults, **overrides):
    # your code here
    pass

base = {"port": 3000, "debug": False}
test("Merged", build_config(base, debug=True, host="0.0.0.0"), {"port": 3000, "debug": True, "host": "0.0.0.0"})
test("Base intact", base["debug"], False)`
    },
    {
      id: 'py20', num: 20, categoryId: 'py_functions', title: 'Call-Count Tracking Decorator', difficulty: 'Medium',
      prompt: 'Write `@count_calls` adding a `.calls` attribute on the wrapper incrementing on each invocation.',
      example: 'add(1, 2); add(3, 4); add.calls -> 2',
      keyIdea: 'Attach `wrapper.calls = 0` on the inner function and increment `wrapper.calls += 1` inside it.',
      concepts: ['Function attributes', 'Decorators', 'Closures'],
      starter: `from functools import wraps

def count_calls(fn):
    # your code here
    pass

@count_calls
def add(a, b):
    return a + b

test("Sum", add(2, 3) + add(4, 5), 14)
test("Calls", add.calls, 2)`
    },
    {
      id: 'py21', num: 21, categoryId: 'py_functions', title: 'Retry Wrapper Up to N Attempts', difficulty: 'Medium',
      prompt: 'Write `run_with_retry(fn, retries)` calling `fn()` until it succeeds or exhausts retries (re-raising the last exception).',
      example: 'Returns fn() result on attempt 3 when retries=3',
      keyIdea: 'Loop `retries` times inside `try/except`, returning on success and re-raising on final failure.',
      concepts: ['try/except', 'Re-raising', 'Resilience'],
      starter: `def run_with_retry(fn, retries=3):
    # your code here
    pass

attempts = 0
def flaky():
    global attempts
    attempts += 1
    if attempts < 3:
        raise ValueError("temporary error")
    return "ok"

test("Recovered", run_with_retry(flaky, 3), "ok")
test("Attempt count", attempts, 3)`
    },

    // 4. OOP, Dunder & Generators
    {
      id: 'py22', num: 22, categoryId: 'py_oop', title: '2D Vector Class with Dunder Methods', difficulty: 'Medium',
      prompt: 'Implement `Vector(x, y)` supporting `+` (`__add__`), `==` (`__eq__`), and `.to_list()`.',
      example: '(Vector(1, 2) + Vector(3, 4)) == Vector(4, 6)',
      keyIdea: 'Return `Vector(self.x + other.x, self.y + other.y)` in `__add__`; handle `isinstance(other, Vector)` in `__eq__`.',
      concepts: ['__add__', '__eq__', 'Operator overloading'],
      starter: `class Vector:
    # your code here
    pass

v = Vector(1, 2) + Vector(3, 4)
test("Addition", v.to_list(), [4, 6])
test("Equality", v == Vector(4, 6), True)`
    },
    {
      id: 'py23', num: 23, categoryId: 'py_oop', title: 'Generator for Lazy Fibonacci Sequence', difficulty: 'Easy',
      prompt: 'Write generator `fib_gen(limit)` yielding the first `limit` Fibonacci numbers starting at 0, 1.',
      example: 'list(fib_gen(6)) -> [0, 1, 1, 2, 3, 5]',
      keyIdea: 'Keep `a, b = 0, 1`, loop `limit` times: `yield a`, `a, b = b, a + b`.',
      concepts: ['yield', 'Lazy iteration', 'Memory efficiency'],
      starter: `def fib_gen(limit):
    # your code here
    pass

test("First 6", list(fib_gen(6)), [0, 1, 1, 2, 3, 5])
test("Zero", list(fib_gen(0)), [])`
    },
    {
      id: 'py24', num: 24, categoryId: 'py_oop', title: 'Custom Context Manager (`with` block)', difficulty: 'Medium',
      prompt: 'Implement `TimerLog(log_list, label)` as a context manager appending `f"enter:{label}"` on enter and `f"exit:{label}"` even if an error is raised inside.',
      example: 'with TimerLog(logs, "db"): ... -> logs == ["enter:db", "exit:db"]',
      keyIdea: 'Implement `__enter__` and `__exit__(self, exc_type, exc, tb)` returning `False` so exceptions propagate.',
      concepts: ['__enter__', '__exit__', 'Context manager protocol'],
      starter: `class TimerLog:
    # your code here
    pass

events = []
with TimerLog(events, "query"):
    events.append("work")
test("Order", events, ["enter:query", "work", "exit:query"])`
    },
    {
      id: 'py25', num: 25, categoryId: 'py_oop', title: 'Property Validation with `@property`', difficulty: 'Medium',
      prompt: 'Implement `Account(balance=0)` with a `.balance` getter/setter raising `ValueError` if set negative, plus `.deposit(amt)`.',
      example: 'acc = Account(100); acc.deposit(50) -> 150',
      keyIdea: 'Store internal `_balance`, validate inside `@balance.setter` (`if val < 0: raise ValueError(...)`).',
      concepts: ['@property', 'Setter validation', 'Encapsulation'],
      starter: `class Account:
    # your code here
    pass

acc = Account(100)
acc.deposit(50)
test("Balance", acc.balance, 150)

raised = False
try:
    acc.balance = -10
except ValueError:
    raised = True
test("Rejects negative", raised, True)`
    },
    {
      id: 'py26', num: 26, categoryId: 'py_oop', title: 'Batch Generator for Large Streams', difficulty: 'Medium',
      prompt: 'Write generator `batched(iterable, n)` yielding lists of size up to `n` from any iterable (including generators).',
      example: 'list(batched(range(5), 2)) -> [[0, 1], [2, 3], [4]]',
      keyIdea: 'Use `it = iter(iterable)` and `list(islice(it, n))` inside a `while` loop until empty.',
      concepts: ['itertools.islice', 'iter()', 'Streaming generator'],
      starter: `from itertools import islice

def batched(iterable, n):
    # your code here
    pass

test("From generator", list(batched((x for x in range(5)), 2)), [[0, 1], [2, 3], [4]])`
    },
    {
      id: 'py27', num: 27, categoryId: 'py_oop', title: 'Bank Account Inheritance & `super()`', difficulty: 'Easy',
      prompt: 'Extend `BaseLogger` with `PrefixLogger(prefix)` overriding `.log(msg)` via `super().log(f"[{self.prefix}] {msg}")`.',
      example: 'PrefixLogger("API").log("ok") -> "[API] ok"',
      keyIdea: 'Call `super().__init__()` or delegate `.log(...)` to `super().log(...)`.',
      concepts: ['Inheritance', 'super()', 'Method overriding'],
      starter: `class BaseLogger:
    def log(self, msg):
        return str(msg)

class PrefixLogger(BaseLogger):
    # your code here
    pass

test("Prefixed", PrefixLogger("API").log("ok"), "[API] ok")`
    },
    {
      id: 'py28', num: 28, categoryId: 'py_oop', title: 'Custom Stack Iterable (`__iter__` & `__len__`)', difficulty: 'Medium',
      prompt: 'Implement `HistoryStack` supporting `.push(x)`, `.pop()`, `len(stack)`, and iterating top-to-bottom via `list(stack)`.',
      example: 's.push(1); s.push(2); list(s) -> [2, 1]',
      keyIdea: 'Implement `__len__` and `__iter__` yielding `reversed(self._items)`.',
      concepts: ['__len__', '__iter__', 'Container protocol'],
      starter: `class HistoryStack:
    # your code here
    pass

hs = HistoryStack()
hs.push("a")
hs.push("b")
hs.push("c")
test("Len", len(hs), 3)
test("Top first", list(hs), ["c", "b", "a"])`
    },

    // 5. Pythonic Interview Patterns
    {
      id: 'py29', num: 29, categoryId: 'py_algos', title: 'Two Sum in O(n) Using Dict', difficulty: 'Easy',
      prompt: 'Write `two_sum(nums, target)` returning `[i, j]` indices of two numbers summing to `target`.',
      example: 'two_sum([2, 7, 11, 15], 9) -> [0, 1]',
      keyIdea: 'Store `seen[num] = idx`; check if `target - num` is already in `seen`.',
      concepts: ['enumerate()', 'Hash map lookup', 'O(n) time'],
      starter: `def two_sum(nums, target):
    # your code here
    pass

test("Basic", two_sum([2, 7, 11, 15], 9), [0, 1])
test("Duplicates", two_sum([3, 3], 6), [0, 1])`
    },
    {
      id: 'py30', num: 30, categoryId: 'py_algos', title: 'Valid Parentheses Using List Stack', difficulty: 'Easy',
      prompt: 'Write `is_valid_parens(s)` checking balanced `()`, `[]`, `{}`.',
      example: 'is_valid_parens("({[]})") -> True',
      keyIdea: 'Map closing brackets to opening ones `{")": "(", "]": "[", "}": "{"}`; check stack top on close.',
      concepts: ['Stack', 'Dict mapping', 'Bracket matching'],
      starter: `def is_valid_parens(s):
    # your code here
    pass

test("Nested", is_valid_parens("({[]})"), True)
test("Bad order", is_valid_parens("([)]"), False)`
    },
    {
      id: 'py31', num: 31, categoryId: 'py_algos', title: 'Merge Overlapping Intervals', difficulty: 'Medium',
      prompt: 'Write `merge_intervals(intervals)` merging overlapping `[start, end]` pairs sorted by start.',
      example: 'merge_intervals([[1, 3], [2, 6], [8, 10]]) -> [[1, 6], [8, 10]]',
      keyIdea: 'Sort by `x[0]`; if `cur[0] <= out[-1][1]`, extend `out[-1][1] = max(...)`.',
      concepts: ['Sorting', 'Interval greedy', 'In-place merge'],
      starter: `def merge_intervals(intervals):
    # your code here
    pass

test("Overlaps", merge_intervals([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]])
test("Touching", merge_intervals([[1, 4], [4, 5]]), [[1, 5]])`
    },
    {
      id: 'py32', num: 32, categoryId: 'py_algos', title: 'Sliding Window Longest Unique Substring', difficulty: 'Medium',
      prompt: 'Write `longest_unique_len(s)` returning length of the longest substring with all unique characters.',
      example: 'longest_unique_len("abcabcbb") -> 3',
      keyIdea: 'Track `last_idx[ch]`; move `left = max(left, last_idx[ch] + 1)` whenever `ch` repeats inside window.',
      concepts: ['Sliding window', 'Two pointers', 'Dict index'],
      starter: `def longest_unique_len(s):
    # your code here
    pass

test("abcabcbb", longest_unique_len("abcabcbb"), 3)
test("pwwkew", longest_unique_len("pwwkew"), 3)`
    },
    {
      id: 'py33', num: 33, categoryId: 'py_algos', title: 'Binary Search with `bisect` Intuition', difficulty: 'Easy',
      prompt: 'Write `search_insert(nums, target)` returning index if found, or sorted insertion index in O(log n).',
      example: 'search_insert([1, 3, 5, 6], 2) -> 1',
      keyIdea: 'Classic binary search: when loop ends with `lo > hi`, `lo` is the exact lower-bound insert position.',
      concepts: ['Binary search', 'Lower bound', 'O(log n)'],
      starter: `def search_insert(nums, target):
    # your code here
    pass

test("Found", search_insert([1, 3, 5, 6], 5), 2)
test("Insert", search_insert([1, 3, 5, 6], 2), 1)`
    },
    {
      id: 'py34', num: 34, categoryId: 'py_algos', title: 'LRU Cache Using `OrderedDict`', difficulty: 'Medium',
      prompt: 'Implement `LRUCache(capacity)` with `.get(key)` (returning `-1` if missing) and `.put(key, val)` in O(1).',
      example: 'get moves key to end; put over capacity evicts oldest via popitem(last=False)',
      keyIdea: '`OrderedDict.move_to_end(key)` marks recently used; `popitem(last=False)` evicts LRU in O(1).',
      concepts: ['OrderedDict', 'move_to_end', 'O(1) cache'],
      starter: `from collections import OrderedDict

class LRUCache:
    # your code here
    pass

cache = LRUCache(2)
cache.put(1, 10)
cache.put(2, 20)
test("Get 1", cache.get(1), 10)
cache.put(3, 30)
test("2 evicted", cache.get(2), -1)`
    },
    {
      id: 'py35', num: 35, categoryId: 'py_algos', title: 'K-th Largest Element Using `heapq`', difficulty: 'Medium',
      prompt: 'Write `kth_largest(nums, k)` using a size-k min-heap without sorting the whole array.',
      example: 'kth_largest([3, 2, 1, 5, 6, 4], 2) -> 5',
      keyIdea: '`heapq.nlargest(k, nums)[-1]` or maintain a min-heap of size k popping smaller elements.',
      concepts: ['heapq', 'Min-heap', 'O(n log k)'],
      starter: `import heapq

def kth_largest(nums, k):
    # your code here
    pass

test("2nd largest", kth_largest([3, 2, 1, 5, 6, 4], 2), 5)
test("With dups", kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), 4)`
    }
  ],

  cheatsheets: [
    {
      title: 'Python Slicing & Unpacking',
      note: 'Negative indices count from end; [start:stop:step] never raises IndexError.',
      code: `arr = [10, 20, 30, 40, 50]
arr[-2:]     # [40, 50]
arr[::-1]    # reversed copy
head, *mid, tail = arr  # head=10, mid=[20,30,40], tail=50`
    },
    {
      title: 'Dict, Set & Counter Idioms',
      note: 'dicts preserve insertion order (3.7+); Counter makes frequency problems trivial.',
      code: `from collections import Counter, defaultdict
c = Counter("banana")          # {'a': 3, 'n': 2, 'b': 1}
groups = defaultdict(list)     # auto-creates [] on missing key
seen = dict.fromkeys([3, 1, 3]) # order-preserving unique keys`
    },
    {
      title: 'Mutable Default & Late Binding Traps',
      note: 'Two favorite Python interview gotchas.',
      code: `# Trap 1: Mutable default arg
def add(x, arr=None):
    arr = [] if arr is None else arr

# Trap 2: Loop closure binding
fns = [lambda x, i=i: i * x for i in range(4)]`
    },
    {
      title: 'Comprehensions & Generators',
      note: 'Use generator expressions () inside sum/any/all to save memory.',
      code: `even_sq = [x * x for x in range(10) if x % 2 == 0]
freq_map = {k: v for k, v in pairs if v > 0}
has_neg = any(x < 0 for x in stream)`
    },
    {
      title: 'Sorting, Heaps & Bisect',
      note: 'Python Timsort is stable (preserves relative order on equal keys).',
      code: `words.sort(key=lambda w: (-len(w), w))
import heapq
heapq.heapify(nums)           # O(n) in-place min-heap
heapq.nlargest(3, nums)`
    },
    {
      title: 'OOP Dunder Essentials',
      note: 'Implement __repr__, __eq__, __len__, __iter__ for clean Pythonic objects.',
      code: `class Box:
    def __init__(self, items): self._items = list(items)
    def __len__(self): return len(self._items)
    def __iter__(self): return iter(self._items)`
    }
  ],

  quizzes: [
    {
      id: 'pyq1', topic: 'Core Syntax',
      question: 'What is printed by `[1, 2, 3, 4][1:3]` vs `[1, 2, 3, 4][::-1]`?',
      code: `nums = [1, 2, 3, 4]\nprint(nums[1:3], nums[::-1])`,
      options: ['[2, 3, 4] [4, 3, 2, 1]', '[2, 3] [4, 3, 2, 1]', '[1, 2] [4, 3, 2]', 'IndexError'],
      answer: 1,
      explanation: 'Stop index is exclusive, so [1:3] slices indices 1 and 2 -> [2, 3]. Step -1 reverses the list.'
    },
    {
      id: 'pyq2', topic: 'Traps & Scoping',
      question: 'What does `append(1); append(2)` print with `def append(x, lst=[]):`?',
      code: `def f(x, lst=[]):\n    lst.append(x)\n    return lst\nprint(f(1), f(2))`,
      options: ['[1] [2]', '[1] [1, 2]', '[1, 2] [1, 2]', 'TypeError'],
      answer: 2,
      explanation: 'Default mutable arguments are evaluated ONCE at function definition time, so both calls share and mutate the same list object!'
    },
    {
      id: 'pyq3', topic: 'Identity vs Equality',
      question: 'What is the difference between `==` and `is` in Python?',
      code: `a = [1, 2]; b = [1, 2]\nprint(a == b, a is b)`,
      options: ['True True', 'False False', 'True False', 'False True'],
      answer: 2,
      explanation: '`==` checks value equality (via __eq__), while `is` checks object identity (`id(a) == id(b)`). Two separate lists have equal values but distinct IDs.'
    },
    {
      id: 'pyq4', topic: 'Closures',
      question: 'What does `[f() for f in [lambda: i for i in range(3)]]` evaluate to?',
      code: `funcs = [lambda: i for i in range(3)]\nprint([f() for f in funcs])`,
      options: ['[0, 1, 2]', '[2, 2, 2]', '[0, 0, 0]', 'NameError'],
      answer: 1,
      explanation: 'Classic late-binding closure! All 3 lambdas look up `i` when called after the loop finished (`i == 2`). Fix with `lambda i=i: i`.'
    },
    {
      id: 'pyq5', topic: 'Collections',
      question: 'What is the average time complexity of `x in my_set` vs `x in my_list`?',
      code: `x in set_data   # vs   x in list_data`,
      options: ['Both O(1)', 'O(log n) vs O(n)', 'O(1) vs O(n)', 'O(n) vs O(1)'],
      answer: 2,
      explanation: 'Python sets and dicts use open-addressing hash tables, giving O(1) average lookup vs O(n) linear scan for lists.'
    },
    {
      id: 'pyq6', topic: 'Collections',
      question: 'What happens with `[[]] * 3` when you append to `grid[0]`?',
      code: `grid = [[]] * 3\ngrid[0].append(99)\nprint(grid)`,
      options: ['[[99], [], []]', '[[99], [99], [99]]', '[99, [], []]', 'TypeError'],
      answer: 1,
      explanation: 'Multiplying a list copies references to the SAME inner list object 3 times! Always use `[[] for _ in range(3)]`.'
    },
    {
      id: 'pyq7', topic: 'Core Syntax',
      question: 'Which values are FALSY in Python?',
      code: `bool(val)`,
      options: ['Only False and None', 'False, None, 0, "", [], {}, set(), ()', 'Only 0, False, None', 'Strings "False" and "0"'],
      answer: 1,
      explanation: 'Empty containers ([], {}, set(), ()), empty strings (""), numeric zeros (0, 0.0), False, and None are all falsy.'
    },
    {
      id: 'pyq8', topic: 'Generators',
      question: 'What happens the SECOND time you iterate over a generator object `g`?',
      code: `g = (x * 2 for x in range(3))\nfirst = list(g)\nsecond = list(g)`,
      options: ['[0, 2, 4]', '[] (empty list)', 'StopIteration raised', 'None'],
      answer: 1,
      explanation: 'Generators are single-pass iterators; once exhausted, iterating again yields 0 items (`[]`).'
    },
    {
      id: 'pyq9', topic: 'Functions',
      question: 'Why use `@functools.wraps(fn)` when writing a Python decorator?',
      code: `@wraps(fn)\ndef wrapper(*args, **kwargs): ...`,
      options: ['Makes it 2x faster', 'Preserves __name__, __doc__, and annotations of the original function', 'Automatically caches results', 'Required syntax for decorators'],
      answer: 1,
      explanation: 'Without `@wraps(fn)`, inspecting `my_func.__name__` returns `"wrapper"`, breaking debugging, docs, and frameworks.'
    },
    {
      id: 'pyq10', topic: 'Core Syntax',
      question: 'What does `5 / 2` vs `5 // 2` vs `-5 // 2` evaluate to in Python 3?',
      code: `print(5 / 2, 5 // 2, -5 // 2)`,
      options: ['2.5 2 -2', '2.5 2 -3', '2 2 -3', '2.5 2.5 -2.5'],
      answer: 1,
      explanation: 'Single `/` is true float division (2.5); `//` is floor division toward negative infinity, so `-5 // 2 == -3`!'
    },
    {
      id: 'pyq11', topic: 'OOP',
      question: 'When should you implement `__slots__` on a Python class?',
      code: `class Point:\n    __slots__ = ("x", "y")`,
      options: ['To enable multiple inheritance', 'To avoid per-instance __dict__ and save memory for millions of instances', 'To make attributes read-only', 'To auto-serialize JSON'],
      answer: 1,
      explanation: '`__slots__` skips allocating a dynamic `__dict__` on each object, dramatically cutting RAM usage in high-volume classes.'
    },
    {
      id: 'pyq12', topic: 'Collections',
      question: 'What does `tuple([1])` vs `(1)` evaluate to?',
      code: `print(type((1)), type((1,)))`,
      options: ['Both tuple', 'int and tuple', 'tuple and int', 'SyntaxError'],
      answer: 1,
      explanation: 'A trailing comma creates a 1-element tuple `(1,)`. Without a comma, `(1)` is just parenthesized integer `1`!'
    },
    {
      id: 'pyq13', topic: 'Core Syntax',
      question: 'Which statement correctly swaps `a` and `b` in Python?',
      code: `a, b = 1, 2`,
      options: ['a <-> b', 'a, b = b, a', 'swap(a, b)', 'let a, b = b, a'],
      answer: 1,
      explanation: 'Tuple packing on the RHS and unpacking on the LHS swaps values cleanly in one expression.'
    },
    {
      id: 'pyq14', topic: 'Traps & Scoping',
      question: 'What happens if you mutate `x` inside a function without `global x`?',
      code: `x = 10\ndef inc():\n    x += 1\ninc()`,
      options: ['x becomes 11', 'UnboundLocalError', 'Returns 11 cleanly', 'Nothing happens'],
      answer: 1,
      explanation: 'Assigning to `x` anywhere in the function marks `x` as local, so `x += 1` reads an unassigned local and raises `UnboundLocalError`!'
    },
    {
      id: 'pyq15', topic: 'Algorithms',
      question: 'What kind of heap does Python `heapq` implement by default?',
      code: `import heapq\nheapq.heappush(h, 5); heapq.heappush(h, 1)\nprint(heapq.heappop(h))`,
      options: ['Max-heap (returns 5)', 'Min-heap (returns 1)', 'Balanced AVL tree', 'Double-ended queue'],
      answer: 1,
      explanation: '`heapq` always implements a min-heap (smallest item popped first). For a max-heap, push negated numbers `-val`.'
    }
  ]
};
