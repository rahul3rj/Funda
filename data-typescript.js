window.FUNDA_TRACK_DATA = window.FUNDA_TRACK_DATA || {};

window.FUNDA_TRACK_DATA.typescript = {
  id: 'typescript',
  name: 'TypeScript',
  short: 'TypeScript',
  route: '/TypeScript',
  fileExt: 'ts',
  scratchpadStarter: `// Free TypeScript Scratchpad: write real TypeScript syntax (interfaces, generics, unions, enums)!
interface TrackItem {
  id: string;
  title: string;
  lessons: number;
}

function summarize<T extends TrackItem>(items: readonly T[]): string[] {
  return items.map((item) => \`\${item.title} (\${item.lessons})\`);
}

const tracks: TrackItem[] = [
  { id: 'ts', title: 'TypeScript', lessons: 40 },
  { id: 'node', title: 'Node.js', lessons: 40 }
];

show('Summary', summarize(tracks));
test('Formats TypeScript track', summarize(tracks)[0], 'TypeScript (40)');`,

  categories: [
    { id: 'ts_basics', title: '01. Primitives, Inference & Tuples', color: '#75c6c9' },
    { id: 'ts_interfaces', title: '02. Interfaces, Types & Enums', color: '#e2aa5b' },
    { id: 'ts_narrowing', title: '03. Unions & Type Narrowing', color: '#9fd179' },
    { id: 'ts_generics', title: '04. Generics & Constraints', color: '#b2a3ef' },
    { id: 'ts_utilities', title: '05. Built-In Utility Types', color: '#e5888e' },
    { id: 'ts_functions', title: '06. Functions, Overloads & Never', color: '#e2aa5b' },
    { id: 'ts_patterns', title: '07. Type-Safe Real World Patterns', color: '#75c6c9' }
  ],

  questions: [
    // 01. Primitives, Inference & Tuples (ts1 - ts5)
    {
      id: 'ts1', num: 1, categoryId: 'ts_basics', title: 'Typed Tuple Swap', difficulty: 'Easy',
      prompt: 'Write a generic tuple function swapPair<A, B>(pair: [A, B]): [B, A] that preserves both element types and returns them swapped.',
      example: 'swapPair<number, string>([1, "ts"]) -> ["ts", 1]',
      keyIdea: 'A fixed-length tuple [A, B] preserves exact positional types at index 0 and index 1 unlike (A | B)[].',
      concepts: ['Tuples', 'Type parameters', 'Positional types'],
      starter: `function swapPair<A, B>(pair: [A, B]): [B, A] {
  // your code here
}
test("Swaps number and string", swapPair<number, string>([42, "ts"]), ["ts", 42]);
test("Swaps booleans", swapPair([true, "yes"]), ["yes", true]);`
    },
    {
      id: 'ts2', num: 2, categoryId: 'ts_basics', title: 'Safe unknown Parser', difficulty: 'Easy',
      prompt: 'Unlike `any`, `unknown` forces validation before use. Write describeUnknown(val: unknown): string returning "str:<upper>" for strings, "num:<2decimals>" for finite numbers, and "other" otherwise.',
      example: 'describeUnknown("hi") -> "str:HI"\ndescribeUnknown(3.1) -> "num:3.10"',
      keyIdea: 'Use typeof val === "string" and typeof val === "number" && Number.isFinite(val) to narrow unknown safely.',
      concepts: ['unknown vs any', 'typeof narrowing', 'Type safety'],
      starter: `function describeUnknown(val: unknown): string {
  // your code here
}
test("Formats string", describeUnknown("funda"), "str:FUNDA");
test("Formats finite number", describeUnknown(5), "num:5.00");
test("Handles NaN and objects", [describeUnknown(NaN), describeUnknown({})], ["other", "other"]);`
    },
    {
      id: 'ts3', num: 3, categoryId: 'ts_basics', title: 'Readonly Coordinate Distance', difficulty: 'Easy',
      prompt: 'Define a readonly Point2D type { readonly x: number; readonly y: number } and implement distance(a: Point2D, b: Point2D): number rounded to 2 decimals.',
      example: 'distance({ x: 0, y: 0 }, { x: 3, y: 4 }) -> 5',
      keyIdea: 'Use Math.hypot(b.x - a.x, b.y - a.y) and Number(d.toFixed(2)) without mutating readonly inputs.',
      concepts: ['readonly properties', 'Type aliases', 'Pure math'],
      starter: `type Point2D = {
  readonly x: number;
  readonly y: number;
};

function distance(a: Point2D, b: Point2D): number {
  // your code here
}
test("3-4-5 triangle", distance({ x: 0, y: 0 }, { x: 3, y: 4 }), 5);`
    },
    {
      id: 'ts4', num: 4, categoryId: 'ts_basics', title: 'Typed Tuple & Rest Collector', difficulty: 'Medium',
      prompt: 'Write formatLog(tag: string, ...lines: [string, ...string[]]): string that joins the required first message and any extra lines as "[TAG] l1 | l2".',
      example: 'formatLog("AUTH", "login", "ok") -> "[AUTH] login | ok"',
      keyIdea: 'Leading/rest tuple types [string, ...string[]] enforce at compile time that at least one line argument is passed.',
      concepts: ['Variadic tuples', 'Rest parameters', 'Non-empty tuple'],
      starter: `function formatLog(tag: string, ...lines: [string, ...string[]]): string {
  // your code here
}
test("Formats single line", formatLog("DB", "connected"), "[DB] connected");
test("Formats multiple lines", formatLog("API", "GET /users", "200 OK"), "[API] GET /users | 200 OK");`
    },
    {
      id: 'ts5', num: 5, categoryId: 'ts_basics', title: 'Template Literal Route Builder', difficulty: 'Easy',
      prompt: 'Use template literal types (`/${string}`) to write joinEndpoint(version: `v${number}`, path: `/${string}`): string returning e.g. "/api/v2/users".',
      example: 'joinEndpoint("v2", "/users") -> "/api/v2/users"',
      keyIdea: 'Template literal types constrain string formats like `v${number}` directly in the TypeScript type system.',
      concepts: ['Template literal types', 'String unions', 'API routes'],
      starter: `type ApiVersion = \`v\${number}\`;
type ApiPath = \`/\${string}\`;

function joinEndpoint(version: ApiVersion, path: ApiPath): string {
  // your code here
}
test("Builds typed endpoint", joinEndpoint("v2", "/orders"), "/api/v2/orders");`
    },

    // 02. Interfaces, Types & Enums (ts6 - ts11)
    {
      id: 'ts6', num: 6, categoryId: 'ts_interfaces', title: 'Extend Interfaces & Optional Defaults', difficulty: 'Easy',
      prompt: 'Given BaseUser { id: number; name: string } and AdminUser extending BaseUser with permissions: string[] and optional badge?: string, write formatAdmin(admin: AdminUser): string returning "<badge|ADMIN>:<name>(<count>)".',
      example: 'formatAdmin({ id: 1, name: "Ava", permissions: ["read", "write"] }) -> "ADMIN:Ava(2)"',
      keyIdea: 'Use interface inheritance (`extends`) and nullish coalescing `admin.badge ?? "ADMIN"`.',
      concepts: ['interface extends', 'Optional properties', 'Nullish coalescing'],
      starter: `interface BaseUser {
  id: number;
  name: string;
}

interface AdminUser extends BaseUser {
  permissions: string[];
  badge?: string;
}

function formatAdmin(admin: AdminUser): string {
  // your code here
}
test("Default badge", formatAdmin({ id: 1, name: "Ava", permissions: ["a", "b"] }), "ADMIN:Ava(2)");
test("Custom badge", formatAdmin({ id: 2, name: "Leo", permissions: ["all"], badge: "ROOT" }), "ROOT:Leo(1)");`
    },
    {
      id: 'ts7', num: 7, categoryId: 'ts_interfaces', title: 'Numeric & String Enum Transitions', difficulty: 'Easy',
      prompt: 'Create a string enum OrderStatus { Pending = "PENDING", Paid = "PAID", Shipped = "SHIPPED" } and write canShip(status: OrderStatus): boolean returning true only for Paid.',
      example: 'canShip(OrderStatus.Paid) -> true',
      keyIdea: 'String enums keep readable values at runtime while restricting inputs to valid enum members at compile time.',
      concepts: ['String enums', 'Domain modeling', 'Runtime values'],
      starter: `enum OrderStatus {
  Pending = "PENDING",
  Paid = "PAID",
  Shipped = "SHIPPED"
}

function canShip(status: OrderStatus): boolean {
  // your code here
}
test("Only Paid can ship", [canShip(OrderStatus.Pending), canShip(OrderStatus.Paid), canShip(OrderStatus.Shipped)], [false, true, false]);`
    },
    {
      id: 'ts8', num: 8, categoryId: 'ts_interfaces', title: 'Index Signatures & Word Tally', difficulty: 'Easy',
      prompt: 'Define interface ScoreMap { [player: string]: number } and write mergeScores(a: ScoreMap, b: ScoreMap): ScoreMap summing scores for matching players without mutating inputs.',
      example: 'mergeScores({ sam: 10 }, { sam: 5, lee: 8 }) -> { sam: 15, lee: 8 }',
      keyIdea: 'Index signatures (`[key: string]: number`) represent dynamic dictionary objects cleanly.',
      concepts: ['Index signatures', 'Immutability', 'Dictionaries'],
      starter: `interface ScoreMap {
  [player: string]: number;
}

function mergeScores(a: ScoreMap, b: ScoreMap): ScoreMap {
  // your code here
}
const s1: ScoreMap = { sam: 10, mia: 4 };
const s2: ScoreMap = { sam: 7, leo: 9 };
test("Sums scores immutably", mergeScores(s1, s2), { sam: 17, mia: 4, leo: 9 });
test("Did not mutate inputs", s1.sam, 10);`
    },
    {
      id: 'ts9', num: 9, categoryId: 'ts_interfaces', title: 'Intersection Types for Mixins', difficulty: 'Easy',
      prompt: 'Combine type WithTimestamp = { createdAt: number } and type WithId = { id: string } into type Entity = WithId & WithTimestamp. Write tagEntity<T extends object>(id: string, ts: number, payload: T): T & Entity.',
      example: 'tagEntity("u1", 100, { role: "dev" }) -> { role: "dev", id: "u1", createdAt: 100 }',
      keyIdea: 'Intersection types (`A & B`) combine multiple object shapes into a single contract.',
      concepts: ['Intersection types (&)', 'Object spread', 'Generic return types'],
      starter: `type WithId = { id: string };
type WithTimestamp = { createdAt: number };
type Entity = WithId & WithTimestamp;

function tagEntity<T extends object>(id: string, createdAt: number, payload: T): T & Entity {
  // your code here
}
test("Attaches id & timestamp", tagEntity("u9", 500, { name: "Kai" }), { name: "Kai", id: "u9", createdAt: 500 });`
    },
    {
      id: 'ts10', num: 10, categoryId: 'ts_interfaces', title: 'as const Literal Array Lookup', difficulty: 'Medium',
      prompt: 'Use `const ROLES = ["viewer", "editor", "admin"] as const` and `type Role = typeof ROLES[number]` to write roleRank(role: Role): number returning 1, 2, or 3.',
      example: 'roleRank("admin") -> 3',
      keyIdea: 'Indexed access `typeof ARRAY[number]` turns a `as const` tuple into an exact union of its literal string values.',
      concepts: ['as const', 'typeof', 'Indexed access types'],
      starter: `const ROLES = ["viewer", "editor", "admin"] as const;
type Role = (typeof ROLES)[number];

function roleRank(role: Role): number {
  // your code here
}
test("Maps role ranks", [roleRank("viewer"), roleRank("editor"), roleRank("admin")], [1, 2, 3]);`
    },
    {
      id: 'ts11', num: 11, categoryId: 'ts_interfaces', title: 'Callable Interface Rate Calculator', difficulty: 'Easy',
      prompt: 'Define an interface PricingFn { (units: number): number; currency: string } and implement createPricer(unitPrice: number, currency: string): PricingFn.',
      example: 'const p = createPricer(5, "USD"); p(3) -> 15; p.currency -> "USD"',
      keyIdea: 'TypeScript interfaces can describe callable functions with extra attached properties via Object.assign.',
      concepts: ['Call signatures', 'Hybrid types', 'Object.assign'],
      starter: `interface PricingFn {
  (units: number): number;
  currency: string;
}

function createPricer(unitPrice: number, currency: string): PricingFn {
  // your code here
}
const usd = createPricer(12, "USD");
test("Calculates total and exposes currency", [usd(3), usd.currency], [36, "USD"]);`
    },

    // 03. Unions & Type Narrowing (ts12 - ts17)
    {
      id: 'ts12', num: 12, categoryId: 'ts_narrowing', title: 'Discriminated Union Area Calculator', difficulty: 'Easy',
      prompt: 'Given Shape = { kind: "circle"; radius: number } | { kind: "rect"; width: number; height: number }, write getArea(shape: Shape): number rounded to 2 decimals.',
      example: 'getArea({ kind: "rect", width: 4, height: 5 }) -> 20',
      keyIdea: 'Switch on the literal discriminant property `shape.kind` so TypeScript narrows each branch automatically.',
      concepts: ['Discriminated unions', 'switch narrowing', 'Tag property'],
      starter: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; width: number; height: number };

function getArea(shape: Shape): number {
  // your code here
}
test("Rect area", getArea({ kind: "rect", width: 4, height: 5 }), 20);
test("Circle area", getArea({ kind: "circle", radius: 2 }), 12.57);`
    },
    {
      id: 'ts13', num: 13, categoryId: 'ts_narrowing', title: 'Custom Type Predicate Guard (`val is T`)', difficulty: 'Medium',
      prompt: 'Write isApiError(val: unknown): val is { code: number; message: string } and use it inside filterErrors(items: unknown[]) to return only valid error messages.',
      example: 'filterErrors([{ code: 500, message: "Fail" }, "bad", { code: "500" }]) -> ["Fail"]',
      keyIdea: 'A type guard returns a boolean annotated with `val is TargetType`, teaching TypeScript the narrowed shape when true.',
      concepts: ['Type predicates', 'val is T', 'Runtime validation'],
      starter: `interface ApiError {
  code: number;
  message: string;
}

function isApiError(val: unknown): val is ApiError {
  // your code here
}

function extractMessages(items: unknown[]): string[] {
  return items.filter(isApiError).map(e => e.message);
}
test("Filters valid ApiErrors only", extractMessages([null, { code: 404, message: "Missing" }, { code: "400", message: "Bad" }, { code: 500, message: "Down" }]), ["Missing", "Down"]);`
    },
    {
      id: 'ts14', num: 14, categoryId: 'ts_narrowing', title: 'in Operator Narrowing (Notifications)', difficulty: 'Easy',
      prompt: 'Given EmailMsg { to: string; subject: string } | SmsMsg { phone: string; text: string }, write formatTarget(msg: EmailMsg | SmsMsg): string using the `in` operator.',
      example: 'formatTarget({ phone: "+123", text: "Hi" }) -> "sms:+123"',
      keyIdea: '`"subject" in msg` narrows the union cleanly to EmailMsg without adding an explicit kind tag.',
      concepts: ['in operator', 'Structural narrowing', 'Union types'],
      starter: `type EmailMsg = { to: string; subject: string };
type SmsMsg = { phone: string; text: string };

function formatTarget(msg: EmailMsg | SmsMsg): string {
  // your code here
}
test("Formats email", formatTarget({ to: "a@b.com", subject: "Hi" }), "email:a@b.com");
test("Formats sms", formatTarget({ phone: "+9199", text: "OTP" }), "sms:+9199");`
    },
    {
      id: 'ts15', num: 15, categoryId: 'ts_narrowing', title: 'Result<T, E> Monadic Unwrap Helper', difficulty: 'Medium',
      prompt: 'Define Result<T, E> = { ok: true; value: T } | { ok: false; error: E }. Write mapResult<T, U, E>(res: Result<T, E>, fn: (v: T) => U): Result<U, E>.',
      example: 'mapResult({ ok: true, value: 3 }, x => x * 2) -> { ok: true, value: 6 }',
      keyIdea: 'Narrow via `if (res.ok)`: transform value in the ok branch and pass through the error branch untouched.',
      concepts: ['Result pattern', 'Typed error handling', 'Discriminated unions'],
      starter: `type Result<T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function mapResult<T, U, E>(res: Result<T, E>, fn: (v: T) => U): Result<U, E> {
  // your code here
}
test("Maps ok value", mapResult({ ok: true, value: 5 }, (x: number) => x * 10), { ok: true, value: 50 });
test("Preserves error", mapResult({ ok: false, error: "bad" }, (x: number) => x * 10), { ok: false, error: "bad" });`
    },
    {
      id: 'ts16', num: 16, categoryId: 'ts_narrowing', title: 'Assertion Function (`asserts cond`)', difficulty: 'Medium',
      prompt: 'Write assertNonNull<T>(val: T, name?: string): asserts val is NonNullable<T> that throws Error("<name> is required") if val is null or undefined.',
      example: 'assertNonNull(null, "token") throws Error("token is required")',
      keyIdea: 'Assertion signatures `asserts x is T` narrow subsequent code in the caller scope whenever the function returns without throwing.',
      concepts: ['asserts signature', 'NonNullable<T>', 'Control flow analysis'],
      starter: `function assertNonNull<T>(val: T, name: string = "value"): asserts val is NonNullable<T> {
  // your code here
}
let threw = "";
try { assertNonNull(undefined, "apiKey"); } catch (e) { threw = (e as Error).message; }
test("Throws informative message", threw, "apiKey is required");
let passed = true;
try { assertNonNull("abc", "apiKey"); } catch { passed = false; }
test("Passes for non-null", passed, true);`
    },
    {
      id: 'ts17', num: 17, categoryId: 'ts_narrowing', title: 'instanceof & Error Normalizer', difficulty: 'Easy',
      prompt: 'In JS/TS `catch (err)` catches `unknown` (any thrown value, even strings or numbers). Write getErrorMessage(err: unknown): string handling Error instances, strings, objects with `.message`, and fallbacks.',
      example: 'getErrorMessage(new Error("oops")) -> "oops"\ngetErrorMessage("raw fail") -> "raw fail"',
      keyIdea: 'Check `err instanceof Error`, `typeof err === "string"`, then inspect `"message" in err` when `typeof err === "object" && err !== null`.',
      concepts: ['catch unknown', 'instanceof', 'Safe error extraction'],
      starter: `function getErrorMessage(err: unknown): string {
  // your code here
}
test("Error instance", getErrorMessage(new TypeError("bad type")), "bad type");
test("Thrown string", getErrorMessage("network down"), "network down");
test("Fallback", getErrorMessage(404), "Unknown error");`
    },

    // 04. Generics & Constraints (ts18 - ts23)
    {
      id: 'ts18', num: 18, categoryId: 'ts_generics', title: 'Safe Property Getter with keyof', difficulty: 'Easy',
      prompt: 'Write pluckProp<T, K extends keyof T>(obj: T, key: K): T[K] and pluckAll<T, K extends keyof T>(items: readonly T[], key: K): T[K][].',
      example: 'pluckAll([{ id: 1 }, { id: 2 }], "id") -> [1, 2]',
      keyIdea: '`K extends keyof T` guarantees at compile time that key exists on T, and `T[K]` preserves the exact property type.',
      concepts: ['keyof', 'Indexed lookup T[K]', 'Generic arrays'],
      starter: `function pluckProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  // your code here
}
function pluckAll<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  // your code here
}
const users = [{ id: 1, name: "A" }, { id: 2, name: "B" }];
test("Gets single prop", pluckProp(users[0], "name"), "A");
test("Plucks column", pluckAll(users, "id"), [1, 2]);`
    },
    {
      id: 'ts19', num: 19, categoryId: 'ts_generics', title: 'Generic Key-Selector GroupBy', difficulty: 'Medium',
      prompt: 'Write groupByKey<T, K extends string | number>(items: readonly T[], selector: (item: T) => K): Partial<Record<K, T[]>> (returning a plain object mapping each selected key to matching items).',
      example: 'groupByKey(["ant", "ape", "bat"], s => s[0]) -> { a: ["ant", "ape"], b: ["bat"] }',
      keyIdea: 'Compute key = selector(item), initialize bucket array if absent, and push item while keeping return type strongly typed.',
      concepts: ['Generic inference', 'Record<K, V>', 'Higher-order generics'],
      starter: `function groupByKey<T, K extends string | number>(
  items: readonly T[],
  selector: (item: T) => K
): Record<string, T[]> {
  // your code here
}
const words = ["ant", "ape", "bat", "cat", "car"];
test("Groups by first char", groupByKey(words, (w) => w[0]), { a: ["ant", "ape"], b: ["bat"], c: ["cat", "car"] });`
    },
    {
      id: 'ts20', num: 20, categoryId: 'ts_generics', title: 'Generic Stack<T> Data Structure', difficulty: 'Easy',
      prompt: 'Implement class Stack<T> with push(item: T): void, pop(): T | undefined, peek(): T | undefined, and get size(): number.',
      example: 'const s = new Stack<number>(); s.push(10); s.peek() -> 10',
      keyIdea: 'Keep an encapsulated `private items: T[] = []` array inside the generic class.',
      concepts: ['Generic classes', 'Access modifiers', 'Getters'],
      starter: `class Stack<T> {
  // your code here
}
const st = new Stack<string>();
st.push("a");
st.push("b");
test("Peek returns top", st.peek(), "b");
test("Pop returns top", st.pop(), "b");
test("Size updates", st.size, 1);`
    },
    {
      id: 'ts21', num: 21, categoryId: 'ts_generics', title: 'Generic Constrained Length Helper', difficulty: 'Easy',
      prompt: 'Using interface HasLength { length: number }, write longest<T extends HasLength>(a: T, b: T): T returning whichever value has greater `.length` (works on strings AND arrays!).',
      example: 'longest("hi", "hello") -> "hello"\nlongest([1], [1, 2]) -> [1, 2]',
      keyIdea: 'Generic constraint `T extends { length: number }` works cleanly on any type exposing `.length` while returning the exact original type T.',
      concepts: ['Generic constraints', 'Structural typing', 'Type preservation'],
      starter: `interface HasLength {
  length: number;
}

