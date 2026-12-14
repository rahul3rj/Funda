window.FUNDA_TRACK_DATA = window.FUNDA_TRACK_DATA || {};

window.FUNDA_TRACK_DATA.nodejs = {
  id: 'nodejs',
  name: 'Node.js',
  short: 'Node.js',
  route: '/NodeJs',
  fileExt: 'js',
  scratchpadStarter: `// Free Node.js Scratchpad: built-in Node shims (fs, path, events, crypto, Buffer, process) work right here!
const path = require('node:path');
const fs = require('node:fs');
const { EventEmitter } = require('node:events');

const bus = new EventEmitter();
bus.on('ready', (msg) => console.log('Event:', msg));
bus.emit('ready', 'Node.js sandbox active!');

fs.writeFileSync('/app/hello.json', JSON.stringify({ framework: 'Node.js', ok: true }));
show('Virtual File', JSON.parse(fs.readFileSync('/app/hello.json', 'utf8')));

const buf = Buffer.from('funda', 'utf8');
test('Base64 roundtrip', Buffer.from(buf.toString('base64'), 'base64').toString('utf8'), 'funda');`,

  categories: [
    { id: 'n_process', title: '01. Process, CLI & Env', color: '#9fd179' },
    { id: 'n_path', title: '02. Path, URLs & Routing', color: '#75c6c9' },
    { id: 'n_buffer', title: '03. Buffers & Binary Data', color: '#e2aa5b' },
    { id: 'n_fs', title: '04. File System (fs)', color: '#b2a3ef' },
    { id: 'n_events', title: '05. EventEmitter & Patterns', color: '#e5888e' },
    { id: 'n_streams', title: '06. Streams, Async & Pool', color: '#75c6c9' },
    { id: 'n_http', title: '07. HTTP, Middleware & Crypto', color: '#9fd179' }
  ],

  questions: [
    // 01. Process, CLI & Env (n1 - n5)
    {
      id: 'n1', num: 1, categoryId: 'n_process', title: 'Parse CLI Flags from process.argv', difficulty: 'Easy',
      prompt: 'Node passes CLI arguments in process.argv (skipping the first two entries: node path and script path). Write parseFlags(argv) that converts ["--port=3000", "--watch", "--mode", "prod"] into { port: "3000", watch: true, mode: "prod" }.',
      example: 'parseFlags(["node", "app.js", "--port=8080", "--verbose"]) -> { port: "8080", verbose: true }',
      keyIdea: 'Slice argv.slice(2). For tokens starting with "--", split on "=" first; otherwise check if the next token is a value (does not start with "--") or default to true.',
      concepts: ['process.argv', 'CLI parsing', 'Key-value normalization'],
      starter: `function parseFlags(argv) {
  // your code here (remember argv[0] and argv[1] are node & script)
}
test("Equals and boolean flags", parseFlags(["node", "index.js", "--port=3000", "--watch"]), { port: "3000", watch: true });
test("Space-separated value", parseFlags(["node", "index.js", "--mode", "prod", "--dry"]), { mode: "prod", dry: true });`
    },
    {
      id: 'n2', num: 2, categoryId: 'n_process', title: 'Parse .env Config String', difficulty: 'Easy',
      prompt: 'Write parseDotEnv(content) that parses raw .env text into an object. Ignore blank lines and # comments, trim keys/values, and strip matching surrounding single or double quotes.',
      example: 'parseDotEnv("PORT=4000\\n# comment\\nNAME=\\"funda\\"") -> { PORT: "4000", NAME: "funda" }',
      keyIdea: 'Split by /\\r?\\n/, ignore lines starting with #, split only at the first "=" index (values can contain "=" like base64 secrets!).',
      concepts: ['dotenv', 'Configuration', 'String parsing'],
      starter: `function parseDotEnv(content) {
  // your code here
}
const sample = "# db config\\nPORT=5000\\nAPI_KEY=\\"abc=123\\"\\nEMPTY=";
test("Parses .env cleanly", parseDotEnv(sample), { PORT: "5000", API_KEY: "abc=123", EMPTY: "" });`
    },
    {
      id: 'n3', num: 3, categoryId: 'n_process', title: 'Strict Env Schema Validator', difficulty: 'Easy',
      prompt: 'Write loadEnvConfig(env, requiredKeys) that validates every key in requiredKeys exists with a non-empty string in env. Throw an Error naming all missing keys if any are absent; otherwise return a picked config object.',
      example: 'loadEnvConfig({ PORT: "3000", DB: "pg" }, ["PORT", "DB"]) -> { PORT: "3000", DB: "pg" }',
      keyIdea: 'Fail fast at startup: collect all missing keys first so the developer sees every missing variable in one clear error message.',
      concepts: ['process.env', 'Startup validation', 'Error handling'],
      starter: `function loadEnvConfig(env, requiredKeys) {
  // your code here
}
test("Valid config", loadEnvConfig({ PORT: "3000", SECRET: "xyz", EXTRA: "1" }, ["PORT", "SECRET"]), { PORT: "3000", SECRET: "xyz" });
let errMsg = "";
try { loadEnvConfig({ PORT: "" }, ["PORT", "DB_URL"]); } catch (e) { errMsg = e.message; }
test("Throws on missing", errMsg.includes("PORT") && errMsg.includes("DB_URL"), true);`
    },
    {
      id: 'n4', num: 4, categoryId: 'n_process', title: 'Simple CommonJS Module Cache', difficulty: 'Medium',
      prompt: 'Simulate Node’s module caching! Write createRequire(modulesMap) returning a requireFn(id) that executes factory(exports, requireFn, module) at most once per id, caches module.exports, and throws if id is missing.',
      example: 'const req = createRequire({ a: (e, r, m) => { m.exports = { count: 1 }; } }); req("a") === req("a") -> true',
      keyIdea: 'Cache the module object BEFORE invoking the factory so even repeated or circular requires see the exact same object reference.',
      concepts: ['require cache', 'CommonJS', 'Singleton modules'],
      starter: `function createRequire(modulesMap) {
  // your code here
}
let loads = 0;
const req = createRequire({
  counter: (exports, r, mod) => { loads++; mod.exports = { id: loads }; },
  consumer: (exports, r, mod) => { mod.exports = r("counter"); }
});
const a = req("counter");
const b = req("consumer");
test("Returns same cached reference", a === b && loads === 1, true);`
    },
    {
      id: 'n5', num: 5, categoryId: 'n_process', title: 'Exit Code & Graceful Teardown Runner', difficulty: 'Medium',
      prompt: 'Write runShutdownHooks(hooks) where hooks is an array of async/sync cleanup functions. Execute them sequentially in reverse registration order (LIFO), always run all hooks even if one throws, and return { ok: boolean, failed: number }.',
      example: 'runShutdownHooks([closeDb, closeHttp]) runs closeHttp then closeDb',
      keyIdea: 'In Node graceful shutdown (SIGINT/SIGTERM), LIFO ensures servers stop accepting work before database connections close. Wrap each hook in try/catch.',
      concepts: ['SIGTERM / SIGINT', 'Lifecycle hooks', 'LIFO cleanup'],
      starter: `async function runShutdownHooks(hooks) {
  // your code here
}
const order = [];
runShutdownHooks([
  async () => order.push("db"),
  () => { order.push("fail"); throw new Error("boom"); },
  async () => order.push("http")
]).then(res => {
  test("LIFO order", order, ["http", "fail", "db"]);
  test("Reports failure count", res, { ok: false, failed: 1 });
});`
    },

    // 02. Path, URLs & Routing (n6 - n11)
    {
      id: 'n6', num: 6, categoryId: 'n_path', title: 'Inspect File Metadata with path', difficulty: 'Easy',
      prompt: 'Using require("node:path"), write inspectPath(filePath) returning { dir, base, name, ext } normalized with POSIX separators.',
      example: 'inspectPath("/var/www/app/server.mjs") -> { dir: "/var/www/app", base: "server.mjs", name: "server", ext: ".mjs" }',
      keyIdea: 'path.posix.parse(filePath) splits root, dir, base, name, and ext cleanly across Windows and Unix.',
      concepts: ['node:path', 'path.parse', 'POSIX paths'],
      starter: `const path = require('node:path');
function inspectPath(filePath) {
  // your code here
}
test("Inspects mjs path", inspectPath("/srv/api/index.mjs"), { dir: "/srv/api", base: "index.mjs", name: "index", ext: ".mjs" });`
    },
    {
      id: 'n7', num: 7, categoryId: 'n_path', title: 'Prevent Directory Traversal Attacks', difficulty: 'Medium',
      prompt: 'Write safeResolve(rootDir, userPath) using node:path so joining userPath stays strictly inside rootDir. If userPath escapes rootDir (e.g. "../../etc/passwd"), return null; otherwise return the resolved path.',
      example: 'safeResolve("/app/public", "css/app.css") -> "/app/public/css/app.css"\nsafeResolve("/app/public", "../secret.txt") -> null',
      keyIdea: 'Resolve both rootDir and rootDir + userPath, then verify resolved === root OR resolved.startsWith(root + "/") (beware prefix tricks like /app/public-secret!).',
      concepts: ['Security', 'Path traversal', 'path.resolve'],
      starter: `const path = require('node:path');
function safeResolve(rootDir, userPath) {
  // your code here
}
test("Allows valid nested path", safeResolve("/app/public", "img/logo.png"), "/app/public/img/logo.png");
test("Blocks traversal", safeResolve("/app/public", "../../etc/passwd"), null);
test("Blocks sibling prefix", safeResolve("/app/public", "../public-evil/x.js"), null);`
    },
    {
      id: 'n8', num: 8, categoryId: 'n_path', title: 'Parse URL & Multi-Value Query Params', difficulty: 'Easy',
      prompt: 'Using the Node URL / URLSearchParams API, write parseRequestUrl(rawUrl) returning { pathname, query } where repeated query keys collapse into arrays and single keys stay strings.',
      example: 'parseRequestUrl("https://api.dev/items?tag=js&tag=node&page=2") -> { pathname: "/items", query: { tag: ["js", "node"], page: "2" } }',
      keyIdea: 'new URL(rawUrl, "http://localhost") supports relative paths too; iterate searchParams keys uniquely or promote to arrays when a key repeats.',
      concepts: ['URL', 'URLSearchParams', 'Query parsing'],
      starter: `function parseRequestUrl(rawUrl) {
  // your code here
}
test("Parses relative URL", parseRequestUrl("/search?q=node&tag=a&tag=b"), { pathname: "/search", query: { q: "node", tag: ["a", "b"] } });`
    },
    {
      id: 'n9', num: 9, categoryId: 'n_path', title: 'Dynamic URL Route Matcher', difficulty: 'Medium',
      prompt: 'Write matchRoute(pattern, pathname) for patterns like "/users/:userId/posts/:postId". Return an object of captured params if it matches (segment count and static segments equal), or null otherwise.',
      example: 'matchRoute("/users/:id", "/users/42") -> { id: "42" }',
      keyIdea: 'Trim leading/trailing slashes, split into segments, require equal lengths, and capture any segment starting with ":".',
      concepts: ['Routing', 'Path parameters', 'HTTP servers'],
      starter: `function matchRoute(pattern, pathname) {
  // your code here
}
test("Captures params", matchRoute("/users/:uid/posts/:pid", "/users/7/posts/99"), { uid: "7", pid: "99" });
test("Rejects mismatch", matchRoute("/users/:uid", "/posts/7"), null);`
    },
    {
      id: 'n10', num: 10, categoryId: 'n_path', title: 'Static Asset Content-Type Lookup', difficulty: 'Easy',
      prompt: 'Write getMimeType(filePath) using node:path that maps .html, .css, .js/.mjs, .json, .png, .svg (case-insensitive) to proper MIME strings, defaulting to "application/octet-stream".',
      example: 'getMimeType("assets/LOGO.PNG") -> "image/png"',
      keyIdea: 'Use path.extname(filePath).toLowerCase() with a static Map/dictionary lookup.',
      concepts: ['MIME types', 'Static file server', 'path.extname'],
      starter: `const path = require('node:path');
function getMimeType(filePath) {
  // your code here
}
test("JS mime", getMimeType("app.mjs"), "application/javascript");
test("PNG case insensitive", getMimeType("HERO.PNG"), "image/png");
test("Fallback binary", getMimeType("data.bin"), "application/octet-stream");`
    },
    {
      id: 'n11', num: 11, categoryId: 'n_path', title: 'Build Signed Paginated URL', difficulty: 'Easy',
      prompt: 'Write buildPageUrl(baseUrl, pathname, params) using URL so undefined/null params are omitted and existing paths normalize cleanly.',
      example: 'buildPageUrl("https://funda.dev", "/api/users", { page: 2, filter: undefined }) -> "https://funda.dev/api/users?page=2"',
      keyIdea: 'Create new URL(pathname, baseUrl), then set each non-nullish param via url.searchParams.set(k, String(v)).',
      concepts: ['URL builder', 'API clients', 'Query strings'],
      starter: `function buildPageUrl(baseUrl, pathname, params = {}) {
  // your code here
}
test("Builds clean URL", buildPageUrl("https://funda.dev", "/v1/items", { page: 2, empty: null, q: "node" }), "https://funda.dev/v1/items?page=2&q=node");`
    },

    // 03. Buffers & Binary Data (n12 - n17)
    {
      id: 'n12', num: 12, categoryId: 'n_buffer', title: 'Base64URL Encode & Decode with Buffer', difficulty: 'Easy',
      prompt: 'JWT tokens use URL-safe Base64 (no "+", "/", or "=" padding). Write encodeBase64Url(str) and decodeBase64Url(token) using Node’s Buffer.',
      example: 'encodeBase64Url("hello?node=1") -> valid URL-safe base64 without + / =',
      keyIdea: 'Buffer.from(str, "utf8").toString("base64") then replace + -> -, / -> _, and strip trailing "=". Reverse when decoding.',
      concepts: ['Buffer', 'base64url', 'JWT encoding'],
      starter: `function encodeBase64Url(str) {
  // your code here
}
function decodeBase64Url(token) {
  // your code here
}
const tok = encodeBase64Url('{"sub":"u_1+2/3"}');
test("URL-safe chars only", /[+/=]/.test(tok), false);
test("Roundtrips JSON", decodeBase64Url(tok), '{"sub":"u_1+2/3"}');`
    },
    {
      id: 'n13', num: 13, categoryId: 'n_buffer', title: 'Length-Prefixed Binary Packet', difficulty: 'Medium',
      prompt: 'Network protocols frame messages with a header length. Write encodeFrame(text) returning a Buffer where the first 2 bytes store the UTF-8 byte length (Big-Endian) followed by payload bytes, and decodeFrame(buf) returning the text.',
      example: 'encodeFrame("hi") -> Buffer [0x00, 0x02, 0x68, 0x69]',
      keyIdea: 'Use payload = Buffer.from(text, "utf8"), allocate a 2-byte header (header[0] = len >> 8; header[1] = len & 0xff), and Buffer.concat([header, payload]).',
      concepts: ['Binary framing', 'Buffer.concat', 'Big-Endian'],
      starter: `function encodeFrame(text) {
  // your code here
}
function decodeFrame(buf) {
  // your code here
}
const pkt = encodeFrame("node-tcp");
test("Header bytes match length", pkt[0] === 0 && pkt[1] === 8, true);
test("Decodes payload", decodeFrame(pkt), "node-tcp");`
    },
    {
      id: 'n14', num: 14, categoryId: 'n_buffer', title: 'Split Buffer into Fixed Byte Chunks', difficulty: 'Easy',
      prompt: 'Write chunkBuffer(buf, size) returning an array of Buffers (slices/copies) each of length <= size.',
      example: 'chunkBuffer(Buffer.from("abcdef"), 2) -> ["ab", "cd", "ef"] as Buffers',
      keyIdea: 'Loop i from 0 by size and slice buf.subarray(i, i + size) (or buf.slice). Return decoded strings if checking text or Buffer chunks.',
      concepts: ['Buffer.subarray', 'Chunking', 'Streaming'],
      starter: `function chunkBuffer(buf, size) {
  // your code here
}
const chunks = chunkBuffer(Buffer.from("abcdefg"), 3);
test("Chunk count", chunks.length, 3);
test("Chunk values", chunks.map(c => c.toString("utf8")), ["abc", "def", "g"]);`
    },
    {
      id: 'n15', num: 15, categoryId: 'n_buffer', title: 'Constant-Time Secret Comparison', difficulty: 'Medium',
      prompt: 'Timing attacks exploit early return in string equality. Write safeTokenEqual(a, b) using Buffers that checks byte lengths and XORs every byte without short-circuiting, returning true only if identical.',
      example: 'safeTokenEqual("sec_123", "sec_123") -> true',
      keyIdea: 'Convert both to Buffers. If lengths differ, return false immediately (or compare against self), otherwise accumulate diff |= bufA[i] ^ bufB[i] across ALL bytes.',
      concepts: ['Security', 'Timing attacks', 'Bitwise XOR'],
      starter: `function safeTokenEqual(a, b) {
  // your code here
}
test("Matches equal secret", safeTokenEqual("tok_live_99", "tok_live_99"), true);
test("Rejects mismatch", safeTokenEqual("tok_live_99", "tok_live_98"), false);
test("Rejects length diff", safeTokenEqual("abc", "abcd"), false);`
    },
    {
      id: 'n16', num: 16, categoryId: 'n_buffer', title: 'Strip UTF-8 BOM from CSV Buffer', difficulty: 'Easy',
      prompt: 'Excel exports UTF-8 CSVs starting with the 3-byte BOM [0xEF, 0xBB, 0xBF]. Write bufferToCleanText(buf) that strips the BOM if present and returns the UTF-8 string.',
      example: 'bufferToCleanText(Buffer.from([0xEF, 0xBB, 0xBF, 0x61, 0x62])) -> "ab"',
      keyIdea: 'Inspect buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf; if true, slice from index 3 before .toString("utf8").',
      concepts: ['UTF-8 BOM', 'CSV ingestion', 'Binary inspection'],
      starter: `function bufferToCleanText(buf) {
  // your code here
}
const withBom = Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.from("id,name")]);
test("Strips BOM", bufferToCleanText(withBom), "id,name");
test("Keeps normal text", bufferToCleanText(Buffer.from("plain")), "plain");`
    },
    {
      id: 'n17', num: 17, categoryId: 'n_buffer', title: 'Hex Dump Formatter', difficulty: 'Easy',
      prompt: 'Write toSpacedHex(str) that encodes str into lowercase two-digit hex bytes separated by spaces (useful for debugging binary packets).',
      example: 'toSpacedHex("AB!") -> "41 42 21"',
      keyIdea: 'Convert to Buffer.from(str, "utf8"), map each byte b to b.toString(16).padStart(2, "0"), and join with " ".',
      concepts: ['Hex encoding', 'Packet debugging', 'Byte manipulation'],
      starter: `function toSpacedHex(str) {
  // your code here
}
test("Formats ASCII to hex", toSpacedHex("AB!"), "41 42 21");`
    },

    // 04. File System (fs) (n18 - n23)
    {
      id: 'n18', num: 18, categoryId: 'n_fs', title: 'Read-Modify-Write JSON Safely', difficulty: 'Easy',
      prompt: 'Using require("node:fs"), write updateJsonFile(filePath, patch) that reads an existing JSON file (or starts with {} if missing), shallow-merges patch into it, writes formatted JSON back, and returns the updated object.',
      example: 'updateJsonFile("/app/state.json", { count: 2 }) -> { count: 2 }',
      keyIdea: 'Check fs.existsSync(filePath), parse with JSON.parse, merge with {...data, ...patch}, and save with fs.writeFileSync(filePath, JSON.stringify(next, null, 2)).',
      concepts: ['node:fs', 'readFileSync', 'writeFileSync'],
      starter: `const fs = require('node:fs');
function updateJsonFile(filePath, patch) {
  // your code here
}
updateJsonFile("/app/cfg.json", { host: "localhost", port: 3000 });
const next = updateJsonFile("/app/cfg.json", { port: 4000 });
test("Merges existing fields", next, { host: "localhost", port: 4000 });
test("Persists on disk", JSON.parse(fs.readFileSync("/app/cfg.json", "utf8")), { host: "localhost", port: 4000 });`
    },
    {
      id: 'n19', num: 19, categoryId: 'n_fs', title: 'Tail Last N Lines of a Log File', difficulty: 'Easy',
      prompt: 'Using fs.promises.readFile, write readLastLines(filePath, count) returning the last `count` non-empty lines of a log file as an array.',
      example: 'readLastLines("/app/server.log", 2) -> ["line 3", "line 4"]',
      keyIdea: 'Await fs.promises.readFile(filePath, "utf8"), split by /\\r?\\n/, filter out trailing empty lines, and call .slice(-count).',
      concepts: ['fs/promises', 'Log inspection', 'Async file I/O'],
      starter: `const fs = require('node:fs');
async function readLastLines(filePath, count) {
  // your code here
}
fs.writeFileSync("/app/app.log", "boot\\nconnect\\nquery\\ndone\\n");
readLastLines("/app/app.log", 2).then(lines => {
  test("Reads tail lines", lines, ["query", "done"]);
});`
    },
    {
      id: 'n20', num: 20, categoryId: 'n_fs', title: 'Recursive Directory File Collector', difficulty: 'Medium',
      prompt: 'Using fs.readdirSync and fs.statSync + path.posix.join, write collectFiles(dir, extFilter) returning a sorted list of all file paths recursively inside dir (optionally matching extFilter like ".js").',
      example: 'collectFiles("/app/src", ".js") -> ["/app/src/a.js", "/app/src/sub/b.js"]',
      keyIdea: 'Recurse whenever fs.statSync(full).isDirectory() is true; otherwise check !extFilter || full.endsWith(extFilter).',
      concepts: ['Recursive traversal', 'statSync', 'readdirSync'],
      starter: `const fs = require('node:fs');
const path = require('node:path');
function collectFiles(dir, extFilter = "") {
  // your code here
}
fs.mkdirSync("/app/tree/nested", { recursive: true });
fs.writeFileSync("/app/tree/a.js", "");
fs.writeFileSync("/app/tree/readme.md", "");
fs.writeFileSync("/app/tree/nested/b.js", "");
test("Finds all JS files recursively", collectFiles("/app/tree", ".js"), ["/app/tree/a.js", "/app/tree/nested/b.js"]);`
    },
    {
      id: 'n21', num: 21, categoryId: 'n_fs', title: 'Ensure Parent Directories Before Write', difficulty: 'Easy',
      prompt: 'fs.writeFileSync fails if parent folders do not exist yet. Write writeDeepSync(filePath, content) using path.dirname and fs.mkdirSync(..., { recursive: true }).',
      example: 'writeDeepSync("/app/cache/v1/user.txt", "ok") creates folders & writes file',
      keyIdea: 'Extract dir = path.posix.dirname(filePath), call fs.mkdirSync(dir, { recursive: true }), then fs.writeFileSync(filePath, content, "utf8").',
      concepts: ['mkdir recursive', 'path.dirname', 'Safe file writing'],
      starter: `const fs = require('node:fs');
const path = require('node:path');
function writeDeepSync(filePath, content) {
  // your code here
}
writeDeepSync("/app/deep/a/b/note.txt", "saved!");
test("Creates nested file", fs.readFileSync("/app/deep/a/b/note.txt", "utf8"), "saved!");`
    },
    {
      id: 'n22', num: 22, categoryId: 'n_fs', title: 'Count Word Frequencies Across Folder', difficulty: 'Medium',
      prompt: 'Write countWordInDir(dir, word) that scans all .txt files inside dir (non-recursive) and returns total case-insensitive exact word occurrences.',
      example: 'countWordInDir("/app/docs", "node") -> 3',
      keyIdea: 'Filter fs.readdirSync(dir) for .txt files, match words using /\\b...\\b/gi or split on non-word boundaries.',
      concepts: ['Batch file reads', 'Text search', 'readdirSync'],
      starter: `const fs = require('node:fs');
const path = require('node:path');
function countWordInDir(dir, word) {
  // your code here
}
fs.mkdirSync("/app/docs", { recursive: true });
fs.writeFileSync("/app/docs/1.txt", "Node is fast. node scales.");
fs.writeFileSync("/app/docs/2.txt", "nodejs uses NODE runtime.");
fs.writeFileSync("/app/docs/ignore.json", "node");
test("Counts exact case-insensitive matches", countWordInDir("/app/docs", "node"), 3);`
    },
    {
      id: 'n23', num: 23, categoryId: 'n_fs', title: 'Simple Append-Only File Queue', difficulty: 'Medium',
      prompt: 'Write createLogStore(filePath) with append(entry) (writes JSON line + newline) and readAll() (returns parsed array of entries, skipping blank lines).',
      example: 'store.append({ job: 1 }); store.readAll() -> [{ job: 1 }]',
      keyIdea: 'NDJSON (newline-delimited JSON) lets Node servers append logs without rewriting the entire JSON file.',
      concepts: ['NDJSON', 'Append-only storage', 'File persistence'],
      starter: `const fs = require('node:fs');
function createLogStore(filePath) {
  // your code here
}
const store = createLogStore("/app/events.ndjson");
store.append({ event: "signup" });
store.append({ event: "login" });
test("Reads NDJSON records", store.readAll(), [{ event: "signup" }, { event: "login" }]);`
    },

    // 05. EventEmitter & Patterns (n24 - n29)
    {
      id: 'n24', num: 24, categoryId: 'n_events', title: 'Order Pipeline with EventEmitter', difficulty: 'Easy',
      prompt: 'Using require("node:events").EventEmitter, build createOrderBus() returning an emitter with a placeOrder(order) method that emits "created", then "paid" (only if order.paid is true). Track emitted sequence cleanly.',
      example: 'bus.placeOrder({ id: 1, paid: true }) emits "created" then "paid"',
      keyIdea: 'EventEmitter runs listeners synchronously in registration order when .emit(event, payload) is called.',
      concepts: ['EventEmitter', 'Pub/Sub', 'Synchronous dispatch'],
      starter: `const { EventEmitter } = require('node:events');
function createOrderBus() {
  // your code here
}
const bus = createOrderBus();
const seen = [];
bus.on("created", o => seen.push("created:" + o.id));
bus.on("paid", o => seen.push("paid:" + o.id));
bus.placeOrder({ id: 7, paid: true });
bus.placeOrder({ id: 8, paid: false });
test("Emits lifecycle events", seen, ["created:7", "paid:7", "created:8"]);`
    },
    {
      id: 'n25', num: 25, categoryId: 'n_events', title: 'Promise-ify events.once with Timeout', difficulty: 'Medium',
      prompt: 'Write waitForEvent(emitter, eventName, timeoutMs) returning a Promise that resolves with the first emitted argument, OR rejects with Error("Timeout") if timeoutMs elapses first (always cleaning up the listener on timeout!).',
      example: 'waitForEvent(bus, "ready", 50) resolves if "ready" fires before 50ms',
      keyIdea: 'Register a temporary handler + setTimeout. Whichever fires first clears the timer AND calls emitter.off(eventName, handler) to prevent memory leaks.',
      concepts: ['events.once', 'Memory leak prevention', 'Promise racing'],
      starter: `const { EventEmitter } = require('node:events');
function waitForEvent(emitter, eventName, timeoutMs) {
  // your code here
}
const ee = new EventEmitter();
setTimeout(() => ee.emit("ping", "pong"), 15);
waitForEvent(ee, "ping", 100).then(v => test("Resolves before timeout", v, "pong"));
waitForEvent(ee, "missing", 20).catch(err => test("Cleans up & rejects", ee.listenerCount("missing") === 0 && err.message === "Timeout", true));`
    },
    {
      id: 'n26', num: 26, categoryId: 'n_events', title: 'Implement Custom Mini EventEmitter', difficulty: 'Medium',
      prompt: 'Build MyEventEmitter from scratch with on(ev, fn), once(ev, fn), off(ev, fn), and emit(ev, ...args). Ensure off() can remove a listener added via once() before it fires!',
      example: 'ee.once("x", fn); ee.off("x", fn); ee.emit("x") -> fn does not run',
      keyIdea: 'Store the original fn on the once-wrapper (wrapper.originalFn = fn) so off() matches either listener === fn or listener.originalFn === fn.',
      concepts: ['EventEmitter internals', 'once wrapper', 'Map of arrays'],
      starter: `class MyEventEmitter {
  // your code here
}
const ee = new MyEventEmitter();
let hits = 0;
const fn = (n) => { hits += n; };
ee.once("add", fn);
ee.off("add", fn);
ee.emit("add", 5);
test("off removes once listener", hits, 0);
ee.once("add", fn);
ee.emit("add", 3);
ee.emit("add", 3);
test("once fires exactly once", hits, 3);`
    },
    {
      id: 'n27', num: 27, categoryId: 'n_events', title: 'Wildcard Topic Event Bus', difficulty: 'Medium',
      prompt: 'Write createTopicBus() supporting dot-separated events ("user.signup", "order.paid") plus wildcard subscriptions ("user.*" or "*"). emit(topic, data) triggers exact matches AND matching wildcards.',
      example: 'bus.on("user.*", fn); bus.emit("user.login", { id: 1 }) -> calls fn',
      keyIdea: 'Split topic and subscription pattern on "."; a subscription matches if pattern === "*" or prefix + ".*" matches the prefix of topic.',
      concepts: ['Topic routing', 'Wildcards', 'Microservice bus'],
      starter: `function createTopicBus() {
  // your code here
}
const bus = createTopicBus();
const out = [];
bus.on("*", (t) => out.push("all:" + t));
bus.on("user.*", (t) => out.push("u:" + t));
bus.on("user.login", (t) => out.push("exact:" + t));
bus.emit("user.login");
test("Matches wildcards and exact", out.sort(), ["all:user.login", "exact:user.login", "u:user.login"]);`
    },
    {
      id: 'n28', num: 28, categoryId: 'n_events', title: 'In-Process Background Job Queue', difficulty: 'Medium',
      prompt: 'Build createJobQueue(workerFn) that accepts add(payload), processes jobs one-by-one asynchronously, emits "completed" / "failed" events via EventEmitter, and resolves drain() when empty.',
      example: 'q.add(1); q.add(2); await q.drain()',
      keyIdea: 'Maintain a running flag and an internal array queue; trigger processNext() when a job is added and resolve drain waiters when active === 0 && queue.length === 0.',
      concepts: ['Worker queue', 'EventEmitter', 'Backpressure'],
      starter: `const { EventEmitter } = require('node:events');
function createJobQueue(workerFn) {
  // your code here
}
const done = [];
const q = createJobQueue(async (n) => n * 10);
q.on("completed", (res) => done.push(res));
q.add(1);
q.add(2);
q.drain().then(() => test("Processes queued jobs", done, [10, 20]));`
    },
    {
      id: 'n29', num: 29, categoryId: 'n_events', title: 'Buffered Batch Event Flusher', difficulty: 'Hard',
      prompt: 'Write createBatchFlusher(maxSize, onFlush) returning { push(item), flush() }. Automatically call onFlush(batch) whenever maxSize items accumulate, and flush() flushes any remaining items.',
      example: 'flusher = createBatchFlusher(2, fn); flusher.push(1); flusher.push(2); -> calls fn([1, 2])',
      keyIdea: 'Keep a pending array; when length >= maxSize, splice/copy and reset pending BEFORE calling onFlush so re-entrant pushes stay safe.',
      concepts: ['Batching', 'Log shipping', 'Telemetry buffer'],
      starter: `function createBatchFlusher(maxSize, onFlush) {
  // your code here
}
const batches = [];
const f = createBatchFlusher(2, (b) => batches.push(b));
f.push("a"); f.push("b"); f.push("c"); f.flush();
test("Auto-flushes and drains", batches, [["a", "b"], ["c"]]);`
    },

    // 06. Streams, Async & Pool (n30 - n35)
    {
      id: 'n30', num: 30, categoryId: 'n_streams', title: 'NDJSON Line Splitter Across Chunks', difficulty: 'Medium',
      prompt: 'Network streams split text mid-line across chunks. Write createLineSplitter() with push(chunk) (returning complete lines decoded so far) and flush() (returning any trailing partial line).',
      example: 's.push("hel") -> []; s.push("lo\\nwor") -> ["hello"]; s.flush() -> ["wor"]',
      keyIdea: 'Accumulate buffer += chunk, split on /\\r?\\n/, keep lines.pop() as the leftover incomplete line for the next push or flush().',
      concepts: ['Stream framing', 'NDJSON', 'Chunk boundaries'],
      starter: `function createLineSplitter() {
  // your code here
}
const s = createLineSplitter();
test("Split mid-line", s.push("a\\nb"), ["a"]);
test("Completes next chunk", s.push("cd\\nef"), ["bcd"]);
test("Flushes remainder", s.flush(), ["ef"]);`
    },
    {
      id: 'n31', num: 31, categoryId: 'n_streams', title: 'Async Concurrency Limiter (Worker Pool)', difficulty: 'Medium',
      prompt: 'Write runWithLimit(tasks, limit) where tasks is an array of () => Promise functions. Run at most `limit` tasks concurrently, preserve input order in the output array, and reject if any rejects.',
      example: 'runWithLimit([t1, t2, t3, t4], 2) runs max 2 simultaneously',
      keyIdea: 'Spawn Math.min(limit, tasks.length) async workers sharing an atomic index counter (let next = 0; const i = next++).',
      concepts: ['Concurrency pool', 'p-limit pattern', 'Rate control'],
      starter: `async function runWithLimit(tasks, limit) {
  // your code here
}
let active = 0, peak = 0;
const mk = (v) => async () => {
  active++; peak = Math.max(peak, active);
  await new Promise(r => setTimeout(r, 12));
  active--; return v * 2;
};
runWithLimit([mk(1), mk(2), mk(3), mk(4), mk(5)], 2).then(res => {
  test("Order preserved", res, [2, 4, 6, 8, 10]);
  test("Respects max concurrency", peak <= 2 && peak > 0, true);
});`
    },
    {
      id: 'n32', num: 32, categoryId: 'n_streams', title: 'Transform Pipeline Composer', difficulty: 'Medium',
      prompt: 'Simulate Node’s stream.pipeline for async iterables! Write async runPipeline(sourceIterable, ...transforms) passing an async iterable through transform(asyncIter) functions and collecting the final output into an array.',
      example: 'await runPipeline([1, 2, 3], async function*(it){ for await (const x of it) yield x * 2; }) -> [2, 4, 6]',
      keyIdea: 'Turn the initial source into an async generator/iterable, wrap it sequentially with each transform(stream), then drain with for await (const item of stream).',
      concepts: ['Async iterators', 'stream.pipeline', 'Backpressure'],
      starter: `async function runPipeline(source, ...transforms) {
  // your code here
}
const double = async function*(it) { for await (const x of it) yield x * 2; };
const filterOdd = async function*(it) { for await (const x of it) if (x % 4 === 0) yield x; };
runPipeline([1, 2, 3, 4], double, filterOdd).then(res => {
  test("Pipeline transforms cleanly", res, [4, 8]);
});`
    },
    {
      id: 'n33', num: 33, categoryId: 'n_streams', title: 'Promisify Callback-Style Node Function', difficulty: 'Easy',
      prompt: 'Classic Node APIs use error-first callbacks (err, result) => void. Implement myPromisify(fn) that converts a callback function into one returning a Promise.',
      example: 'const readAsync = myPromisify(legacyRead); await readAsync("file.txt")',
      keyIdea: 'Return (...args) => new Promise((resolve, reject) => fn(...args, (err, val) => err ? reject(err) : resolve(val))).',
      concepts: ['util.promisify', 'Error-first callbacks', 'Promises'],
      starter: `function myPromisify(fn) {
  // your code here
}
function legacyDouble(n, cb) {
  setTimeout(() => n < 0 ? cb(new Error("neg")) : cb(null, n * 2), 5);
}
const pDouble = myPromisify(legacyDouble);
pDouble(21).then(v => test("Resolves value", v, 42));
pDouble(-1).catch(e => test("Rejects on err", e.message, "neg"));`
    },
    {
      id: 'n34', num: 34, categoryId: 'n_streams', title: 'Async Retry with Exponential Backoff', difficulty: 'Medium',
      prompt: 'Write retryAsync(fn, retries, baseDelayMs) that retries failing async calls up to `retries` extra times, waiting baseDelayMs * 2^attempt between attempts before throwing the final error.',
      example: 'retryAsync(flakyFetch, 2, 10) calls up to 3 total attempts',
      keyIdea: 'Loop attempt from 0 to retries: try await fn(); on catch, if attempt === retries throw err, else await sleep(baseDelayMs * (2 ** attempt)).',
      concepts: ['Resilience', 'Exponential backoff', 'Network retries'],
      starter: `async function retryAsync(fn, retries = 2, baseDelayMs = 10) {
  // your code here
}
let tries = 0;
retryAsync(async () => {
  tries++;
  if (tries < 3) throw new Error("transient");
  return "ok";
}, 3, 5).then(res => test("Succeeds on retry", [res, tries], ["ok", 3]));`
    },
    {
      id: 'n35', num: 35, categoryId: 'n_streams', title: 'Single-Flight Async Cache (Coalesce Requests)', difficulty: 'Hard',
      prompt: 'When 50 requests hit an uncached key simultaneously, Node servers avoid hammering the DB with single-flight coalescing. Write createSingleFlight(fetcher) so concurrent get(key) calls share one in-flight Promise.',
      example: 'Promise.all([sf("user:1"), sf("user:1")]) triggers fetcher("user:1") only ONCE',
      keyIdea: 'Store in-flight Promises in a Map. Delete the key in .finally() (or cache resolved value separately if desired, clearing in-flight map once settled).',
      concepts: ['Cache stampede', 'Request coalescing', 'Async concurrency'],
      starter: `function createSingleFlight(fetcher) {
  // your code here
}
let calls = 0;
const load = createSingleFlight(async (k) => {
  calls++;
  await new Promise(r => setTimeout(r, 15));
  return "val:" + k;
});
Promise.all([load("a"), load("a"), load("b")]).then(async (res) => {
  test("Coalesces concurrent calls", [res, calls], [["val:a", "val:a", "val:b"], 2]);
  await load("a");
  test("Runs fresh call after settled", calls, 3);
});`
    },

    // 07. HTTP, Middleware & Crypto (n36 - n40)
    {
      id: 'n36', num: 36, categoryId: 'n_http', title: 'Express / Koa Middleware Pipeline', difficulty: 'Hard',
      prompt: 'Write composeMiddleware(middlewares) returning an async runner(ctx) that invokes each middleware(ctx, next) in order, allowing pre- and post-next() logic (onion model).',
      example: 'await composeMiddleware([m1, m2])(ctx)',
      keyIdea: 'Use a recursive dispatch(index) helper. Guard against calling next() multiple times inside the same middleware.',
      concepts: ['Middleware', 'Koa / Express', 'Onion execution'],
      starter: `function composeMiddleware(middlewares) {
  // your code here
}
const trace = [];
const run = composeMiddleware([
  async (ctx, next) => { trace.push("m1:in"); await next(); trace.push("m1:out"); },
  async (ctx, next) => { trace.push("m2:in"); ctx.done = true; await next(); trace.push("m2:out"); }
]);
const ctx = {};
run(ctx).then(() => test("Onion middleware trace", [trace, ctx.done], [["m1:in", "m2:in", "m2:out", "m1:out"], true]));`
    },
    {
      id: 'n37', num: 37, categoryId: 'n_http', title: 'JSON Request Body Reader with Size Guard', difficulty: 'Medium',
      prompt: 'When reading an HTTP IncomingMessage stream chunk-by-chunk, servers must guard against oversized payloads. Write readJsonChunks(chunks, maxBytes) returning parsed JSON, or throwing "Payload Too Large" if total bytes exceed maxBytes.',
      example: 'readJsonChunks([Buffer.from(\'{"a":\'), Buffer.from("1}")], 64) -> { a: 1 }',
      keyIdea: 'Track running byte length before Buffer.concat(chunks) so huge payloads fail fast without exhausting memory.',
      concepts: ['HTTP body parsing', 'DoS protection', 'Buffer.concat'],
      starter: `function readJsonChunks(chunks, maxBytes) {
  // your code here
}
test("Parses chunked JSON", readJsonChunks([Buffer.from('{"ok":'), Buffer.from("true}")], 64), { ok: true });
let tooBig = false;
try { readJsonChunks([Buffer.from('{"data":"toolong"}')], 5); } catch (e) { tooBig = e.message.includes("Large"); }
test("Rejects oversized body", tooBig, true);`
    },
    {
      id: 'n38', num: 38, categoryId: 'n_http', title: 'Sliding-Window API Rate Limiter', difficulty: 'Medium',
      prompt: 'Write createRateLimiter(limit, windowMs) with allow(ip, nowMs). Allow up to `limit` requests inside the trailing window (timestamps > nowMs - windowMs) and reject further hits until old timestamps expire.',
      example: 'limiter = createRateLimiter(2, 1000); allow("1.1.1.1", 0) -> true, allow(..., 10) -> true, allow(..., 20) -> false',
      keyIdea: 'Maintain a Map of ip -> sorted timestamp queue; prune entries <= nowMs - windowMs on each call before checking queue.length < limit.',
      concepts: ['Rate limiting', 'API Gateway', 'Sliding window'],
      starter: `function createRateLimiter(limit, windowMs) {
  // your code here
}
const rl = createRateLimiter(2, 1000);
test("First two allowed", [rl.allow("ip1", 100), rl.allow("ip1", 500)], [true, true]);
test("Third blocked", rl.allow("ip1", 900), false);
test("Allowed after window slides", rl.allow("ip1", 1101), true);`
    },
    {
      id: 'n39', num: 39, categoryId: 'n_http', title: 'Sign & Verify Webhook Payloads (crypto)', difficulty: 'Medium',
      prompt: 'Using require("node:crypto"), write signPayload(secret, body) and verifySignature(secret, body, sig) creating/verifying an HMAC signature hex digest.',
      example: 'const sig = signPayload("s3cr3t", "hello"); verifySignature("s3cr3t", "hello", sig) -> true',
      keyIdea: 'Use crypto.createHmac("sha256", secret).update(body).digest("hex") and compare securely in constant time.',
      concepts: ['node:crypto', 'HMAC SHA-256', 'Webhook security'],
      starter: `const crypto = require('node:crypto');
function signPayload(secret, body) {
  // your code here
}
function verifySignature(secret, body, sig) {
  // your code here
}
const sig = signPayload("my-secret", '{"paid":true}');
test("Validates matching HMAC", verifySignature("my-secret", '{"paid":true}', sig), true);
test("Rejects tampered body", verifySignature("my-secret", '{"paid":false}', sig), false);`
    },
    {
      id: 'n40', num: 40, categoryId: 'n_http', title: 'LRU Response Cache with TTL', difficulty: 'Hard',
      prompt: 'Build createTtlCache(maxSize, ttlMs) with get(key, now) and set(key, val, now). Expired items (now - createdAt > ttlMs) return undefined; inserting past maxSize evicts the least-recently-used entry.',
      example: 'cache.set("k", 1, 0); cache.get("k", 500) -> 1',
      keyIdea: 'JavaScript Map iterates in insertion order: delete and re-insert on get() and set() to maintain LRU recency in O(1)!',
      concepts: ['Caching', 'LRU + TTL', 'Map ordering'],
      starter: `function createTtlCache(maxSize, ttlMs) {
  // your code here
}
const c = createTtlCache(2, 1000);
c.set("a", 1, 0);
c.set("b", 2, 100);
test("Touches a so b becomes LRU", c.get("a", 200), 1);
c.set("c", 3, 300);
test("b evicted, a & c kept", [c.get("b", 350), c.get("a", 350), c.get("c", 350)], [undefined, 1, 3]);
test("Expires after TTL", c.get("a", 1500), undefined);`
    }
  ],

  cheatsheets: [
    {
      title: '1. Path & URL Essentials',
      note: 'Always use path.join/resolve instead of string concatenation across OSes.',
      code: `const path = require('node:path');
path.join('/app', 'logs', 'error.log');
path.parse('/srv/app/index.mjs'); // { dir, base, name, ext }

const url = new URL('/users?role=admin', 'https://api.example.com');
url.searchParams.get('role'); // "admin"`
    },
    {
      title: '2. File System (fs & fs/promises)',
      note: 'Prefer async fs.promises in servers; ensure folders exist with recursive: true.',
      code: `const fs = require('node:fs');
fs.mkdirSync('/app/tmp', { recursive: true });
fs.writeFileSync('/app/tmp/cfg.json', JSON.stringify({ port: 3000 }));

const data = await fs.promises.readFile('/app/tmp/cfg.json', 'utf8');`
    },
    {
      title: '3. Buffer & Encoding',
      note: 'Buffers store raw bytes outside the V8 string heap.',
      code: `const buf = Buffer.from('hello', 'utf8');
const b64 = buf.toString('base64');
const restored = Buffer.from(b64, 'base64').toString('utf8');
const joined = Buffer.concat([Buffer.from([0x01]), buf]);`
    },
    {
      title: '4. EventEmitter Patterns',
      note: 'Decouple producers from consumers cleanly.',
      code: `const { EventEmitter } = require('node:events');
const bus = new EventEmitter();
bus.once('boot', () => console.log('Ready!'));
bus.emit('boot');`
    },
    {
      title: '5. Concurrency & Backoff',
      note: 'Bound concurrent async operations to avoid exhausting sockets/DB pools.',
      code: `// Semaphore / worker pool pattern
let i = 0;
async function worker() {
  while (i < tasks.length) {
    const idx = i++;
    results[idx] = await tasks[idx]();
  }
}`
    },
    {
      title: '6. Crypto & Webhook Security',
      note: 'Always verify webhooks via HMAC SHA-256 and constant-time equality.',
      code: `const crypto = require('node:crypto');
const hmac = crypto
  .createHmac('sha256', secret)
  .update(rawBody)
  .digest('hex');`
    }
  ],

  quizzes: [
    {
      id: 'nq1', topic: 'Process & Modules',
      question: 'Which property holds command-line arguments passed when starting a Node.js script?',
      options: ['process.env', 'process.argv', 'process.args', 'module.params'],
      answer: 1,
      explanation: 'process.argv is an array where argv[0] is the Node executable, argv[1] is the script path, and argv.slice(2) contains user CLI flags.'
    },
    {
      id: 'nq2', topic: 'Process & Modules',
      question: 'What happens if you require("./config") twice in the same Node.js process?',
      options: ['The module executes twice and creates two objects', 'Node returns the cached module.exports object from the first load', 'It throws a duplicate import error', 'Only functions are re-executed'],
      answer: 1,
      explanation: 'Node caches loaded modules in require.cache, so repeated requires return the same cached exports object.'
    },
    {
      id: 'nq3', topic: 'Path & URLs',
      question: 'Why is path.join(root, req.url) unsafe without a prefix check when serving static files?',
      options: ['path.join is synchronous', 'User input like "../../etc/passwd" can traverse outside root', 'path.join only accepts relative paths', 'URLs cannot contain dots'],
      answer: 1,
      explanation: 'Directory traversal payloads with "../" escape the intended root unless you resolve and check that the result stays inside root + path.sep.'
    },
    {
      id: 'nq4', topic: 'Path & URLs',
      question: 'What does path.extname("archive.tar.gz") return in Node.js?',
      options: ['.tar.gz', '.gz', 'gz', '""'],
      answer: 1,
      explanation: 'path.extname returns only from the last "." to the end of the string: ".gz".'
    },
    {
      id: 'nq5', topic: 'Buffer & Binary',
      question: 'What is Buffer.from("🚀").length in Node.js?',
      options: ['1', '2', '4', '8'],
      answer: 2,
      explanation: 'JavaScript string .length counts UTF-16 code units (2 for 🚀), while Buffer stores UTF-8 bytes (4 bytes for 🚀).'
    },
    {
      id: 'nq6', topic: 'Buffer & Binary',
      question: 'Why should you avoid JSON-string comparison (===) when checking HMAC webhook signatures?',
      options: ['Buffers cannot be compared', 'Normal === short-circuits on the first mismatched character, risking timing attacks', 'Strings ignore case', 'HMAC outputs random lengths'],
      answer: 1,
      explanation: 'Constant-time comparison (crypto.timingSafeEqual) compares every byte regardless of where the first mismatch occurs.'
    },
    {
      id: 'nq7', topic: 'File System',
      question: 'Why should synchronous fs calls like fs.readFileSync generally be avoided inside HTTP route handlers?',
      options: ['They corrupt UTF-8 files', 'They block the single Node.js event loop thread for all concurrent requests', 'They bypass file permissions', 'They only work on Linux'],
      answer: 1,
      explanation: 'Blocking the main event loop prevents Node from handling other incoming requests until the disk read finishes. Use fs.promises inside request handlers.'
    },
    {
      id: 'nq8', topic: 'File System',
      question: 'What option ensures fs.mkdirSync("/a/b/c", opts) creates missing parent directories without throwing?',
      options: ['{ deep: true }', '{ parents: true }', '{ recursive: true }', '{ force: true }'],
      answer: 2,
      explanation: '{ recursive: true } creates all missing ancestor folders and silently succeeds if the folder already exists.'
    },
    {
      id: 'nq9', topic: 'Events & Streams',
      question: 'When EventEmitter.emit("data") runs, how are registered listeners invoked by default?',
      options: ['Asynchronously on the next tick', 'Synchronously in the exact order they were registered', 'In a separate Worker thread', 'Randomly'],
      answer: 1,
      explanation: 'EventEmitter invokes all listeners synchronously in registration order during the .emit() call.'
    },
    {
      id: 'nq10', topic: 'Events & Streams',
      question: 'Why does Node warn about "MaxListenersExceededWarning" when >10 listeners attach to one event?',
      options: ['Node caps events strictly at 10', 'It usually signals a memory leak where temporary listeners were never removed', 'Streams only support 10 chunks', 'V8 crashes at 11 functions'],
      answer: 1,
      explanation: 'Attaching per-request listeners without removing them (e.g., forgetting .off() or .once()) leaks memory rapidly.'
    },
    {
      id: 'nq11', topic: 'Events & Streams',
      question: 'What does "backpressure" mean in Node.js streams?',
      options: ['Running out of disk space', 'The consumer cannot write/process data as fast as the producer emits it', 'An uncaught stream error', 'Gzip decompression ratio'],
      answer: 1,
      explanation: 'Backpressure occurs when write() returns false because the internal buffer is full; producers pause until the "drain" event fires.'
    },
    {
      id: 'nq12', topic: 'Async & Event Loop',
      question: 'In Node.js, which callback queue drains BEFORE Promise microtasks and timers in the current turn?',
      options: ['setImmediate', 'setTimeout(..., 0)', 'process.nextTick', 'fs.readFile callback'],
      answer: 2,
      explanation: 'process.nextTick callbacks run in the nextTick queue immediately after the current operation, even before Promise microtasks.'
    },
    {
      id: 'nq13', topic: 'Async & Event Loop',
      question: 'Why is an async worker pool (concurrency limiter) preferred over Promise.all(10000Requests)?',
      options: ['Promise.all only accepts 100 items', 'Running 10,000 simultaneous operations can exhaust file descriptors, DB connections, or rate limits', 'Workers run on GPU', 'Promise.all executes sequentially'],
      answer: 1,
      explanation: 'Bounding concurrency caps open sockets and database connections while still keeping throughput high.'
    },
    {
      id: 'nq14', topic: 'HTTP & Security',
      question: 'What happens if an Express/Koa middleware finishes without either calling next() or sending a response?',
      options: ['Node automatically returns 200 OK', 'The HTTP request hangs until the client/server times out', 'The process exits', 'JSON body auto-sends'],
      answer: 1,
      explanation: 'Every middleware must either terminate the request (e.g., res.end / send) or delegate control onward with next().'
    },
    {
      id: 'nq15', topic: 'HTTP & Security',
      question: 'Why do webhook endpoints compute an HMAC over the RAW request body buffer instead of JSON.stringify(req.body)?',
      options: ['JSON.stringify throws on objects', 'Whitespace or key reordering changes the JSON string and breaks the cryptographic signature', 'HMAC only accepts numbers', 'Headers contain the body'],
      answer: 1,
      explanation: 'Even a single added space or reordered key changes the SHA-256 HMAC digest completely, so verification must hash the exact raw bytes received.'
    }
  ]
};
