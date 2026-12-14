window.FUNDA_TRACK_DATA = window.FUNDA_TRACK_DATA || {};

window.FUNDA_TRACK_DATA.systemdesign = {
  id: 'systemdesign',
  name: 'System Design',
  short: 'System Design',
  route: '/SystemDesign',
  fileExt: 'js',
  scratchpadStarter: `// Free System Design Scratchpad: prototype distributed algorithms & inspect the live architecture flow!
class TokenBucket {
  constructor(capacity, refillPerSec) {
    this.capacity = capacity;
    this.tokens = capacity;
    this.refillPerSec = refillPerSec;
    this.lastTs = 0;
  }
  allow(nowSec) {
    const elapsed = Math.max(0, nowSec - this.lastTs);
    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.refillPerSec);
    this.lastTs = nowSec;
    if (this.tokens >= 1) { this.tokens -= 1; return true; }
    return false;
  }
}

const limiter = new TokenBucket(2, 1);
test("Burst 1", limiter.allow(0), true);
test("Burst 2", limiter.allow(0), true);
test("Rate limited", limiter.allow(0), false);
test("Refilled at 1s", limiter.allow(1), true);`,

  categories: [
    { id: 'sd_net', title: '1. DNS, Load Balancing & Rate Limiting', color: '#38BDF8' },
    { id: 'sd_cache', title: '2. Caching, CDN & Eviction', color: '#E2AA5B' },
    { id: 'sd_scale', title: '3. Sharding, Hashing & IDs', color: '#9FD179' },
    { id: 'sd_rel', title: '4. Queues, Retries & Consensus', color: '#C586C0' }
  ],

  questions: [
    // 1. DNS, Load Balancing & Rate Limiting
    {
      id: 'sd1', num: 1, categoryId: 'sd_net', title: 'DNS Resolver With TTL Cache', difficulty: 'Easy',
      prompt: 'Build `createDnsResolver(records, queryUpstream)` returning `resolve(domain, nowSec)` that caches `{ ip, expiresAt }` until `nowSec >= expiresAt` before re-querying upstream.',
      example: 'Cache hit before TTL expires returns IP without calling upstream again',
      keyIdea: 'Store `cache.set(domain, { ip, expiresAt: nowSec + ttl })` on miss; serve cached IP when `entry && nowSec < entry.expiresAt`.',
      concepts: ['DNS resolution', 'TTL caching', 'Upstream fallback'],
      starter: `function createDnsResolver(ttlSec, queryUpstream) {
  // your code here
}

let calls = 0;
const dns = createDnsResolver(60, (host) => {
  calls++;
  return host === "shop.example" ? "203.0.113.7" : "0.0.0.0";
});

test("Miss queries upstream", dns.resolve("shop.example", 0), "203.0.113.7");
test("Cached at t=30s", dns.resolve("shop.example", 30), "203.0.113.7");
test("Upstream called once", calls, 1);
test("Expired at t=60s", [dns.resolve("shop.example", 60), calls], ["203.0.113.7", 2]);`,
      visual: {
        nodes: [
          { id: 'client', kind: 'laptop', title: 'you', sub: 'Client Browser', pill: 'https://shop.example', x: 26, y: 64, tone: 'neutral' },
          { id: 'dns', kind: 'cube', title: 'DNS', sub: 'Resolver Cache', pill: '-> 203.0.113.7', x: 72, y: 34, tone: 'amber' }
        ],
        links: [
          { from: 'client', to: 'dns', label: 'where is shop.example?' }
        ],
        steps: [
          { title: 'Browser requests shop.example', active: ['client'], linkIdx: 0, dir: 'fwd', badge: 'LOOKUP: shop.example' },
          { title: 'DNS Resolver checks local TTL cache (miss)', active: ['dns'], linkIdx: 0, dir: 'fwd', badge: 'TTL MISS -> RESOLVE' },
          { title: 'Returns A Record IP (203.0.113.7, TTL 60s)', active: ['dns', 'client'], linkIdx: 0, dir: 'rev', badge: '-> 203.0.113.7 (CACHED)' }
        ]
      }
    },
    {
      id: 'sd2', num: 2, categoryId: 'sd_net', title: 'Weighted Round-Robin Load Balancer', difficulty: 'Medium',
      prompt: 'Build `createLoadBalancer(servers)` where each server is `{ id, weight }`. `.next()` distributes traffic proportionally to weights.',
      example: '[{id:"A", weight:2}, {id:"B", weight:1}] -> A, A, B, A, A, B',
      keyIdea: 'Expand an index ring or track smooth current weights (`cur += weight`, pick max, subtract `totalWeight`).',
      concepts: ['Round robin', 'Traffic weights', 'L7 Load balancer'],
      starter: `function createLoadBalancer(servers) {
  // your code here
}

const lb = createLoadBalancer([{ id: "api-1", weight: 2 }, { id: "api-2", weight: 1 }]);
const picks = [lb.next(), lb.next(), lb.next(), lb.next(), lb.next(), lb.next()];
const countA = picks.filter(x => x === "api-1").length;
const countB = picks.filter(x => x === "api-2").length;
test("2:1 ratio across 6 requests", [countA, countB], [4, 2]);`,
      visual: {
        nodes: [
          { id: 'client', kind: 'laptop', title: 'Traffic', sub: '6 Incoming Reqs', pill: 'GET /api/items', x: 18, y: 50, tone: 'neutral' },
          { id: 'lb', kind: 'gateway', title: 'L7 LB', sub: 'Weighted Ring', pill: '2:1 Ratio', x: 49, y: 50, tone: 'sage' },
          { id: 's1', kind: 'server', title: 'api-1', sub: 'weight = 2 (67%)', pill: '4 reqs', x: 80, y: 24, tone: 'amber' },
          { id: 's2', kind: 'server', title: 'api-2', sub: 'weight = 1 (33%)', pill: '2 reqs', x: 80, y: 76, tone: 'indigo' }
        ],
        links: [
          { from: 'client', to: 'lb', label: 'requests' },
          { from: 'lb', to: 's1', label: '67% traffic' },
          { from: 'lb', to: 's2', label: '33% traffic' }
        ],
        steps: [
          { title: 'Burst arrives at L7 Load Balancer', active: ['client', 'lb'], linkIdx: 0, dir: 'fwd', badge: 'REQ #1..6' },
          { title: 'Routes 2 shares to heavier api-1 instance', active: ['lb', 's1'], linkIdx: 1, dir: 'fwd', badge: 'WEIGHT 2 -> api-1' },
          { title: 'Routes 1 share to smaller api-2 instance', active: ['lb', 's2'], linkIdx: 2, dir: 'fwd', badge: 'WEIGHT 1 -> api-2' }
        ]
      }
    },
    {
      id: 'sd3', num: 3, categoryId: 'sd_net', title: 'Token Bucket Rate Limiter', difficulty: 'Medium',
      prompt: 'Implement `TokenBucket(capacity, refillPerSec)` with `.allow(nowSec)` returning `true` when >= 1 token is available (refilling continuously over time) and `false` otherwise.',
      example: 'Cap 2, refill 1/sec: allow(0)->true, allow(0)->true, allow(0)->false, allow(1)->true',
      keyIdea: '`tokens = Math.min(capacity, tokens + (nowSec - lastTs) * refillPerSec)` before checking `tokens >= 1`.',
      concepts: ['API Gateway', 'Burst tolerance', 'Refill rate'],
      starter: `class TokenBucket {
  // your code here
}

const tb = new TokenBucket(2, 1);
test("Burst 1", tb.allow(0), true);
test("Burst 2", tb.allow(0), true);
test("Throttled", tb.allow(0), false);
test("After 1s refill", tb.allow(1), true);`,
      visual: {
        nodes: [
          { id: 'user', kind: 'laptop', title: 'Client', sub: 'Burst 4 Reqs', pill: 'POST /login', x: 18, y: 50, tone: 'neutral' },
          { id: 'gw', kind: 'gateway', title: 'Gateway', sub: 'Token Bucket (2)', pill: '+1 tok/sec', x: 50, y: 50, tone: 'amber' },
          { id: 'api', kind: 'server', title: 'Auth API', sub: 'Protected Backend', pill: '200 OK / 429', x: 82, y: 50, tone: 'sage' }
        ],
        links: [
          { from: 'user', to: 'gw', label: 'burst reqs' },
          { from: 'gw', to: 'api', label: 'allowed only' }
        ],
        steps: [
          { title: 'Req #1 & #2 consume bucket tokens (2 -> 0)', active: ['user', 'gw', 'api'], linkIdx: 1, dir: 'fwd', badge: '200 OK (0 LEFT)' },
          { title: 'Req #3 at t=0s rejected with 429 Too Many Requests', active: ['user', 'gw'], linkIdx: 0, dir: 'fwd', badge: '429 THROTTLED' },
          { title: 'At t=1s bucket refills 1 token -> Req #4 allowed', active: ['gw', 'api'], linkIdx: 1, dir: 'fwd', badge: '+1 REFILLED -> 200 OK' }
        ]
      }
    },
    {
      id: 'sd4', num: 4, categoryId: 'sd_net', title: 'Sliding Window Log Rate Limiter', difficulty: 'Hard',
      prompt: 'Implement `createSlidingLimiter(limit, windowSec)` with `.allow(userId, nowSec)` rejecting requests when a user has >= `limit` timestamps strictly within `(nowSec - windowSec, nowSec]`.',
      example: 'limit 2 in 10s: t=1 ok, t=5 ok, t=9 false, t=12 ok (t=1 expired)',
      keyIdea: 'Evict timestamps `<= nowSec - windowSec` from the front of the user queue before checking `queue.length < limit`.',
      concepts: ['Sliding window', 'Per-tenant limits', 'Queue eviction'],
      starter: `function createSlidingLimiter(limit, windowSec) {
  // your code here
}

const rl = createSlidingLimiter(2, 10);
test("t=1 ok", rl.allow("u1", 1), true);
test("t=5 ok", rl.allow("u1", 5), true);
test("t=9 blocked", rl.allow("u1", 9), false);
test("t=12 expired t=1 -> ok", rl.allow("u1", 12), true);`,
      visual: {
        nodes: [
          { id: 'client', kind: 'laptop', title: 'User u1', sub: 'Timestamps', pill: 't = 1, 5, 9, 12', x: 20, y: 50, tone: 'neutral' },
          { id: 'redis', kind: 'cube', title: 'Redis ZSET', sub: 'Window = 10s', pill: 'Max 2 / win', x: 54, y: 50, tone: 'amber' },
          { id: 'backend', kind: 'server', title: 'Service', sub: 'Downstream', pill: 'Protected', x: 84, y: 50, tone: 'sage' }
        ],
        links: [
          { from: 'client', to: 'redis', label: 'check window' },
          { from: 'redis', to: 'backend', label: 'pass if < 2' }
        ],
        steps: [
          { title: 't=1 & t=5 added to Redis sorted set -> count = 2', active: ['client', 'redis'], linkIdx: 0, dir: 'fwd', badge: 'WINDOW [1, 5] OK' },
          { title: 't=9 blocked: 2 entries still in ( -1, 9 ]', active: ['redis'], linkIdx: 0, dir: 'fwd', badge: 'COUNT = 2 -> BLOCK' },
          { title: 't=12 evicts t=1 (<= 2), allows t=12', active: ['redis', 'backend'], linkIdx: 1, dir: 'fwd', badge: 'EVICT t=1 -> ALLOW' }
        ]
      }
    },
    {
      id: 'sd5', num: 5, categoryId: 'sd_net', title: 'Health-Check Circuit Breaker State Machine', difficulty: 'Medium',
      prompt: 'Implement `createCircuitBreaker(failThreshold, cooldownSec)` with `.call(nowSec, fn)` starting `CLOSED`, tripping `OPEN` after consecutive failures (throwing `"CIRCUIT_OPEN"` during cooldown), probing `HALF_OPEN` after cooldown.',
      example: '2 failures -> OPEN -> fast-fail until cooldown elapses',
      keyIdea: 'Track `state` (`CLOSED`/`OPEN`/`HALF_OPEN`), `failures`, and `openedAt`; reset to `CLOSED` when `HALF_OPEN` succeeds.',
      concepts: ['Fault isolation', 'Cascading failure', 'Half-open probe'],
      starter: `function createCircuitBreaker(failThreshold, cooldownSec) {
  // your code here
}

const cb = createCircuitBreaker(2, 10);
const fail = () => { throw new Error("down"); };
const ok = () => "healthy";

try { cb.call(0, fail); } catch (_) {}
try { cb.call(1, fail); } catch (_) {}
test("State trips OPEN", cb.getState(2), "OPEN");
let err = "";
try { cb.call(5, ok); } catch (e) { err = e.message; }
test("Fast-fails during cooldown", err, "CIRCUIT_OPEN");
test("Recovers after cooldown", cb.call(12, ok), "healthy");
test("Back to CLOSED", cb.getState(12), "CLOSED");`,
      visual: {
        nodes: [
          { id: 'caller', kind: 'laptop', title: 'API Service', sub: 'Breaker State', pill: 'CLOSED / OPEN', x: 22, y: 50, tone: 'sage' },
          { id: 'dep', kind: 'server', title: 'Payments DB', sub: 'Flaky Dep', pill: 'Cooldown 10s', x: 76, y: 50, tone: 'rose' }
        ],
        links: [
          { from: 'caller', to: 'dep', label: 'RPC call / fast-fail' }
        ],
        steps: [
          { title: 'CLOSED: 2 consecutive errors trip breaker to OPEN', active: ['caller', 'dep'], linkIdx: 0, dir: 'fwd', badge: '2 FAILS -> OPEN' },
          { title: 'OPEN: t=5s fast-fails locally without hitting Payments DB', active: ['caller'], linkIdx: 0, dir: 'fwd', badge: 'FAST FAIL (0ms)' },
          { title: 'HALF_OPEN -> CLOSED: t=12s probe succeeds', active: ['caller', 'dep'], linkIdx: 0, dir: 'rev', badge: 'PROBE OK -> CLOSED' }
        ]
      }
    },

    // 2. Caching, CDN & Eviction
    {
      id: 'sd6', num: 6, categoryId: 'sd_cache', title: 'LRU Cache With O(1) Get & Put', difficulty: 'Medium',
      prompt: 'Implement `LRUCache(capacity)` with `.get(key)` (returning `-1` if missing) and `.put(key, value)` evicting the least recently used key when over capacity.',
      example: 'Map insertion order in JS updates recency on delete + set',
      keyIdea: 'In JS `Map`, deleting and re-inserting moves a key to the end; `map.keys().next().value` is the oldest LRU key!',
      concepts: ['Cache eviction', 'Map recency', 'O(1) operations'],
      starter: `class LRUCache {
  // your code here
}

const c = new LRUCache(2);
c.put("k1", 100);
c.put("k2", 200);
test("Touch k1", c.get("k1"), 100);
c.put("k3", 300);
test("k2 evicted", c.get("k2"), -1);
test("k3 present", c.get("k3"), 300);`,
      visual: {
        nodes: [
          { id: 'app', kind: 'laptop', title: 'App Server', sub: 'Read / Write', pill: 'Cap = 2 Slots', x: 20, y: 50, tone: 'neutral' },
          { id: 'lru', kind: 'cube', title: 'LRU Cache', sub: 'Ordered Slots', pill: '[k1, k3]', x: 52, y: 50, tone: 'amber' },
          { id: 'db', kind: 'db', title: 'Origin DB', sub: 'Evicted Backup', pill: 'k2 evicted', x: 84, y: 50, tone: 'indigo' }
        ],
        links: [
          { from: 'app', to: 'lru', label: 'O(1) lookup' },
          { from: 'lru', to: 'db', label: 'evict LRU' }
        ],
        steps: [
          { title: 'get(k1) promotes k1 to Most Recently Used', active: ['app', 'lru'], linkIdx: 0, dir: 'fwd', badge: 'TOUCH k1 -> MRU' },
          { title: 'put(k3) overflows cap=2 -> evicts oldest k2', active: ['lru', 'db'], linkIdx: 1, dir: 'fwd', badge: 'EVICT k2' },
          { title: 'Cache now retains [k1, k3] hot in RAM', active: ['lru'], linkIdx: 0, dir: 'rev', badge: 'HOT: [k1, k3]' }
        ]
      }
    },
    {
      id: 'sd7', num: 7, categoryId: 'sd_cache', title: 'Cache-Aside Read-Through Pattern', difficulty: 'Easy',
      prompt: 'Implement `createCacheAside(store, dbFetch)` returning `read(key)`: return cached hit immediately, or fetch from `dbFetch(key)`, cache it, and return it.',
      example: 'Second read of same key hits cache with 0 DB calls',
      keyIdea: 'Check `cache.has(key)` first; on miss call `const val = dbFetch(key)`, save non-undefined value, return `val`.',
      concepts: ['Cache-aside', 'Read latency', 'Cold start'],
      starter: `function createCacheAside(dbFetch) {
  // your code here
}

let dbReads = 0;
const reader = createCacheAside((id) => {
  dbReads++;
  return { id, name: "User-" + id };
});

test("First miss", reader.read(7).name, "User-7");
test("Second hit", reader.read(7).name, "User-7");
test("DB hit count", dbReads, 1);`,
      visual: {
        nodes: [
          { id: 'api', kind: 'laptop', title: 'API Node', sub: 'read(7)', pill: 'GET /users/7', x: 20, y: 50, tone: 'neutral' },
          { id: 'redis', kind: 'cube', title: 'Redis', sub: 'In-Memory', pill: 'HIT ~1ms', x: 58, y: 24, tone: 'amber' },
          { id: 'pg', kind: 'db', title: 'Postgres', sub: 'Primary Disk', pill: 'MISS ~25ms', x: 58, y: 76, tone: 'indigo' }
        ],
        links: [
          { from: 'api', to: 'redis', label: '1. check cache' },
          { from: 'api', to: 'pg', label: '2. on miss fetch DB' },
          { from: 'pg', to: 'redis', label: '3. populate cache' }
        ],
        steps: [
          { title: '1. API checks Redis -> Cache Miss on id=7', active: ['api', 'redis'], linkIdx: 0, dir: 'fwd', badge: 'MISS -> FALLBACK' },
          { title: '2. Fetches row from Postgres & populates Redis', active: ['api', 'pg', 'redis'], linkIdx: 1, dir: 'fwd', badge: 'DB READ -> SET REDIS' },
          { title: '3. Next read(7) serves directly from Redis in ~1ms', active: ['api', 'redis'], linkIdx: 0, dir: 'rev', badge: 'CACHE HIT (0 DB CALLS)' }
        ]
      }
    },
    {
      id: 'sd8', num: 8, categoryId: 'sd_cache', title: 'Write-Through vs Write-Back Queue Buffer', difficulty: 'Medium',
      prompt: 'Build `createWriteBackCache(flushBatch)` with `.write(k, v)`, `.read(k)` (always reads newest buffered value), and `.flush()` sending all dirty keys in one batch to storage.',
      example: 'Multiple writes to same key coalesce into 1 DB flush',
      keyIdea: 'Store live values in `cache` AND track `dirtyKeys = new Set()`; `.flush()` drains `dirtyKeys` cleanly.',
      concepts: ['Write coalescing', 'Write-back buffer', 'Dirty set'],
      starter: `function createWriteBackCache(flushBatch) {
  // your code here
}

const flushed = [];
const wb = createWriteBackCache((entries) => flushed.push(entries));
wb.write("views", 1);
wb.write("views", 2);
wb.write("likes", 5);
test("Reads fresh buffered val", wb.read("views"), 2);
wb.flush();
test("Coalesced flush entries", flushed[0].sort((a, b) => a[0].localeCompare(b[0])), [["likes", 5], ["views", 2]]);`,
      visual: {
        nodes: [
          { id: 'client', kind: 'laptop', title: 'Writers', sub: 'High QPS Writes', pill: 'views=1 -> 2', x: 18, y: 50, tone: 'neutral' },
          { id: 'buf', kind: 'cube', title: 'Write Cache', sub: 'Dirty Set Buffer', pill: 'Coalesced!', x: 50, y: 50, tone: 'amber' },
          { id: 'disk', kind: 'db', title: 'Batch DB', sub: 'Async Flush', pill: '1 Batch Write', x: 82, y: 50, tone: 'sage' }
        ],
        links: [
          { from: 'client', to: 'buf', label: 'fast RAM writes' },
          { from: 'buf', to: 'disk', label: 'periodic flush' }
        ],
        steps: [
          { title: 'Writes to "views" coalesce in RAM buffer (1 -> 2)', active: ['client', 'buf'], linkIdx: 0, dir: 'fwd', badge: 'DIRTY: {views: 2, likes: 5}' },
          { title: 'Read serves latest buffered value immediately', active: ['buf'], linkIdx: 0, dir: 'rev', badge: 'READ views -> 2' },
          { title: 'Async flush persists 2 final keys in 1 batch', active: ['buf', 'disk'], linkIdx: 1, dir: 'fwd', badge: 'BATCH FLUSHED' }
        ]
      }
    },
    {
      id: 'sd9', num: 9, categoryId: 'sd_cache', title: 'CDN Cache Control & Purge Invalidation', difficulty: 'Easy',
      prompt: 'Build `createCdnEdge(originFetch)` supporting `get(path, nowSec)` using `maxAge` and `purge(path)` to invalidate an edge object immediately before TTL expiry.',
      example: 'purge("/logo.png") forces fresh origin pull on next request',
      keyIdea: 'Combine TTL expiry check with explicit `store.delete(path)` inside `purge(path)`.',
      concepts: ['Edge caching', 'Cache invalidation', 'Origin shield'],
      starter: `function createCdnEdge(maxAgeSec, originFetch) {
  // your code here
}

let ver = 1;
const cdn = createCdnEdge(300, () => "asset-v" + ver);
test("Edge caches v1", cdn.get("/app.js", 0), "asset-v1");
ver = 2;
test("Still cached before purge", cdn.get("/app.js", 50), "asset-v1");
cdn.purge("/app.js");
test("Purged fetches v2", cdn.get("/app.js", 51), "asset-v2");`,
      visual: {
        nodes: [
          { id: 'user', kind: 'laptop', title: 'Visitor', sub: 'Mumbai PoP', pill: 'GET /app.js', x: 18, y: 50, tone: 'neutral' },
          { id: 'edge', kind: 'gateway', title: 'CDN Edge', sub: 'TTL 300s', pill: 'Purgeable', x: 50, y: 50, tone: 'sage' },
          { id: 'origin', kind: 'server', title: 'Origin S3', sub: 'Deploy v2', pill: 'asset-v2', x: 82, y: 50, tone: 'amber' }
        ],
        links: [
          { from: 'user', to: 'edge', label: 'edge hit' },
          { from: 'edge', to: 'origin', label: 'pull on purge' }
        ],
        steps: [
          { title: 'Edge PoP serves cached v1 locally', active: ['user', 'edge'], linkIdx: 0, dir: 'rev', badge: 'EDGE HIT: v1' },
          { title: 'Deploy triggers purge("/app.js") on edge', active: ['edge'], linkIdx: 1, dir: 'fwd', badge: 'PURGE KEY' },
          { title: 'Next visitor pulls fresh asset-v2 from Origin', active: ['edge', 'origin'], linkIdx: 1, dir: 'rev', badge: 'REFRESH -> v2' }
        ]
      }
    },

    // 3. Sharding, Hashing & IDs
    {
      id: 'sd10', num: 10, categoryId: 'sd_scale', title: 'Consistent Hashing Ring With Virtual Nodes', difficulty: 'Hard',
      prompt: 'Implement `createHashRing(nodes, vnodes)` with `.addNode(id)`, `.removeNode(id)`, and `.getNode(key)` returning the clockwise node on a 360-degree hash ring.',
      example: 'Adding/removing 1 node only remaps ~1/N keys instead of all keys',
      keyIdea: 'Hash `nodeId + "#" + v` mod 360000, sort ring entries, and binary-search first entry `>= hash(key)` (wrapping to 0).',
      concepts: ['Consistent hashing', 'Virtual nodes', 'Minimal key churn'],
      starter: `function simpleHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 100000;
}

function createHashRing(nodes = [], vnodes = 5) {
  // your code here
}

const ring = createHashRing(["shard-A", "shard-B", "shard-C"], 10);
const keys = Array.from({ length: 100 }, (_, i) => "user:" + i);
const before = keys.map(k => ring.getNode(k));
ring.addNode("shard-D");
const after = keys.map(k => ring.getNode(k));
const moved = before.filter((n, i) => n !== after[i]).length;
test("Consistent routing < 45% moved on +1 node", moved > 0 && moved < 45, true);`,
      visual: {
        nodes: [
          { id: 'router', kind: 'laptop', title: 'Key Hash', sub: 'hash(user:42)', pill: '0..99999 Ring', x: 20, y: 50, tone: 'neutral' },
          { id: 'sa', kind: 'db', title: 'Shard A', sub: '10 vnodes', pill: 'Clockwise >= h', x: 64, y: 22, tone: 'sage' },
          { id: 'sb', kind: 'db', title: 'Shard B', sub: '10 vnodes', pill: 'Balanced', x: 84, y: 50, tone: 'amber' },
          { id: 'sc', kind: 'db', title: 'Shard C', sub: '+Shard D minimal churn', pill: '<45% remap', x: 64, y: 78, tone: 'indigo' }
        ],
        links: [
          { from: 'router', to: 'sa', label: 'clockwise' },
          { from: 'router', to: 'sb', label: 'ring match' },
          { from: 'router', to: 'sc', label: 'rebalance' }
        ],
        steps: [
          { title: 'Hash user keys onto circular [0..99999] ring', active: ['router'], linkIdx: 0, dir: 'fwd', badge: 'HASH -> RING POS' },
          { title: 'Walk clockwise to nearest virtual node', active: ['router', 'sb'], linkIdx: 1, dir: 'fwd', badge: 'ROUTE -> Shard B' },
          { title: 'Adding Shard D only steals adjacent slices (~25%)', active: ['router', 'sc'], linkIdx: 2, dir: 'fwd', badge: '+SHARD D: LOW CHURN' }
        ]
      }
    },
    {
      id: 'sd11', num: 11, categoryId: 'sd_scale', title: 'Base62 URL Shortener Encoder/Decoder', difficulty: 'Easy',
      prompt: 'Build `createShortener()` with `.shorten(longUrl)` generating unique Base62 short codes (`0-9a-zA-Z`) and `.resolve(code)` returning the original URL (or `null`).',
      example: 'Idempotent or counter-based unique short keys in O(1)',
      keyIdea: 'Increment a monotonic counter (offset by e.g. `100000`) and encode base-62 (`alphabet[n % 62]`).',
      concepts: ['Base62 encoding', 'TinyURL', 'Key collision free'],
      starter: `const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

function encodeBase62(num) {
  // your code here
}

function createShortener() {
  // your code here
}

const tiny = createShortener();
const c1 = tiny.shorten("https://funda.dev/SystemDesign");
const c2 = tiny.shorten("https://funda.dev/SQL");
test("Distinct codes", c1 !== c2, true);
test("Base62 chars only", /^[0-9a-zA-Z]+$/.test(c1), true);
test("Resolves original", tiny.resolve(c1), "https://funda.dev/SystemDesign");`,
      visual: {
        nodes: [
          { id: 'client', kind: 'laptop', title: 'POST /shorten', sub: 'Long URL', pill: 'funda.dev/...', x: 18, y: 50, tone: 'neutral' },
          { id: 'svc', kind: 'server', title: 'ID -> Base62', sub: 'Counter 100001', pill: 'Code: q0V', x: 50, y: 50, tone: 'sage' },
          { id: 'kv', kind: 'db', title: 'KV Store', sub: 'code -> URL', pill: '301 Redirect', x: 82, y: 50, tone: 'amber' }
        ],
        links: [
          { from: 'client', to: 'svc', label: 'long URL' },
          { from: 'svc', to: 'kv', label: 'save Base62' }
        ],
        steps: [
          { title: 'Submit long URL -> allocate unique integer ID', active: ['client', 'svc'], linkIdx: 0, dir: 'fwd', badge: 'ID = 100001' },
          { title: 'Convert integer to compact Base62 token', active: ['svc'], linkIdx: 1, dir: 'fwd', badge: 'BASE62 -> q0V' },
          { title: 'Store & serve fast 301/302 redirect lookup', active: ['svc', 'kv'], linkIdx: 1, dir: 'rev', badge: '301 -> LONG URL' }
        ]
      }
    },
    {
      id: 'sd12', num: 12, categoryId: 'sd_scale', title: 'Snowflake-Style Sortable Distributed ID', difficulty: 'Medium',
      prompt: 'Implement `createIdGenerator(workerId)` where `.nextId(tsMs)` returns a unique monotonically increasing string/BigInt combining timestamp + workerId + sequence within the same millisecond.',
      example: 'Two IDs generated in same ms differ via sequence counter and sort chronologically',
      keyIdea: 'Reset `seq = 0` when `tsMs > lastTs`, else increment `seq++`; pack `(BigInt(tsMs) << 12n) | (BigInt(workerId) << 6n) | BigInt(seq)`.',
      concepts: ['Twitter Snowflake', 'K-sortable IDs', 'Clock & sequence'],
      starter: `function createIdGenerator(workerId) {
  // your code here
}

const genA = createIdGenerator(1);
const genB = createIdGenerator(2);
const id1 = genA.nextId(1700000000000);
const id2 = genA.nextId(1700000000000);
const idB = genB.nextId(1700000000000);
test("Same ms increments", BigInt(id2) > BigInt(id1), true);
test("Different workers never collide", id1 !== idB, true);`,
      visual: {
        nodes: [
          { id: 'w1', kind: 'server', title: 'Worker #1', sub: '41b ts | 6b wId | 6b seq', pill: 'seq: 0 -> 1', x: 26, y: 25, tone: 'sage' },
          { id: 'w2', kind: 'server', title: 'Worker #2', sub: 'Independent Node', pill: 'workerId = 2', x: 26, y: 75, tone: 'indigo' },
          { id: 'db', kind: 'db', title: 'B-Tree Index', sub: 'K-Sortable IDs', pill: 'Zero Coordination', x: 76, y: 50, tone: 'amber' }
        ],
        links: [
          { from: 'w1', to: 'db', label: 'sortable 64b ID' },
          { from: 'w2', to: 'db', label: 'collision-free' }
        ],
        steps: [
          { title: 'Worker #1 emits 2 IDs in same ms using seq counter', active: ['w1', 'db'], linkIdx: 0, dir: 'fwd', badge: 'ID1 < ID2' },
          { title: 'Worker #2 embeds workerId=2 -> zero collision', active: ['w2', 'db'], linkIdx: 1, dir: 'fwd', badge: 'WORKER BITS DIFFER' },
          { title: 'Time-ordered keys append cleanly to DB B-Tree', active: ['db'], linkIdx: 0, dir: 'rev', badge: 'NO CENTRAL LOCK' }
        ]
      }
    },
    {
      id: 'sd13', num: 13, categoryId: 'sd_scale', title: 'Membership Check With Bloom Filter', difficulty: 'Medium',
      prompt: 'Build `BloomFilter(size)` with `.add(str)` and `.mightContain(str)` using 2 independent hash functions over a bit array (`0` false negatives!).',
      example: 'mightContain returns false -> guaranteed NOT in set',
      keyIdea: 'Compute two hashes `h1(s) % size` and `h2(s) % size`, set bits on `.add()`, check both bits === 1 on `.mightContain()`.',
      concepts: ['Probabilistic filter', 'False positives only', 'Zero disk hit'],
      starter: `class BloomFilter {
  // your code here
}

const bf = new BloomFilter(128);
["alice", "bob", "charlie"].forEach(u => bf.add(u));
test("Added present", bf.mightContain("alice") && bf.mightContain("charlie"), true);
test("Never seen returns false", bf.mightContain("not_in_bloom_xyz_999"), false);`,
      visual: {
        nodes: [
          { id: 'req', kind: 'laptop', title: 'Username Check', sub: 'h1(k), h2(k)', pill: 'Bit Indices', x: 18, y: 50, tone: 'neutral' },
          { id: 'bf', kind: 'cube', title: 'Bloom Filter', sub: '128-bit Array', pill: 'RAM Fast Gate', x: 50, y: 50, tone: 'sage' },
          { id: 'disk', kind: 'db', title: 'Users SSTable', sub: 'Disk Lookup', pill: 'Skipped on 0!', x: 82, y: 50, tone: 'amber' }
        ],
        links: [
          { from: 'req', to: 'bf', label: 'hash bit check' },
          { from: 'bf', to: 'disk', label: 'only if all bits = 1' }
        ],
        steps: [
          { title: 'Hash key into 2 bit slots in compact bit array', active: ['req', 'bf'], linkIdx: 0, dir: 'fwd', badge: 'CHECK BITS [h1, h2]' },
          { title: 'If any bit = 0 -> DEFINITELY absent (disk skipped!)', active: ['bf'], linkIdx: 0, dir: 'rev', badge: 'BIT 0 -> NO DISK READ' },
          { title: 'If all bits = 1 -> might exist -> confirm on disk', active: ['bf', 'disk'], linkIdx: 1, dir: 'fwd', badge: 'MAYBE -> CHECK DB' }
        ]
      }
    },

    // 4. Queues, Retries & Consensus
    {
      id: 'sd14', num: 14, categoryId: 'sd_rel', title: 'Idempotent Payment Processor With Key Dedup', difficulty: 'Medium',
      prompt: 'Build `createPaymentHandler()` where `.charge(idempotencyKey, amount)` executes the charge only on the first unseen key and returns the cached receipt with `{ duplicate: true }` on retries.',
      example: 'Network retry with same key never double-charges user',
      keyIdea: 'Store receipts in a `Map` keyed by `idempotencyKey`; if found, return `{ ...saved, duplicate: true }`.',
      concepts: ['Idempotency key', 'Safe retries', 'Exactly-once effect'],
      starter: `function createPaymentHandler() {
  // your code here
}

const pay = createPaymentHandler();
const r1 = pay.charge("order-99", 500);
const r2 = pay.charge("order-99", 500);
test("First charge", [r1.amount, r1.duplicate], [500, false]);
test("Retry deduplicated", [r2.amount, r2.duplicate, pay.totalCharged()], [500, true, 500]);`,
      visual: {
        nodes: [
          { id: 'app', kind: 'laptop', title: 'Checkout App', sub: 'Retry #2 (timeout)', pill: 'Key: order-99', x: 18, y: 50, tone: 'neutral' },
          { id: 'gw', kind: 'gateway', title: 'Payment API', sub: 'Idempotency Store', pill: 'Dedup Check', x: 52, y: 50, tone: 'sage' },
          { id: 'ledger', kind: 'db', title: 'Ledger DB', sub: 'Single Charge', pill: 'Total = $500', x: 84, y: 50, tone: 'amber' }
        ],
        links: [
          { from: 'app', to: 'gw', label: 'retry order-99' },
          { from: 'gw', to: 'ledger', label: 'write once only' }
        ],
        steps: [
          { title: 'Attempt 1: order-99 unseen -> charges $500 & saves key', active: ['app', 'gw', 'ledger'], linkIdx: 1, dir: 'fwd', badge: 'CHARGED $500' },
          { title: 'Network drops ACK -> Checkout retries order-99', active: ['app', 'gw'], linkIdx: 0, dir: 'fwd', badge: 'RETRY order-99' },
          { title: 'Payment API returns saved receipt without touching Ledger', active: ['gw', 'app'], linkIdx: 0, dir: 'rev', badge: 'DUPLICATE: CACHED OK' }
        ]
      }
    },
    {
      id: 'sd15', num: 15, categoryId: 'sd_rel', title: 'Pub/Sub Topic Broker With Dead-Letter Fallback', difficulty: 'Medium',
      prompt: 'Implement `createBroker(maxRetries)` supporting `.subscribe(topic, handler)`, `.publish(topic, msg)`, and `.deadLetters()` where messages throwing > `maxRetries` times move to dead-letter queue.',
      example: 'Poison messages move to DLQ instead of blocking subscribers',
      keyIdea: 'Try invoking subscriber up to `1 + maxRetries` times; on persistent error push `{ topic, msg, error }` into `dlq`.',
      concepts: ['Pub/Sub', 'Dead-letter queue', 'Async resilience'],
      starter: `function createBroker(maxRetries = 1) {
  // your code here
}

const broker = createBroker(1);
const okLog = [];
broker.subscribe("orders", (m) => {
  if (m.bad) throw new Error("poison");
  okLog.push(m.id);
});
broker.publish("orders", { id: 1 });
broker.publish("orders", { id: 2, bad: true });
test("Delivered valid", okLog, [1]);
test("Poison in DLQ", broker.deadLetters().length, 1);`,
      visual: {
        nodes: [
          { id: 'pub', kind: 'laptop', title: 'Producer', sub: 'publish(orders)', pill: 'msg #1, #2', x: 18, y: 50, tone: 'neutral' },
          { id: 'bus', kind: 'gateway', title: 'Broker', sub: 'Retry Policy (1x)', pill: 'Topic: orders', x: 50, y: 50, tone: 'sage' },
          { id: 'sub', kind: 'server', title: 'Consumer', sub: 'Processes #1', pill: 'OK: [1]', x: 82, y: 24, tone: 'amber' },
          { id: 'dlq', kind: 'db', title: 'Dead Letter Q', sub: 'Poison Msg #2', pill: 'DLQ: 1', x: 82, y: 76, tone: 'rose' }
        ],
        links: [
          { from: 'pub', to: 'bus', label: 'events' },
          { from: 'bus', to: 'sub', label: 'deliver' },
          { from: 'bus', to: 'dlq', label: 'on max retries' }
        ],
        steps: [
          { title: 'Producer publishes valid #1 -> delivered to Consumer', active: ['pub', 'bus', 'sub'], linkIdx: 1, dir: 'fwd', badge: 'MSG #1 -> OK' },
          { title: 'Poison msg #2 fails initial + 1 retry attempt', active: ['bus', 'sub'], linkIdx: 1, dir: 'fwd', badge: 'RETRY FAILED' },
          { title: 'Broker isolates msg #2 into Dead Letter Queue', active: ['bus', 'dlq'], linkIdx: 2, dir: 'fwd', badge: 'MOVED TO DLQ' }
        ]
      }
    },
    {
      id: 'sd16', num: 16, categoryId: 'sd_rel', title: 'Quorum Read & Write Consistency (`R + W > N`)', difficulty: 'Medium',
      prompt: 'Given `N` replica nodes storing `{ value, version }`, implement `writeQuorum(replicas, val, W)` writing highest `version + 1` to `W` nodes, and `readQuorum(replicas, R)` returning the value with highest `version` across `R` nodes.',
      example: 'N=3, W=2, R=2 guarantees overlap so reads always see latest write!',
      keyIdea: 'Because `W + R > N`, any subset of `R` nodes MUST overlap at least one node from the latest `W` writes.',
      concepts: ['Dynamo quorum', 'Version vector', 'Eventual vs strong'],
      starter: `function writeQuorum(replicas, val, W) {
  // your code here
}

function readQuorum(replicas, R) {
  // your code here
}

const nodes = [{ val: "v1", ver: 1 }, { val: "v1", ver: 1 }, { val: "v1", ver: 1 }];
writeQuorum(nodes, "v2", 2); // writes nodes[0], nodes[1]
// Read last R=2 nodes (nodes[1], nodes[2]) -> must still see v2!
test("Overlap sees v2", readQuorum(nodes.slice(-2), 2), "v2");`,
      visual: {
        nodes: [
          { id: 'coord', kind: 'laptop', title: 'Coordinator', sub: 'N=3, W=2, R=2', pill: 'R + W > N', x: 20, y: 50, tone: 'neutral' },
          { id: 'r1', kind: 'db', title: 'Replica 1', sub: 'ver: 2 (v2)', pill: 'Written', x: 64, y: 22, tone: 'sage' },
          { id: 'r2', kind: 'db', title: 'Replica 2', sub: 'ver: 2 (OVERLAP)', pill: 'Fresh!', x: 84, y: 50, tone: 'amber' },
          { id: 'r3', kind: 'db', title: 'Replica 3', sub: 'ver: 1 (stale)', pill: 'Stale v1', x: 64, y: 78, tone: 'rose' }
        ],
        links: [
          { from: 'coord', to: 'r1', label: 'write W=2' },
          { from: 'coord', to: 'r2', label: 'overlap R∩W' },
          { from: 'coord', to: 'r3', label: 'read R=2' }
        ],
        steps: [
          { title: 'Write Quorum (W=2) updates Replica 1 & 2 to ver: 2', active: ['coord', 'r1', 'r2'], linkIdx: 0, dir: 'fwd', badge: 'W=2 ACKED' },
          { title: 'Read Quorum (R=2) queries Replica 2 & 3', active: ['coord', 'r2', 'r3'], linkIdx: 2, dir: 'rev', badge: 'READS [ver:2, ver:1]' },
          { title: 'Max version wins -> Coordinator returns fresh v2', active: ['coord', 'r2'], linkIdx: 1, dir: 'rev', badge: 'HIGHEST VER -> v2' }
        ]
      }
    }
  ],

  cheatsheets: [
    {
      title: 'Numbers Every Engineer Should Know',
      note: 'Order-of-magnitude latency guide for back-of-the-envelope design.',
      code: `L1 / RAM access        ~1 - 100 ns
Redis / Memcached RTT  ~0.5 - 1 ms
SSD random read        ~100 us
Same-DC network hop    ~0.5 ms
Cross-region RTT       ~50 - 150 ms`
    },
    {
      title: 'Caching Strategies',
      note: 'Pick based on read/write ratio and tolerance for stale data.',
      code: `Cache-Aside   : App reads cache -> miss -> DB -> set cache
Write-Through : App writes cache + DB synchronously (safe, slower write)
Write-Back    : App writes cache fast -> async batch flush (risk on crash)`
    },
    {
      title: 'Rate Limiting Algorithms',
      note: 'Token bucket handles bursts; sliding log gives exact accuracy.',
      code: `Token Bucket       : allows bursts up to cap; refills steadily
Leaky Bucket       : smooth constant outflow queue
Sliding Window Log : exact count over rolling window (more RAM)`
    },
    {
      title: 'CAP Theorem & Quorums',
      note: 'During a network partition (P), choose Consistency (CP) or Availability (AP).',
      code: `R + W > N  -> Strong overlap consistency (Dynamo style)
CP Systems -> ZooKeeper, etcd, HBase (reject writes if quorum lost)
AP Systems -> Cassandra, DynamoDB (stay writable, resolve conflicts later)`
    },
    {
      title: 'Scaling Databases Step by Step',
      note: 'Scale vertically and read-replicas before jumping to sharding.',
      code: `1. Indexes + query tuning
2. Read Replicas (offload read-heavy traffic)
3. Caching Layer (Redis for hot keys)
4. Partitioning / Sharding (consistent hashing by shard key)`
    },
    {
      title: 'Reliability Patterns',
      note: 'Prevent retries from multiplying outages.',
      code: `Exponential Backoff + Jitter : avoid thundering herd
Circuit Breaker              : fast-fail down dependencies
Idempotency Keys             : safe retries without duplicate side effects
Dead-Letter Queue (DLQ)      : quarantine poison events`
    }
  ],

  quizzes: [
    {
      id: 'sdq1', topic: 'Caching',
      question: 'What happens during a "Cache Stampede" (Thundering Herd) when a hot cache key expires?',
      code: `10,000 concurrent requests -> hot_key MISS -> ???`,
      options: ['Redis auto-regenerates it', 'Thousands of requests simultaneously hit the origin DB for the same key', 'Data becomes corrupted', 'TTL doubles automatically'],
      answer: 1,
      explanation: 'Mitigate cache stampedes with request coalescing (singleflight locks), probabilistic early expiration, or stale-while-revalidate.'
    },
    {
      id: 'sdq2', topic: 'Consistent Hashing',
      question: 'Why do consistent hashing rings add "virtual nodes" per physical server?',
      code: `shard-A#1, shard-A#2 ... shard-A#100`,
      options: ['To double memory', 'To balance key distribution evenly and reduce hotspots on small clusters', 'To encrypt keys', 'To bypass DNS'],
      answer: 1,
      explanation: 'With only 3-4 physical points on a ring, partitions can be badly skewed. Virtual nodes spread each server across many positions for even load.'
    },
    {
      id: 'sdq3', topic: 'Distributed Systems',
      question: 'If a replicated store has `N = 5` replicas and `W = 3`, what minimum `R` guarantees strong read-your-writes overlap?',
      code: `R + W > N`,
      options: ['R = 1', 'R = 2', 'R = 3', 'R = 5'],
      answer: 2,
      explanation: 'We need `R + 3 > 5`, so minimum `R = 3` (at least 1 node overlaps every write quorum).'
    },
    {
      id: 'sdq4', topic: 'Networking',
      question: 'Why use an L7 Load Balancer over an L4 Load Balancer?',
      code: `L4 (TCP/IP) vs L7 (HTTP/HTTPS)`,
      options: ['L7 is always faster', 'L7 inspects HTTP paths, headers, and cookies to route `/api` vs `/static` cleanly', 'L4 cannot balance TCP', 'L7 needs zero TLS termination'],
      answer: 1,
      explanation: 'L4 balances raw TCP/UDP packets quickly; L7 terminates TLS and routes intelligently by URL path, headers, JWTs, or canary rules.'
    },
    {
      id: 'sdq5', topic: 'Reliability',
      question: 'Why add random "jitter" to exponential backoff retries?',
      code: `delay = base * (2 ** attempt) + randomJitter()`,
      options: ['Saves CPU cycles', 'Spreads retry waves out so all clients do not hammer a recovering server at the exact same instant', 'Compresses payloads', 'Prevents DNS caching'],
      answer: 1,
      explanation: 'Pure exponential backoff still causes synchronized retry spikes; jitter desynchronizes clients smoothly.'
    },
    {
      id: 'sdq6', topic: 'Storage',
      question: 'When should you pick a Write-Through cache over Write-Back?',
      code: `Write-Through vs Write-Back`,
      options: ['Never', 'When data loss on cache node crash is unacceptable (consistency over raw write speed)', 'Only for static images', 'When reads are zero'],
      answer: 1,
      explanation: 'Write-Through persists to both cache and DB before ACKing; Write-Back ACKs from RAM first and risks losing un-flushed dirty data on crash.'
    },
    {
      id: 'sdq7', topic: 'Messaging',
      question: 'What is the main role of a Dead-Letter Queue (DLQ)?',
      code: `Consumer fails 5x -> move message to DLQ`,
      options: ['Delete old logs', 'Isolate repeatedly failing poison messages so healthy messages continue processing', 'Speed up TLS', 'Store SQL indexes'],
      answer: 1,
      explanation: 'Without a DLQ, one unparseable message can endlessly retry and stall an entire queue partition.'
    },
    {
      id: 'sdq8', topic: 'Databases',
      question: 'What trade-off does adding a database index introduce?',
      code: `CREATE INDEX idx_email ON users(email);`,
      options: ['Faster reads AND faster writes', 'Much faster reads, slightly slower writes/inserts and extra disk space', 'Breaks ACID', 'Replaces primary keys'],
      answer: 1,
      explanation: 'Every INSERT/UPDATE/DELETE must also update the B-Tree index structure, trading write throughput and disk for fast O(log n) reads.'
    },
    {
      id: 'sdq9', topic: 'APIs',
      question: 'How do REST/payment APIs make POST retries safe against double-charging?',
      code: `POST /charges  Header: Idempotency-Key: uuid-123`,
      options: ['HTTP 301 redirects', 'Client sends a unique Idempotency-Key cached alongside the result on the server', 'Disable timeouts', 'Use UDP'],
      answer: 1,
      explanation: 'Storing `(idempotencyKey -> savedResponse)` lets the server replay the first response on retries instead of executing twice.'
    },
    {
      id: 'sdq10', topic: 'URL Shortener',
      question: 'How many unique 7-character Base62 short URLs (`[0-9a-zA-Z]^7`) exist?',
      code: `62 ** 7`,
      options: ['~3.5 million', '~3.5 trillion', '~620,000', '~1 billion'],
      answer: 1,
      explanation: '`62^7 ≈ 3.52 trillion` combinations: enough for over 100 years at 1,000 new URLs per second!'
    },
    {
      id: 'sdq11', topic: 'Rate Limiting',
      question: 'Which HTTP status code should an API Gateway return when rate limiting a client?',
      code: `4xx vs 5xx`,
      options: ['503 Service Unavailable', '429 Too Many Requests', '403 Forbidden', '500 Internal Error'],
      answer: 1,
      explanation: '`429 Too Many Requests` (optionally with `Retry-After`) signals client throttling cleanly without looking like a server crash.'
    },
    {
      id: 'sdq12', topic: 'Realtime',
      question: 'When is Server-Sent Events (SSE) simpler than WebSockets?',
      code: `Server -> Client unidirectional updates`,
      options: ['Multiplayer FPS games', 'Unidirectional live feeds (AI streaming tokens, stock tickers, notifications) over plain HTTP', 'Binary peer-to-peer video', 'Offline storage'],
      answer: 1,
      explanation: 'SSE runs over standard HTTP with built-in browser auto-reconnect when only the server needs to push text/events.'
    },
    {
      id: 'sdq13', topic: 'Microservices',
      question: 'What does a Circuit Breaker protect against?',
      code: `CLOSED -> OPEN -> HALF_OPEN`,
      options: ['SQL injection', 'Cascading timeouts and thread-pool exhaustion when a downstream service hangs', 'XSS cookies', 'Memory leaks in CSS'],
      answer: 1,
      explanation: 'Tripping OPEN fast-fails requests immediately, freeing upstream worker threads while giving the failing service room to recover.'
    },
    {
      id: 'sdq14', topic: 'Sharding',
      question: 'What is a "hot partition" problem in a sharded database?',
      code: `shardKey = hash(celebrity_user_id)`,
      options: ['CPU overheating', 'Skewed traffic/data piling disproportionately onto one shard while others sit idle', 'Too many read replicas', 'Broken DNS TTL'],
      answer: 1,
      explanation: 'If one celebrity user or date key receives massive traffic, add a random suffix/salt (`key + "_" + (rand % K)`) or choose a higher-cardinality shard key.'
    },
    {
      id: 'sdq15', topic: 'Probabilistic DS',
      question: 'Which statement is TRUE about a Bloom Filter?',
      code: `bf.mightContain(key)`,
      options: ['Zero false positives, possible false negatives', 'Zero false negatives, small chance of false positives', 'Stores exact values compressed', 'Deletes items in O(1)'],
      answer: 1,
      explanation: 'If any bit is 0, the item is 100% NOT present (zero false negatives). Bit collisions can rarely say "maybe" when absent (false positive).'
    }
  ]
};