function longest<T extends HasLength>(a: T, b: T): T {
  // your code here
}
test("Works on strings", longest("js", "typescript"), "typescript");
test("Works on arrays", longest([1, 2, 3], [9]), [1, 2, 3]);`
    },
    {
      id: 'ts22', num: 22, categoryId: 'ts_generics', title: 'Generic Typed Cache<K, V>', difficulty: 'Medium',
      prompt: 'Build class TypedStore<K, V> backed by Map<K, V> with set(k: K, v: V): this, get(k: K): V | undefined, and getOrInsert(k: K, factory: () => V): V.',
      example: 'store.getOrInsert("cfg", () => ({ port: 3000 }))',
      keyIdea: 'In getOrInsert, check `this.map.has(k)` instead of truthiness so cached `0`, `false`, or `""` values are never recomputed.',
      concepts: ['Multiple type params', 'Fluent `this` type', 'Lazy factory'],
      starter: `class TypedStore<K, V> {
  // your code here
}
let builds = 0;
const store = new TypedStore<string, number>();
const v1 = store.getOrInsert("zero", () => { builds++; return 0; });
const v2 = store.getOrInsert("zero", () => { builds++; return 99; });
test("Caches falsy 0 properly", [v1, v2, builds], [0, 0, 1]);`
    },
    {
      id: 'ts23', num: 23, categoryId: 'ts_generics', title: 'Merge Two Typed Objects Safely', difficulty: 'Easy',
      prompt: 'Write extendObject<T extends object, U extends object>(base: T, extra: U): T & U returning a new combined object.',
      example: 'extendObject({ a: 1 }, { b: "x" }) -> { a: 1, b: "x" }',
      keyIdea: 'Constrain both generics to `object` so primitive values are caught by TS while spread returns `T & U`.',
      concepts: ['Generic constraints', 'Intersection return', 'Type inference'],
      starter: `function extendObject<T extends object, U extends object>(base: T, extra: U): T & U {
  // your code here
}
test("Combines two shapes", extendObject({ id: 1 }, { active: true }), { id: 1, active: true });`
    },

    // 05. Built-In Utility Types (ts24 - ts29)
    {
      id: 'ts24', num: 24, categoryId: 'ts_utilities', title: 'Partial<T> State Updater', difficulty: 'Easy',
      prompt: 'Using Partial<T>, write applyPatch<T extends object>(current: T, patch: Partial<T>): T returning a new object without mutating current.',
      example: 'applyPatch({ theme: "dark", fontSize: 13 }, { fontSize: 15 }) -> { theme: "dark", fontSize: 15 }',
      keyIdea: 'Partial<T> turns every property of T optional for safe immutable update helpers.',
      concepts: ['Partial<T>', 'Immutable updates', 'Mapped types'],
      starter: `interface Settings {
  theme: "dark" | "light";
  fontSize: number;
  lineNumbers: boolean;
}

function applyPatch<T extends object>(current: T, patch: Partial<T>): T {
  // your code here
}
const base: Settings = { theme: "dark", fontSize: 13, lineNumbers: true };
test("Patches subset cleanly", applyPatch(base, { fontSize: 16 }), { theme: "dark", fontSize: 16, lineNumbers: true });
test("Leaves original unchanged", base.fontSize, 13);`
    },
    {
      id: 'ts25', num: 25, categoryId: 'ts_utilities', title: 'Implement pickKeys Using Pick<T, K>', difficulty: 'Medium',
      prompt: 'Write pickKeys<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Pick<T, K> that returns a new object containing only the specified keys that exist on obj.',
      example: 'pickKeys({ id: 1, name: "Ava", secret: "x" }, ["id", "name"]) -> { id: 1, name: "Ava" }',
      keyIdea: 'Loop through keys and check `key in obj` while asserting result as `Pick<T, K>`.',
      concepts: ['Pick<T, K>', 'keyof', 'DTO projection'],
      starter: `function pickKeys<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Pick<T, K> {
  // your code here
}
const user = { id: 1, name: "Ava", passwordHash: "secret" };
test("Picks safe public fields", pickKeys(user, ["id", "name"]), { id: 1, name: "Ava" });`
    },
    {
      id: 'ts26', num: 26, categoryId: 'ts_utilities', title: 'Implement omitKeys Using Omit<T, K>', difficulty: 'Medium',
      prompt: 'Write omitKeys<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Omit<T, K> returning a shallow copy of obj without the excluded keys.',
      example: 'omitKeys({ id: 1, token: "abc" }, ["token"]) -> { id: 1 }',
      keyIdea: 'Use a Set of keys to skip while copying entries from Object.keys(obj).',
      concepts: ['Omit<T, K>', 'Sanitization', 'Mapped types'],
      starter: `function omitKeys<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Omit<T, K> {
  // your code here
}
const record = { id: 9, email: "a@b.com", secret: "xyz" };
test("Omits sensitive field", omitKeys(record, ["secret"]), { id: 9, email: "a@b.com" });`
    },
    {
      id: 'ts27', num: 27, categoryId: 'ts_utilities', title: 'Record<K, V> Map Values Transformer', difficulty: 'Medium',
      prompt: 'Write mapRecord<K extends string, V, U>(rec: Record<K, V>, fn: (val: V, key: K) => U): Record<K, U> preserving every key while transforming values.',
      example: 'mapRecord({ a: 2, b: 5 }, n => n * 10) -> { a: 20, b: 50 }',
      keyIdea: 'Iterate Object.keys(rec) as K[], apply fn(rec[k], k), and assign into a fresh Record<K, U>.',
      concepts: ['Record<K, V>', 'Object mapping', 'Generic transform'],
      starter: `function mapRecord<K extends string, V, U>(
  rec: Record<K, V>,
  fn: (val: V, key: K) => U
): Record<K, U> {
  // your code here
}
test("Transforms values with keys", mapRecord({ apples: 2, pears: 3 }, (n, k) => \`\${k}:\${n * 2}\`), { apples: "apples:4", pears: "pears:6" });`
    },
    {
      id: 'ts28', num: 28, categoryId: 'ts_utilities', title: 'Required<T> Config Defaults Resolver', difficulty: 'Easy',
      prompt: 'Using Partial<T> and Required<T>, write resolveConfig<T extends object>(defaults: Required<T>, overrides?: Partial<T>): Required<T>.',
      example: 'resolveConfig({ retries: 3, timeout: 5000 }, { retries: 5 }) -> { retries: 5, timeout: 5000 }',
      keyIdea: 'Ignore `undefined` keys inside overrides so passing `{ retries: undefined }` does not clobber a valid default!',
      concepts: ['Required<T>', 'Partial<T>', 'Default merging'],
      starter: `interface HttpOpts {
  retries?: number;
  timeoutMs?: number;
}

function resolveConfig<T extends object>(defaults: Required<T>, overrides: Partial<T> = {}): Required<T> {
  // your code here
}
test("Merges overrides safely", resolveConfig<HttpOpts>({ retries: 3, timeoutMs: 2000 }, { retries: 5, timeoutMs: undefined }), { retries: 5, timeoutMs: 2000 });`
    },
    {
      id: 'ts29', num: 29, categoryId: 'ts_utilities', title: 'ReturnType & Parameters Wrapper', difficulty: 'Medium',
      prompt: 'Given any function fn, use `Parameters<F>` and `ReturnType<F>` to write onceTyped<F extends (...args: any[]) => any>(fn: F): (...args: Parameters<F>) => ReturnType<F> that runs fn only once and caches the result.',
      example: 'const init = onceTyped((n: number) => n * 2); init(5) === 10; init(99) === 10',
      keyIdea: '`Parameters<F>` extracts a tuple of argument types and `ReturnType<F>` extracts the return type cleanly.',
      concepts: ['Parameters<F>', 'ReturnType<F>', 'Inferring function types'],
      starter: `function onceTyped<F extends (...args: any[]) => any>(fn: F): (...args: Parameters<F>) => ReturnType<F> {
  // your code here
}
let runs = 0;
const boot = onceTyped((name: string) => { runs++; return "boot:" + name; });
test("Runs once and preserves return", [boot("app"), boot("other"), runs], ["boot:app", "boot:app", 1]);`
    },

    // 06. Functions, Overloads & Never (ts30 - ts35)
    {
      id: 'ts30', num: 30, categoryId: 'ts_functions', title: 'Function Overloads for Parse', difficulty: 'Medium',
      prompt: 'Write TypeScript function overloads for coerceInput(val: number): string and coerceInput(val: string): number so numbers format as string and numeric strings parse into numbers.',
      example: 'coerceInput(42) -> "42"\ncoerceInput("42") -> 42',
      keyIdea: 'Declare overload signatures first, then one broader implementation signature `function coerceInput(val: number | string): number | string`.',
      concepts: ['Function overloads', 'Type mapping', 'Implementation signature'],
      starter: `function coerceInput(val: number): string;
function coerceInput(val: string): number;
function coerceInput(val: number | string): number | string {
  // your code here
}
test("Number to string", coerceInput(42), "42");
test("String to number", coerceInput("99"), 99);`
    },
    {
      id: 'ts31', num: 31, categoryId: 'ts_functions', title: 'Exhaustive Switch with `never`', difficulty: 'Medium',
      prompt: 'Create assertNever(x: never): never and implement describeAction(action: Action): string for { type: "INC"; by: number } | { type: "DEC"; by: number } | { type: "RESET" } using assertNever in default.',
      example: 'describeAction({ type: "INC", by: 3 }) -> "+3"',
      keyIdea: 'Assigning the default case to `never` guarantees TypeScript flags a compile error if someone later adds a new union variant and forgets to handle it.',
      concepts: ['never type', 'Exhaustiveness check', 'Reducer patterns'],
      starter: `type Action =
  | { type: "INC"; by: number }
  | { type: "DEC"; by: number }
  | { type: "RESET" };

function assertNever(x: never): never {
  throw new Error("Unexpected variant: " + JSON.stringify(x));
}

function describeAction(action: Action): string {
  // your code here
}
test("Handles all actions", [describeAction({ type: "INC", by: 5 }), describeAction({ type: "DEC", by: 2 }), describeAction({ type: "RESET" })], ["+5", "-2", "0"]);`
    },
    {
      id: 'ts32', num: 32, categoryId: 'ts_functions', title: 'Typed Left-to-Right Pipe(x, fn1, fn2)', difficulty: 'Medium',
      prompt: 'Write overloaded pipeValue<A>(val: A): A, pipeValue<A, B>(val: A, f1: (a: A) => B): B, pipeValue<A, B, C>(val: A, f1: (a: A) => B, f2: (b: B) => C): C, etc.',
      example: 'pipeValue("  ts ", s => s.trim(), s => s.toUpperCase()) -> "TS"',
      keyIdea: 'Use overloads for strict type flow across steps and `fns.reduce((acc, fn) => fn(acc), val)` in the implementation.',
      concepts: ['Variadic overloads', 'Function composition', 'Data pipelines'],
      starter: `function pipeValue<A, B>(val: A, f1: (a: A) => B): B;
function pipeValue<A, B, C>(val: A, f1: (a: A) => B, f2: (b: B) => C): C;
function pipeValue(val: unknown, ...fns: Array<(arg: any) => any>): unknown {
  // your code here
}
test("Pipes types cleanly", pipeValue("  funda  ", (s) => s.trim(), (s) => s.length), 5);`
    },
    {
      id: 'ts33', num: 33, categoryId: 'ts_functions', title: 'Typed Async Wrapper (tryCatchAsync)', difficulty: 'Medium',
      prompt: 'Write async safeCall<T>(promise: Promise<T>): Promise<[T, null] | [null, Error]> that converts rejected Promises into tuple results without throwing.',
      example: 'await safeCall(Promise.resolve(7)) -> [7, null]',
      keyIdea: 'Normalize non-Error rejections with `err instanceof Error ? err : new Error(String(err))`.',
      concepts: ['Async tuples', 'Error-as-value', 'Promise<T>'],
      starter: `async function safeCall<T>(promise: Promise<T>): Promise<[T, null] | [null, Error]> {
  // your code here
}
safeCall(Promise.resolve(42)).then(r => test("Resolves [value, null]", r, [42, null]));
safeCall(Promise.reject("boom")).then(([val, err]) => test("Captures error tuple", val === null && err?.message === "boom", true));`
    },
    {
      id: 'ts34', num: 34, categoryId: 'ts_functions', title: 'Typed Readonly Tuple Reducer', difficulty: 'Easy',
      prompt: 'Write sumNumbers(nums: readonly number[]): number and confirm it accepts `as const` readonly tuples cleanly without mutating them.',
      example: 'const tuple = [10, 20, 30] as const; sumNumbers(tuple) -> 60',
      keyIdea: 'Declaring parameter as `readonly number[]` makes functions accept both mutable arrays and `as const` readonly tuples.',
      concepts: ['readonly arrays', 'Variance', 'as const'],
      starter: `function sumNumbers(nums: readonly number[]): number {
  // your code here
}
const tuple = [5, 10, 15] as const;
test("Accepts readonly tuple", sumNumbers(tuple), 30);`
    },
    {
      id: 'ts35', num: 35, categoryId: 'ts_functions', title: 'Extract Array Element Type Helper', difficulty: 'Easy',
      prompt: 'Define conditional type ElemOf<T> = T extends readonly (infer E)[] ? E : T. Write firstOrSelf<T>(val: T): ElemOf<T> | undefined.',
      example: 'firstOrSelf([10, 20]) -> 10\nfirstOrSelf("solo") -> "solo"',
      keyIdea: 'Use `Array.isArray(val)` at runtime paired with conditional type `infer E` for the return contract.',
      concepts: ['Conditional types', 'infer keyword', 'Runtime parity'],
      starter: `type ElemOf<T> = T extends readonly (infer E)[] ? E : T;

function firstOrSelf<T>(val: T): ElemOf<T> | undefined {
  // your code here
}
test("Unwraps array element", firstOrSelf(["a", "b"]), "a");
test("Returns non-array directly", firstOrSelf(99), 99);`
    },

    // 07. Type-Safe Real World Patterns (ts36 - ts40)
    {
      id: 'ts36', num: 36, categoryId: 'ts_patterns', title: 'Typed Event Emitter Map', difficulty: 'Hard',
      prompt: 'Define interface EventMap { login: { userId: string }; logout: { reason: string } }. Build TypedBus<Events extends Record<string, any>> with on<K extends keyof Events>(event: K, fn: (payload: Events[K]) => void) and emit<K extends keyof Events>(event: K, payload: Events[K]).',
      example: 'bus.on("login", p => p.userId)',
      keyIdea: 'Mapping event names to payload types via `Events[K]` gives autocomplete and payload checking across every subscriber.',
      concepts: ['Typed EventEmitter', 'Mapped generics', 'Event contracts'],
      starter: `interface AppEvents {
  login: { user: string };
  score: { points: number };
}

class TypedBus<Events extends Record<string, any>> {
  // your code here
}
const bus = new TypedBus<AppEvents>();
const log: string[] = [];
bus.on("login", (p) => log.push(p.user));
bus.on("score", (p) => log.push(String(p.points)));
bus.emit("login", { user: "rahul" });
bus.emit("score", { points: 100 });
test("Dispatches typed payloads", log, ["rahul", "100"]);`
    },
    {
      id: 'ts37', num: 37, categoryId: 'ts_patterns', title: 'Strict State Machine Transitioner', difficulty: 'Medium',
      prompt: 'Model RequestState<T> = { status: "idle" } | { status: "loading" } | { status: "success"; data: T } | { status: "error"; message: string } and write renderState<T>(st: RequestState<T>, fmt: (d: T) => string): string.',
      example: 'renderState({ status: "loading" }, ...) -> "Loading..."',
      keyIdea: 'Illegal states (like `isLoading: true` + `error: "..."`) become impossible when modeled as discriminated unions!',
      concepts: ['State machines', 'Make impossible states impossible', 'UI state'],
      starter: `type RequestState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function renderState<T>(state: RequestState<T>, format: (d: T) => string): string {
  // your code here
}
test("Renders all states", [
  renderState<number>({ status: "idle" }, String),
  renderState<number>({ status: "loading" }, String),
  renderState<number>({ status: "success", data: 7 }, (n) => \`OK:\${n}\`),
  renderState<number>({ status: "error", message: "Timeout" }, String)
], ["Ready", "Loading...", "OK:7", "Error: Timeout"]);`
    },
    {
      id: 'ts38', num: 38, categoryId: 'ts_patterns', title: 'Typed Deep Readonly Freeze Helper', difficulty: 'Medium',
      prompt: 'Define `type DeepReadonly<T> = { readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K] }` and implement freezeDeep<T extends object>(obj: T): DeepReadonly<T>.',
      example: 'const cfg = freezeDeep({ db: { port: 5432 } }); Object.isFrozen(cfg.db) -> true',
      keyIdea: 'Recursively call Object.freeze on nested objects while returning DeepReadonly<T> so compile-time and runtime immutability match.',
      concepts: ['Recursive mapped types', 'DeepReadonly<T>', 'Object.freeze'],
      starter: `type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
};

function freezeDeep<T extends object>(obj: T): DeepReadonly<T> {
  // your code here
}
const cfg = freezeDeep({ api: { retries: 2 } });
test("Freezes nested objects", Object.isFrozen(cfg) && Object.isFrozen(cfg.api), true);`
    },
    {
      id: 'ts39', num: 39, categoryId: 'ts_patterns', title: 'Typed Validator Combinator (Schema<T>)', difficulty: 'Hard',
      prompt: 'Write type Parser<T> = (input: unknown) => T | null, and build stringParser(), numberParser(), and objectParser<T extends Record<string, any>>(shape: { [K in keyof T]: Parser<T[K]> }): Parser<T>.',
      example: 'const parseUser = objectParser({ name: stringParser(), age: numberParser() });',
      keyIdea: 'This mini Zod-like pattern maps each property parser `[K in keyof T]: Parser<T[K]>` directly to output type `T`!',
      concepts: ['Mapped types', 'Runtime schema validation', 'Zod pattern'],
      starter: `type Parser<T> = (input: unknown) => T | null;

const stringParser = (): Parser<string> => (v) => typeof v === "string" ? v : null;
const numberParser = (): Parser<number> => (v) => typeof v === "number" && Number.isFinite(v) ? v : null;

function objectParser<T extends Record<string, any>>(
  shape: { [K in keyof T]: Parser<T[K]> }
): Parser<T> {
  // your code here
}
const parseUser = objectParser({ name: stringParser(), level: numberParser() });
test("Parses valid object", parseUser({ name: "Funda", level: 5 }), { name: "Funda", level: 5 });
test("Rejects invalid field", parseUser({ name: "Funda", level: "5" }), null);`
    },
    {
      id: 'ts40', num: 40, categoryId: 'ts_patterns', title: 'Builder Pattern with Fluent Method Types', difficulty: 'Hard',
      prompt: 'Build class QueryBuilder<Row extends object> supporting .select<K extends keyof Row>(...fields: K[]) and .limit(n: number) and .build() returning { fields: string[], limit: number | null }.',
      example: 'new QueryBuilder<User>().select("id", "name").limit(10).build()',
      keyIdea: 'Returning `this` (or storing selected fields cleanly) enables fluent, IDE-autocompleted queries checked against `keyof Row`.',
      concepts: ['Builder pattern', 'keyof Row', 'Fluent TypeScript APIs'],
      starter: `interface UserRow {
  id: number;
  name: string;
  role: string;
}

class QueryBuilder<Row extends object> {
  // your code here
}
const q = new QueryBuilder<UserRow>().select("id", "role").limit(5).build();
test("Builds typed query spec", q, { fields: ["id", "role"], limit: 5 });`
    }
  ],

  cheatsheets: [
    {
      title: '1. Core Types & Tuples',
      note: 'Prefer unknown over any so TypeScript enforces narrowing before property access.',
      code: `let id: string | number = 101;
let pair: [string, number] = ['ts', 5];
let raw: unknown = JSON.parse('{}');`
    },
    {
      title: '2. Type Guards & Narrowing',
      note: 'Custom predicates (`x is T`) teach TS how to narrow runtime checks.',
      code: `function isStr(x: unknown): x is string {
  return typeof x === 'string';
}
type Event = { kind: 'click'; x: number } | { kind: 'key'; code: string };`
    },
    {
      title: '3. Generics & keyof Constraints',
      note: 'Preserve relationship between inputs and outputs with <T, K extends keyof T>.',
      code: `function get<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}`
    },
    {
      title: '4. Essential Utility Types',
      note: 'Transform existing types instead of duplicating interfaces.',
      code: `Partial<User>            // all fields optional
Required<User>           // all fields required
Readonly<User>           // immutable properties
Pick<User, 'id' | 'name'>
Omit<User, 'password'>
Record<'en' | 'hi', string>`
    },
    {
      title: '5. Conditional Types & infer',
      note: 'Extract inner types like ReturnType<F> or array element types.',
      code: `type Unwrap<T> = T extends Promise<infer U> ? U : T;
type Elem<T> = T extends readonly (infer E)[] ? E : never;`
    },
    {
      title: '6. Exhaustiveness with never',
      note: 'Catch unhandled union variants at compile time.',
      code: `function assertNever(x: never): never {
  throw new Error('Unhandled: ' + x);
}`
    }
  ],

  quizzes: [
    {
      id: 'tsq1', topic: 'Types & Safety',
      question: 'What is the key difference between `any` and `unknown` in TypeScript?',
      options: ['They are identical aliases', '`unknown` requires type narrowing before you access properties or call it, while `any` disables type checking', '`any` throws at runtime', '`unknown` only accepts objects'],
      answer: 1,
      explanation: '`unknown` is the type-safe top type: any value can be assigned to it, but TS prevents operations on it until narrowed.'
    },
    {
      id: 'tsq2', topic: 'Types & Safety',
      question: 'What does adding `as const` to `const modes = ["read", "write"] as const` do?',
      options: ['Freezes the array at runtime automatically', 'Narrows the type from string[] to readonly ["read", "write"] tuple', 'Prevents JSON serialization', 'Converts strings to enums'],
      answer: 1,
      explanation: '`as const` applies compile-time `readonly` and preserves exact literal values like `"read"` instead of widening to `string`.'
    },
    {
      id: 'tsq3', topic: 'Interfaces & Unions',
      question: 'What happens to a `type` or `interface` after TypeScript compiles to JavaScript?',
      options: ['They stay as hidden classes', 'They are completely erased and emit zero runtime JavaScript', 'They auto-validate API inputs at runtime', 'They turn into Maps'],
      answer: 1,
      explanation: 'TypeScript types, interfaces, and generics exist strictly at compile time and are stripped during compilation.'
    },
    {
      id: 'tsq4', topic: 'Interfaces & Unions',
      question: 'Which feature allows `interface Box` declared twice in the same scope to combine properties?',
      options: ['Type intersection', 'Declaration merging', 'Structural overriding', 'Const assertions'],
      answer: 1,
      explanation: 'Interfaces support declaration merging; type aliases cannot be redeclared with the same name.'
    },
    {
      id: 'tsq5', topic: 'Narrowing',
      question: 'What does the return annotation `val is User` tell the TypeScript compiler?',
      options: ['val equals User at compile time', 'When the function returns true, narrow `val` to `User` in the caller branch', 'It throws if val is not a User', 'It clones val as User'],
      answer: 1,
      explanation: 'Type predicates connect runtime boolean checks directly to TypeScript control-flow narrowing.'
    },
    {
      id: 'tsq6', topic: 'Narrowing',
      question: 'Why use `assertNever(action)` in the `default` branch of a `switch (action.kind)`?',
      options: ['To speed up switches at runtime', 'So adding a new union member later triggers a compile-time error if forgotten', 'To convert enums to strings', 'To suppress null errors'],
      answer: 1,
      explanation: 'Only the empty `never` type can pass into `assertNever(x: never)`, proving all union variants are handled.'
    },
    {
      id: 'tsq7', topic: 'Generics',
      question: 'What type does `keyof { id: number; name: string }` evaluate to?',
      options: ['string', '"id" | "name"', '["id", "name"]', 'number | string'],
      answer: 1,
      explanation: '`keyof` produces a union of all public property key literals of the type.'
    },
    {
      id: 'tsq8', topic: 'Generics',
      question: 'Why constrain a generic with `<T extends { id: string }>`?',
      options: ['It forces T to have ONLY the property id', 'It ensures any passed type has at least `id: string` while preserving all other fields of T', 'It turns T into a class', 'It makes id optional'],
      answer: 1,
      explanation: 'Constraints set a minimum required shape without losing the caller’s full specific type `T`.'
    },
    {
      id: 'tsq9', topic: 'Utility Types',
      question: 'Which utility type removes specific keys from an object type?',
      options: ['Exclude<T, K>', 'Omit<T, K>', 'Extract<T, K>', 'NonNullable<T>'],
      answer: 1,
      explanation: '`Omit<T, K>` removes properties from an object type; `Exclude<T, U>` removes members from a union type.'
    },
    {
      id: 'tsq10', topic: 'Utility Types',
      question: 'What is the difference between `Omit<T, K>` and `Exclude<T, U>`?',
      options: ['Omit works on object properties; Exclude works on union members', 'They are identical', 'Exclude only works on classes', 'Omit keeps only K'],
      answer: 0,
      explanation: '`Omit` takes an object type and keys to drop; `Exclude` filters a union type.'
    },
    {
      id: 'tsq11', topic: 'Utility Types',
      question: 'What does `ReturnType<() => Promise<string>>` produce?',
      options: ['string', 'Promise<string>', 'void', 'unknown'],
      answer: 1,
      explanation: '`ReturnType<F>` returns the exact return type (`Promise<string>`); combine with `Awaited<...>` to unwrap to `string`.'
    },
    {
      id: 'tsq12', topic: 'Advanced Types',
      question: 'What keyword inside a conditional type extracts an inner type variable dynamically?',
      options: ['extract', 'typeof', 'infer', 'keyof'],
      answer: 2,
      explanation: '`infer` introduces a type variable inside the `extends` clause of a conditional type (e.g. `T extends Promise<infer R> ? R : T`).'
    },
    {
      id: 'tsq13', topic: 'Advanced Types',
      question: 'What does the `satisfies` operator (introduced in TS 4.9) let you do?',
      options: ['Cast any type forcibly like `as any`', 'Validate an expression matches a type WITHOUT widening away its narrower inferred literal types', 'Generate runtime type checks', 'Disable strictNullChecks locally'],
      answer: 1,
      explanation: '`expr satisfies Type` verifies compatibility while keeping exact property/literal inference intact.'
    },
    {
      id: 'tsq14', topic: 'Functions',
      question: 'In function overloads, are callers allowed to invoke the implementation signature directly?',
      options: ['Yes, always', 'No, callers can only match the public overload signatures above the implementation', 'Only with `as any`', 'Only for async functions'],
      answer: 1,
      explanation: 'The implementation signature stays internal; only the overload declarations above it form the public call signatures.'
    },
    {
      id: 'tsq15', topic: 'Functions',
      question: 'What does the `never` return type indicate on a function?',
      options: ['It returns undefined implicitly', 'The function never finishes normally (always throws or loops forever)', 'It returns null', 'It runs asynchronously'],
      answer: 1,
      explanation: '`never` means a function never reaches an end return point (e.g., always throws an Error).'
    }
  ]
};
