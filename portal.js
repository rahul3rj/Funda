(() => {
  'use strict';

  const JS_RAW = window.JS_FUNDA_DATA || { scratchpadStarter: '', categories: [], questions: [], cheatsheets: [], quizzes: [] };
  const MORE_TRACKS = window.FUNDA_TRACK_DATA || {};

  const TRACK_META = {
    js: {
      id: 'js',
      name: 'JavaScript',
      route: '/JavaScript',
      curriculumLabel: 'JS Curriculum',
      dirTitle: '50 JavaScript Challenges',
      dirSub: 'Pick any problem to open it in the editor and run built-in tests.',
      quizTitle: 'JavaScript Basics Quiz',
      cheatsTitle: 'JavaScript Core Cheatsheets',
      cheatsSub: 'Quick mental models for coercion, arrays, `this` binding, the event loop, and helpers.',
      fileExt: 'js',
      desc: 'Master variables, closures, prototypes, ES6+, async event loops, and classic JS quirks.',
      topics: ['Types & Coercion', 'Closures & this', 'Promises & Async', 'Prototypes'],
      iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E"/><path d="M12.6 17.6c.4.7.9 1.2 1.8 1.2.8 0 1.3-.4 1.3-.9 0-.6-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.5l-1.5.9c-.3-.6-.7-.8-1.2-.8-.6 0-.9.3-.9.8 0 .5.3.8 1.2 1.1l.5.2c1.6.7 2.5 1.4 2.5 3 0 1.7-1.4 2.7-3.2 2.7-1.8 0-2.9-.8-3.5-1.9l1.7-.9zm-6.1.2c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2v-6.3h1.9v6.4c0 2-1.1 2.9-2.8 2.9-1.5 0-2.4-.8-2.8-1.7l1.5-1z" fill="#181818"/></svg>`
    },
    nodejs: {
      id: 'nodejs',
      name: 'Node.js',
      route: '/NodeJs',
      curriculumLabel: 'Node Curriculum',
      dirTitle: '40 Node.js Fundamentals',
      dirSub: 'Practice process, fs, path, Buffers, EventEmitter, Streams, Middleware, and Crypto right in the browser.',
      quizTitle: 'Node.js Core Quiz',
      cheatsTitle: 'Node.js Core Cheatsheets',
      cheatsSub: 'Quick references for path resolution, virtual fs, Buffer bytes, concurrency pools, and HMAC security.',
      fileExt: 'js',
      desc: 'Build backend intuition with in-browser Node shims for fs, path, Buffer, EventEmitter, streams, and middleware.',
      topics: ['fs & path', 'Buffers & Binary', 'EventEmitter & Streams', 'HTTP & Crypto'],
      iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z" fill="#5FA04E"/><path d="M12 4.5l6.4 3.7v7.6L12 19.5l-6.4-3.7V8.2L12 4.5z" fill="#1B2B17" fill-opacity="0.25"/><text x="12" y="14.5" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="6.8" fill="#FFFFFF">JS</text></svg>`
    },
    typescript: {
      id: 'typescript',
      name: 'TypeScript',
      route: '/TypeScript',
      curriculumLabel: 'TS Curriculum',
      dirTitle: '40 TypeScript Challenges',
      dirSub: 'Practice strict types, narrowing, generics, utility types, overloads, and schema combinators.',
      quizTitle: 'TypeScript Essentials Quiz',
      cheatsTitle: 'TypeScript Core Cheatsheets',
      cheatsSub: 'Quick mental models for unknown vs any, type guards, keyof, Partial/Pick/Omit, and conditional types.',
      fileExt: 'ts',
      desc: 'Level up type-safe design with tuples, discriminated unions, generics, keyof, utility types, and state machines.',
      topics: ['Unions & Narrowing', 'Generics & keyof', 'Utility Types', 'Overloads & never'],
      iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6"/><path d="M10.4 13.1H8.2v6.2H6.3v-6.2H4.1v-1.6h6.3v1.6zm3.2 4.6c.4.3.9.5 1.5.5.6 0 1-.2 1-.6 0-.4-.3-.6-1.1-.9-.5-.2-.9-.4-1.2-.6-.6-.4-.9-.9-.9-1.6 0-1.3 1-2.2 2.6-2.2.9 0 1.7.2 2.2.7l-.9 1.3c-.4-.3-.9-.5-1.4-.5-.5 0-.8.2-.8.5 0 .4.3.6 1.1.9.6.2 1 .4 1.3.7.6.4.9.9.9 1.6 0 1.4-1.1 2.3-2.8 2.3-1 0-2-.3-2.6-.9l1.1-1.4z" fill="#FFFFFF"/></svg>`
    },
    dsa: {
      id: 'dsa',
      name: 'DSA',
      route: '/DSA',
      curriculumLabel: 'DSA Curriculum',
      dirTitle: '45 Data Structures & Algorithms',
      dirSub: 'Solve foundational problems across arrays, sliding windows, stacks, linked lists, trees, graphs, and DP.',
      quizTitle: 'DSA Foundations Quiz',
      cheatsTitle: 'DSA Pattern Cheatsheets',
      cheatsSub: 'Big-O complexity table, sliding window, monotonic stack, binary search, BFS/DFS, and backtracking.',
      fileExt: 'js',
      desc: 'Master core problem-solving patterns from Two Pointers and Linked Lists to Binary Search, Trees, Graphs, and DP.',
      topics: ['Sliding Window & Stacks', 'Linked Lists & Search', 'Trees, Graphs & Tries', 'Dynamic Programming'],
      iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 6.5L7 12M12 6.5L17 12M7 12L4.5 17.5M7 12L9.5 17.5M17 12L14.5 17.5M17 12L19.5 17.5" stroke="#C586C0" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="5.5" r="2.1" fill="#C586C0"/><circle cx="7" cy="12" r="1.9" fill="#C586C0"/><circle cx="17" cy="12" r="1.9" fill="#C586C0"/><circle cx="4.5" cy="17.5" r="1.5" fill="#E2AA5B"/><circle cx="9.5" cy="17.5" r="1.5" fill="#E2AA5B"/><circle cx="14.5" cy="17.5" r="1.5" fill="#E2AA5B"/><circle cx="19.5" cy="17.5" r="1.5" fill="#E2AA5B"/></svg>`
    },
    python: {
      id: 'python',
      name: 'Python',
      route: '/Python',
      curriculumLabel: 'Python Curriculum',
      dirTitle: '35 Python Challenges',
      dirSub: 'Practice slicing, Counter/defaultdict, closures, decorators, dunder OOP, generators, and heapq in real CPython WASM.',
      quizTitle: 'Python Core Quiz',
      cheatsTitle: 'Python Core Cheatsheets',
      cheatsSub: 'Quick references for slicing, mutable default traps, comprehensions, heaps, and dunder methods.',
      fileExt: 'py',
      desc: 'Brush up Pythonic syntax, comprehensions, decorators, generators, dunder methods, and interview traps.',
      topics: ['Slicing & Dicts', 'Closures & Decorators', 'OOP & Generators', 'Heaps & LRU'],
      iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5C4.5 6.3 3 7.6 3 10.6c0 3 1.3 4.3 3.3 4.3h1.8v-2.1c0-1.6 1.3-2.9 2.9-2.9h4.1c1.3 0 2.3-1 2.3-2.3V4.3C17.4 2.8 15.6 2 11.9 2zm-2 1.7a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" fill="#3776AB"/><path d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5c2 0 3.5-1.3 3.5-4.3 0-3-1.3-4.3-3.3-4.3h-1.8v2.1c0 1.6-1.3 2.9-2.9 2.9H8.9c-1.3 0-2.3 1-2.3 2.3v3.3c0 1.5 1.8 2.3 5.5 2.3zm2-1.7a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" fill="#FFD43B"/></svg>`
    },
    sql: {
      id: 'sql',
      name: 'SQL',
      route: '/SQL',
      curriculumLabel: 'SQL Curriculum',
      dirTitle: '26 SQL Query Challenges',
      dirSub: 'Write real SQLite queries against seeded tables with live table & pipeline visualization below.',
      quizTitle: 'SQL & Databases Quiz',
      cheatsTitle: 'SQL Query Cheatsheets',
      cheatsSub: 'Execution order, JOIN nuances, NULL logic, CTEs, and window functions at a glance.',
      fileExt: 'sql',
      desc: 'Practice JOINs, HAVING, NULL handling, CTEs, and window functions with live table & pipeline visuals.',
      topics: ['WHERE & NULL', 'JOINs & Anti-Join', 'GROUP BY & HAVING', 'CTEs & Windows'],
      iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#38BDF8" fill-opacity="0.25" stroke="#38BDF8" stroke-width="1.6"/><path d="M4.5 6v5.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" stroke="#38BDF8" stroke-width="1.6"/><path d="M4.5 11.5V17c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5.5" stroke="#38BDF8" stroke-width="1.6"/></svg>`
    },
    systemdesign: {
      id: 'systemdesign',
      name: 'System Design',
      route: '/SystemDesign',
      curriculumLabel: 'System Design',
      dirTitle: '16 System Design Drills',
      dirSub: 'Implement rate limiters, consistent hashing, caches, Base62 shorteners, and quorums with live architecture diagrams.',
      quizTitle: 'System Design Quiz',
      cheatsTitle: 'System Design Cheatsheets',
      cheatsSub: 'Latency numbers, caching patterns, CAP quorums, scaling stages, and reliability checklists.',
      fileExt: 'js',
      desc: 'Build core distributed primitives and visualize packet flow across interactive architecture diagrams.',
      topics: ['DNS & Rate Limits', 'LRU & Caching', 'Consistent Hashing', 'Quorums & Queues'],
      iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="6" height="6" rx="1.5" fill="#E2AA5B"/><rect x="15" y="4" width="6" height="6" rx="1.5" fill="#9FD179"/><rect x="9" y="14.5" width="6" height="6" rx="1.5" fill="#38BDF8"/><path d="M9 7h6M6 10v3.5l3 2M18 10v3.5l-3 2" stroke="#b7afa2" stroke-width="1.5" stroke-linecap="round"/></svg>`
    }
  };

  const TRACK_REGISTRY = {
    js: { ...JS_RAW, id: 'js', fileExt: 'js' },
    nodejs: MORE_TRACKS.nodejs || { id: 'nodejs', categories: [], questions: [], cheatsheets: [], quizzes: [], scratchpadStarter: '', fileExt: 'js' },
    typescript: MORE_TRACKS.typescript || { id: 'typescript', categories: [], questions: [], cheatsheets: [], quizzes: [], scratchpadStarter: '', fileExt: 'ts' },
    dsa: MORE_TRACKS.dsa || { id: 'dsa', categories: [], questions: [], cheatsheets: [], quizzes: [], scratchpadStarter: '', fileExt: 'js' },
    python: MORE_TRACKS.python || { id: 'python', categories: [], questions: [], cheatsheets: [], quizzes: [], scratchpadStarter: '', fileExt: 'py' },
    sql: MORE_TRACKS.sql || { id: 'sql', categories: [], questions: [], cheatsheets: [], quizzes: [], scratchpadStarter: '', fileExt: 'sql' },
    systemdesign: MORE_TRACKS.systemdesign || { id: 'systemdesign', categories: [], questions: [], cheatsheets: [], quizzes: [], scratchpadStarter: '', fileExt: 'js' }
  };

  let DATA = TRACK_REGISTRY.js;
  const I18N = window.FUNDA_I18N || { languages: [{ code: 'en', short: 'EN', label: 'English' }], strings: { en: {} } };
  const TRACK_VIDEOS = {
    js: {
      id: 'hdI2bqOjy3c',
      title: 'JavaScript Tut Video',
      pill: 'JS Tut Video',
      caption: 'Traversy Media · ~1h 41m JS Crash Course'
    },
    nodejs: {
      id: 'SccSCuHhOw0',
      title: 'Node.js Tut Video',
      pill: 'Node Tut Video',
      caption: 'Web Dev Simplified · ~36m Express & Node.js'
    },
    typescript: {
      id: 'p6dO9u0M7MQ',
      title: 'TypeScript Tut Video',
      pill: 'TS Tut Video',
      caption: 'Matt Pocock · ~1h 03m TypeScript'
    },
    dsa: {
      id: 'RpLnQnurpLY',
      title: 'DSA Tut Video',
      pill: 'DSA Tut Video',
      caption: 'freeCodeCamp.org · ~1h 14m Visual DSA'
    },
    python: {
      id: 'VchuKL44s6E',
      title: 'Python Tut Video',
      pill: 'Python Tut Video',
      caption: 'Tech With Tim · ~1h 20m Python'
    },
    sql: {
      id: '5OdVJbNCSso',
      title: 'SQL Tut Video',
      pill: 'SQL Tut Video',
      caption: 'Bro Code · ~3h SQL Full Course'
    },
    systemdesign: {
      id: 'SHkbPm1Wrno',
      title: 'System Design Tut Video',
      pill: 'SysDesign Tut',
      caption: 'Hello Interview · ~1h 08m System Design'
    }
  };

  function getTrackVideoMeta(trackId = state?.track) {
    const v = TRACK_VIDEOS[trackId] || TRACK_VIDEOS.js;
    return {
      ...v,
      embedUrl: `https://www.youtube.com/embed/${v.id}?rel=0&modestbranding=1`,
      watchUrl: `https://www.youtube.com/watch?v=${v.id}`
    };
  }

  const DSA_LANGS = {
    js:   { id: 'js',   label: 'JavaScript', ext: 'js',   compiler: null },
    py:   { id: 'py',   label: 'Python',     ext: 'py',   compiler: 'pyodide' },
    java: { id: 'java', label: 'Java',       ext: 'java', compiler: 'openjdk-jdk-22+36', langName: 'Java' },
    cpp:  { id: 'cpp',  label: 'C++',        ext: 'cpp',  compiler: 'gcc-13.2.0', langName: 'C++' },
    c:    { id: 'c',    label: 'C',          ext: 'c',    compiler: 'gcc-13.2.0-c', langName: 'C' },
    rs:   { id: 'rs',   label: 'Rust',       ext: 'rs',   compiler: 'rust-1.100.0', langName: 'Rust' }
  };

  const STORAGE = {
    theme: 'jsfunda_theme',
    lang: 'funda_ui_lang',
    dsaLang: 'funda_dsa_lang',
    mode: 'jsfunda_mode',
    activeQ: 'jsfunda_active_q',
    solved: 'jsfunda_solved',
    view: 'jsfunda_view',
    codeMap: 'jsfunda_code_map',
    notesMap: 'funda_notes_map',
    quizAnswers: 'funda_quiz_answers',
    hintHidden: 'jsfunda_hint_hidden',
    sidebarCollapsed: 'funda_sidebar_collapsed',
    stackedLayout: 'funda_stacked_layout',
    videoState: 'funda_video_state'
  };

  function getTrackStorageKey(baseKey, trackId) {
    if (trackId === 'js') return baseKey;
    const clean = baseKey.replace(/^(jsfunda_|funda_)/, '');
    return `funda_${trackId}_${clean}`;
  }

  function safeLoadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function trackEvent(eventName, params = {}) {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
      }
    } catch (_) {}
  }

  let pendingSpaRedirect = null;
  try {
    pendingSpaRedirect = sessionStorage.getItem('funda_spa_route');
    if (pendingSpaRedirect) sessionStorage.removeItem('funda_spa_route');
  } catch (_) {}

  function shouldUseHashRouting() {
    return window.location.protocol === 'file:';
  }

  function resolveRouteFromLocation() {
    if (pendingSpaRedirect && TRACK_REGISTRY[pendingSpaRedirect]) {
      return pendingSpaRedirect;
    }
    const hash = (window.location.hash || '').replace(/^#\/?/, '').trim().toLowerCase();
    const pathname = (window.location.pathname || '/').replace(/^\/+|\/+$/g, '').toLowerCase();
    const raw = shouldUseHashRouting() ? hash : (pathname || hash);

    if (!raw || raw === 'index.html' || raw === 'home') return 'home';
    if (raw === 'javascript' || raw === 'js') return 'js';
    if (raw === 'nodejs' || raw === 'node') return 'nodejs';
    if (raw === 'typescript' || raw === 'ts') return 'typescript';
    if (raw === 'dsa') return 'dsa';
    if (raw === 'python' || raw === 'py') return 'python';
    if (raw === 'sql') return 'sql';
    if (raw === 'systemdesign' || raw === 'system-design') return 'systemdesign';
    return 'home';
  }

  let isInitialized = false;
  const initialRoute = resolveRouteFromLocation();

  const state = {
    routeMode: initialRoute === 'home' ? 'home' : 'track', // 'home' | 'track'
    track: initialRoute === 'home' ? 'js' : initialRoute,
    theme: localStorage.getItem(STORAGE.theme) || 'dark',
    lang: localStorage.getItem(STORAGE.lang) || 'en',
    dsaLang: DSA_LANGS[localStorage.getItem(STORAGE.dsaLang)] ? localStorage.getItem(STORAGE.dsaLang) : 'js',
    mode: 'question',
    activeQuestionId: 'q1',
    solvedSet: new Set(),
    codeMap: {},
    notesMap: {},
    quizAnswers: {},
    quizTopic: 'all',
    quizIndex: 0,
    activeView: localStorage.getItem(STORAGE.view) || 'workspace',
    filter: 'all',
    dirDiff: 'all',
    dirSearch: '',
    hintHidden: localStorage.getItem(STORAGE.hintHidden) === 'true',
    sidebarCollapsed: localStorage.getItem(STORAGE.sidebarCollapsed) === 'true',
    stackedLayout: localStorage.getItem(STORAGE.stackedLayout) === 'true',
    videoState: localStorage.getItem(STORAGE.videoState) || 'open',
    expandedCats: new Set()
  };

  function hydrateTrackState(trackId) {
    const tId = TRACK_REGISTRY[trackId] ? trackId : 'js';
    state.track = tId;
    DATA = TRACK_REGISTRY[tId];

    const solvedKey = getTrackStorageKey(STORAGE.solved, tId);
    const activeQKey = getTrackStorageKey(STORAGE.activeQ, tId);
    const modeKey = getTrackStorageKey(STORAGE.mode, tId);
    const codeKey = getTrackStorageKey(STORAGE.codeMap, tId);
    const notesKey = getTrackStorageKey(STORAGE.notesMap, tId);
    const quizKey = getTrackStorageKey(STORAGE.quizAnswers, tId);

    const firstQ = (DATA.questions[0] && DATA.questions[0].id) || 'q1';
    const storedQ = localStorage.getItem(activeQKey);
    const validQ = DATA.questions.some(q => q.id === storedQ) ? storedQ : firstQ;

    state.mode = localStorage.getItem(modeKey) || 'question';
    state.activeQuestionId = validQ;
    state.solvedSet = new Set(safeLoadJson(solvedKey, []));
    state.codeMap = safeLoadJson(codeKey, {});
    state.notesMap = safeLoadJson(notesKey, {});
    state.quizAnswers = safeLoadJson(quizKey, {});
    state.quizTopic = 'all';
    state.quizIndex = 0;
    state.dirDiff = 'all';
    state.dirSearch = '';
    state.expandedCats = new Set();
  }

  hydrateTrackState(state.track);

  function t(key, vars = {}) {
    const dict = I18N.strings[state.lang] || I18N.strings.en || {};
    const fallback = I18N.strings.en || {};
    let str = dict[key] ?? fallback[key] ?? key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(`{${k}}`, String(v));
    }
    return str;
  }

  function tCat(catId, fallbackTitle) {
    const dict = I18N.strings[state.lang] || I18N.strings.en || {};
    return (dict.cats && dict.cats[catId]) || fallbackTitle;
  }

  let runnerFrame = null;
  let currentRunId = 0;
  let entrySeq = 0;
  let entries = [];
  let lastRunDuration = null;
  let autoSolvedCurrentRun = false;

  const stats = {
    logs: 0,
    warnings: 0,
    errors: 0,
    testsPassed: 0,
    testsTotal: 0
  };

  function $(id) {
    return document.getElementById(id);
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function showToast(msg) {
    const toast = $('portalToast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    if (!prefersReducedMotion() && typeof window.anime === 'function') {
      window.anime.remove(toast);
      window.anime({
        targets: toast,
        scale: [0.92, 1],
        duration: 240,
        easing: 'easeOutBack'
      });
    }
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  // =========================================================================
  // Anime.js Micro-Animations Helper
  // =========================================================================
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  const fx = {
    pop(el, scaleFrom = 0.92) {
      if (!el || prefersReducedMotion() || typeof window.anime !== 'function') return;
      window.anime.remove(el);
      window.anime({
        targets: el,
        scale: [scaleFrom, 1.05, 1],
        duration: 340,
        easing: 'easeOutElastic(1, .65)'
      });
    },
    shake(el) {
      if (!el || prefersReducedMotion() || typeof window.anime !== 'function') return;
      window.anime.remove(el);
      window.anime({
        targets: el,
        translateX: [-6, 6, -4, 4, 0],
        duration: 320,
        easing: 'easeInOutSine'
      });
    },
    enterUp(targets, staggerMs = 0, distance = 8) {
      if (!targets || prefersReducedMotion() || typeof window.anime !== 'function') return;
      window.anime.remove(targets);
      window.anime({
        targets,
        opacity: [0, 1],
        translateY: [distance, 0],
        duration: 240,
        delay: staggerMs ? window.anime.stagger(staggerMs, { start: 0 }) : 0,
        easing: 'easeOutCubic'
      });
    },
    modalIn(el) {
      if (!el || prefersReducedMotion() || typeof window.anime !== 'function') return;
      window.anime.remove(el);
      window.anime({
        targets: el,
        opacity: [0, 1],
        scale: [0.96, 1],
        translateY: [-6, 0],
        duration: 200,
        easing: 'easeOutCubic'
      });
    }
  };

  // =========================================================================
  // Sandboxed Execution Runner (<iframe sandbox="allow-scripts">)
  // =========================================================================
  function fallbackStripTS(code) {
    // Balanced TypeScript-to-JS stripper for offline use when CDN TypeScript isn't available
    const src = String(code || '');
    const tokens = [];
    let i = 0;
    const len = src.length;

    while (i < len) {
      const ch = src[i];
      if (/\s/.test(ch)) {
        let j = i + 1;
        while (j < len && /\s/.test(src[j])) j++;
        tokens.push({ t: 'ws', v: src.slice(i, j) });
        i = j; continue;
      }
      if (ch === '/' && src[i + 1] === '/') {
        let j = i + 2;
        while (j < len && src[j] !== '\n') j++;
        tokens.push({ t: 'cm', v: src.slice(i, j) });
        i = j; continue;
      }
      if (ch === '/' && src[i + 1] === '*') {
        let j = i + 2;
        while (j < len && !(src[j] === '*' && src[j + 1] === '/')) j++;
        j = Math.min(len, j + 2);
        tokens.push({ t: 'cm', v: src.slice(i, j) });
        i = j; continue;
      }
      if (ch === '"' || ch === "'") {
        const q = ch;
        let j = i + 1;
        while (j < len) {
          if (src[j] === '\\') { j += 2; continue; }
          if (src[j] === q) { j++; break; }
          j++;
        }
        tokens.push({ t: 'str', v: src.slice(i, j) });
        i = j; continue;
      }
      if (ch === '`') {
        let j = i + 1;
        while (j < len) {
          if (src[j] === '\\') { j += 2; continue; }
          if (src[j] === '$' && src[j + 1] === '{') {
            j += 2;
            let d = 1;
            while (j < len && d > 0) {
              if (src[j] === '\\') { j += 2; continue; }
              if (src[j] === '{') d++;
              else if (src[j] === '}') d--;
              j++;
            }
            continue;
          }
          if (src[j] === '`') { j++; break; }
          j++;
        }
        tokens.push({ t: 'str', v: src.slice(i, j) });
        i = j; continue;
      }
      if (/[a-zA-Z_$]/.test(ch)) {
        let j = i + 1;
        while (j < len && /[a-zA-Z0-9_$]/.test(src[j])) j++;
        tokens.push({ t: 'id', v: src.slice(i, j) });
        i = j; continue;
      }
      if (/[0-9]/.test(ch)) {
        let j = i + 1;
        while (j < len && /[0-9._xXbBoOa-fA-Fn]/.test(src[j])) j++;
        tokens.push({ t: 'num', v: src.slice(i, j) });
        i = j; continue;
      }
      if (src.slice(i, i + 3) === '...') {
        tokens.push({ t: 'op', v: '...' });
        i += 3; continue;
      }
      if (src.slice(i, i + 2) === '=>') {
        tokens.push({ t: 'op', v: '=>' });
        i += 2; continue;
      }
      tokens.push({ t: 'p', v: ch });
      i++;
    }

    const sig = tokens.filter(tk => tk.t !== 'ws' && tk.t !== 'cm');
    const keep = new Array(tokens.length).fill(true);
    const sigToRaw = [];
    tokens.forEach((tk, idx) => {
      if (tk.t !== 'ws' && tk.t !== 'cm') sigToRaw.push(idx);
    });

    function dropSigRange(sStart, sEnd) {
      for (let s = sStart; s < sEnd; s++) keep[sigToRaw[s]] = false;
    }

    function skipBalancedAngle(sIdx) {
      if (sIdx >= sig.length || sig[sIdx].v !== '<') return -1;
      let d = 0;
      for (let s = sIdx; s < sig.length; s++) {
        if (sig[s].v === '<') d++;
        else if (sig[s].v === '>') {
          d--;
          if (d === 0) return s + 1;
        } else if (sig[s].v === ';' || sig[s].v === '{') return -1;
      }
      return -1;
    }

    function skipBalancedBraces(sIdx) {
      let d = 0;
      for (let s = sIdx; s < sig.length; s++) {
        if (sig[s].v === '{') d++;
        else if (sig[s].v === '}') {
          d--;
          if (d === 0) return s + 1;
        }
      }
      return sig.length;
    }

    function isArrowLookahead(sIdx) {
      if (sig[sIdx]?.v !== '(') return false;
      let d = 0;
      let s = sIdx;
      while (s < sig.length) {
        if (sig[s].v === '(') d++;
        else if (sig[s].v === ')') {
          d--;
          if (d === 0) { s++; break; }
        }
        s++;
      }
      if (sig[s]?.v === ':') {
        // skip return type until => or {
        let pd = 0, bd = 0, ad = 0;
        s++;
        while (s < sig.length) {
          const v = sig[s].v;
          if (v === '(') pd++;
          else if (v === ')') pd--;
          else if (v === '{') bd++;
          else if (v === '}') bd--;
          else if (v === '<') ad++;
          else if (v === '>') ad = Math.max(0, ad - 1);
          if (pd === 0 && bd === 0 && ad === 0 && v === '=>') return true;
          if (pd === 0 && bd === 0 && v === ';') return false;
          s++;
        }
        return false;
      }
      return sig[s]?.v === '=>';
    }

    const scopeStack = ['block'];
    let ternaryDepth = 0;
    let inVarDecl = false;
    let inClassHeader = false;
    let inFnDeclHeader = false;
    let s = 0;

    while (s < sig.length) {
      const tk = sig[s];
      const topScope = scopeStack[scopeStack.length - 1];

      // Strip top-level `interface ... { ... }`
      if (tk.t === 'id' && tk.v === 'interface' && sig[s + 1]?.t === 'id') {
        let end = s + 2;
        while (end < sig.length && sig[end].v !== '{') end++;
        if (end < sig.length) end = skipBalancedBraces(end);
        dropSigRange(s, end);
        s = end;
        continue;
      }

      // Strip `type Name = ...;`
      if (tk.t === 'id' && tk.v === 'type' && sig[s + 1]?.t === 'id' && (sig[s + 2]?.v === '=' || sig[s + 2]?.v === '<')) {
        let end = s + 2;
        let bd = 0, pd = 0;
        while (end < sig.length) {
          const v = sig[end].v;
          if (v === '{') bd++;
          else if (v === '}') bd--;
          else if (v === '(') pd++;
          else if (v === ')') pd--;
          if (bd <= 0 && pd <= 0 && v === ';') { end++; break; }
          end++;
        }
        dropSigRange(s, end);
        s = end;
        continue;
      }

      // Convert `enum Name { A = "A", B = "B" }` -> `const Name = { A: "A", B: "B" };`
      if (tk.t === 'id' && tk.v === 'enum' && sig[s + 1]?.t === 'id' && sig[s + 2]?.v === '{') {
        const end = skipBalancedBraces(s + 2);
        tokens[sigToRaw[s]].v = 'const';
        const enumNameIdx = sigToRaw[s + 1];
        tokens[enumNameIdx].v = tokens[enumNameIdx].v + ' =';
        let autoVal = 0;
        for (let k = s + 3; k < end - 1; k++) {
          if (sig[k].v === '=') tokens[sigToRaw[k]].v = ':';
          else if (sig[k].t === 'id' && sig[k + 1]?.v !== '=' && (sig[k + 1]?.v === ',' || sig[k + 1]?.v === '}')) {
            tokens[sigToRaw[k]].v = `${sig[k].v}: ${autoVal++}`;
          }
        }
        s = end;
        continue;
      }

      // Remove TS modifiers
      if (tk.t === 'id' && (tk.v === 'readonly' || tk.v === 'private' || tk.v === 'public' || tk.v === 'protected' || tk.v === 'abstract' || tk.v === 'declare')) {
        keep[sigToRaw[s]] = false;
        s++; continue;
      }

      // `implements Foo, Bar` before `{`
      if (tk.t === 'id' && tk.v === 'implements' && inClassHeader) {
        let end = s + 1;
        while (end < sig.length && sig[end].v !== '{') end++;
        dropSigRange(s, end);
        s = end; continue;
      }

      // Overload signatures: `function name(...) : Ret;`
      if (tk.t === 'id' && tk.v === 'function') {
        inFnDeclHeader = true;
        let scan = s + 1;
        if (sig[scan]?.t === 'id') scan++;
        if (sig[scan]?.v === '<') {
          const afterA = skipBalancedAngle(scan);
          if (afterA > 0) scan = afterA;
        }
        if (sig[scan]?.v === '(') {
          let pd = 0;
          while (scan < sig.length) {
            if (sig[scan].v === '(') pd++;
            else if (sig[scan].v === ')') { pd--; if (pd === 0) { scan++; break; } }
            scan++;
          }
          let bd = 0, ad = 0;
          while (scan < sig.length) {
            const v = sig[scan].v;
            if (v === '{' && ad === 0) break;
            if (v === '{') bd++;
            else if (v === '}') bd--;
            else if (v === '<') ad++;
            else if (v === '>') ad = Math.max(0, ad - 1);
            if (v === ';' && bd === 0 && ad === 0) {
              dropSigRange(s, scan + 1);
              s = scan + 1;
              scan = -1;
              break;
            }
            scan++;
          }
          if (scan === -1) continue;
        }
      }

      if (tk.t === 'id' && (tk.v === 'const' || tk.v === 'let' || tk.v === 'var')) {
        inVarDecl = true;
      } else if (tk.t === 'id' && tk.v === 'class') {
        inClassHeader = true;
      }

      // Generic <...> params/args after identifier (fn<T>(...) or class C<T> or fn<T>)
      if (tk.v === '<' && s > 0 && sig[s - 1]?.t === 'id') {
        const afterA = skipBalancedAngle(s);
        if (afterA > 0) {
          const nextV = sig[afterA]?.v;
          if (nextV === '(' || nextV === '{' || nextV === 'extends' || nextV === 'implements') {
            dropSigRange(s, afterA);
            s = afterA;
            continue;
          }
        }
      }

      // `as const` or `as Type`
      if (tk.t === 'id' && tk.v === 'as') {
        const prev = sig[s - 1]?.v;
        if (prev && prev !== '.' && prev !== '{' && prev !== ',') {
          let end = s + 1;
          let pd = 0, bd = 0, brd = 0, ad = 0;
          while (end < sig.length) {
            const v = sig[end].v;
            if (v === '(') pd++;
            else if (v === ')') { if (pd === 0) break; pd--; }
            else if (v === '{') bd++;
            else if (v === '}') { if (bd === 0) break; bd--; }
            else if (v === '[') brd++;
            else if (v === ']') { if (brd === 0) break; brd--; }
            else if (v === '<') ad++;
            else if (v === '>') { if (ad > 0) ad--; else break; }
            else if (pd === 0 && bd === 0 && brd === 0 && ad === 0 && (v === ',' || v === ';' || v === '=' || v === '&&' || v === '||' || v === '.')) break;
            end++;
          }
          if (end > s + 1) {
            dropSigRange(s, end);
            s = end;
            continue;
          }
        }
      }

      // Ternary ? tracking
      if (tk.v === '?') {
        // Optional param `x?:` inside params -> drop `?`, not ternary
        if ((topScope === 'params' || topScope === 'block') && (sig[s + 1]?.v === ':' || sig[s + 1]?.v === ',' || sig[s + 1]?.v === ')')) {
          keep[sigToRaw[s]] = false;
          s++; continue;
        }
        ternaryDepth++;
      }

      // Colon handling: keep in object literals & ternaries; strip TS type annotations
      if (tk.v === ':') {
        if (topScope === 'object') {
          s++; continue;
        }
        if (ternaryDepth > 0) {
          ternaryDepth--;
          s++; continue;
        }
        // Strip type annotation until balanced `,`, `)`, `=`, `{` (for return type), `=>`, `;`
        const isReturnType = s > 0 && sig[s - 1].v === ')';
        let end = s + 1;
        let pd = 0, bd = 0, brd = 0, ad = 0;
        while (end < sig.length) {
          const v = sig[end].v;
          if (v === '(') pd++;
          else if (v === ')') { if (pd === 0 && !isReturnType) break; pd = Math.max(0, pd - 1); }
          else if (v === '[') brd++;
          else if (v === ']') { if (brd === 0) break; brd--; }
          else if (v === '<') ad++;
          else if (v === '>') ad = Math.max(0, ad - 1);
          else if (v === '{') {
            if (isReturnType && pd === 0 && ad === 0 && bd === 0 && sig[end - 1]?.v !== '=>') break;
            bd++;
          } else if (v === '}') {
            if (bd === 0) break;
            bd--;
          } else if (pd === 0 && bd === 0 && brd === 0 && ad === 0) {
            if (v === ';' || v === ',' || v === '=') break;
            if (v === '=>' && isReturnType && !inFnDeclHeader) break;
          }
          end++;
        }
        dropSigRange(s, end);
        s = end;
        continue;
      }

      // Scope tracking for { and (
      if (tk.v === '(') {
        const isFnParams = (sig[s - 2]?.v === 'function') || (sig[s - 1]?.v === 'function') || isArrowLookahead(s);
        scopeStack.push(isFnParams ? 'params' : 'paren');
      } else if (tk.v === ')') {
        if (scopeStack.length > 1) scopeStack.pop();
      } else if (tk.v === '{') {
        const prev = sig[s - 1]?.v;
        const isObj = (prev === '=' || prev === '(' || prev === ',' || prev === '[' || prev === 'return' || prev === ':' || prev === '=>');
        inClassHeader = false;
        inVarDecl = false;
        inFnDeclHeader = false;
        scopeStack.push(isObj ? 'object' : 'block');
      } else if (tk.v === '}') {
        if (scopeStack.length > 1) scopeStack.pop();
      } else if (tk.v === ';') {
        inVarDecl = false;
        inFnDeclHeader = false;
      }

      s++;
    }

    return tokens.filter((_, idx) => keep[idx]).map(tk => tk.v).join('');
  }

  function compileTypeScript(code) {
    if (window.ts && typeof window.ts.transpileModule === 'function') {
      const res = window.ts.transpileModule(code, {
        compilerOptions: {
          target: window.ts.ScriptTarget.ES2022,
          module: window.ts.ModuleKind.None,
          isolatedModules: false
        }
      });
      return res.outputText;
    }
    return fallbackStripTS(code);
  }

  const NODE_RUNTIME_SHIM = `
(function() {
  class NodeBuffer extends Uint8Array {
    static from(val, enc = 'utf8') {
      if (val instanceof Uint8Array) return new NodeBuffer(val);
      if (Array.isArray(val)) return new NodeBuffer(val.map(n => n & 0xff));
      const str = String(val);
      if (enc === 'hex') {
        const clean = str.replace(/\\s+/g, '');
        const bytes = new Uint8Array(Math.floor(clean.length / 2));
        for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(clean.substr(i * 2, 2), 16) || 0;
        return new NodeBuffer(bytes);
      }
      if (enc === 'base64' || enc === 'base64url') {
        let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
        while (b64.length % 4) b64 += '=';
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new NodeBuffer(bytes);
      }
      return new NodeBuffer(new TextEncoder().encode(str));
    }
    static alloc(size, fill = 0) {
      const b = new NodeBuffer(size);
      if (fill !== 0) b.fill(typeof fill === 'number' ? fill & 0xff : String(fill).charCodeAt(0) & 0xff);
      return b;
    }
    static concat(list, totalLen) {
      const bufs = list.map(x => NodeBuffer.isBuffer(x) ? x : NodeBuffer.from(x));
      const len = typeof totalLen === 'number' ? totalLen : bufs.reduce((a, b) => a + b.length, 0);
      const out = new NodeBuffer(len);
      let off = 0;
      for (const b of bufs) {
        if (off >= len) break;
        const slice = b.subarray(0, Math.min(b.length, len - off));
        out.set(slice, off);
        off += slice.length;
      }
      return out;
    }
    static isBuffer(obj) {
      return obj instanceof NodeBuffer || obj instanceof Uint8Array;
    }
    toString(enc = 'utf8') {
      if (enc === 'hex') {
        return Array.from(this, b => b.toString(16).padStart(2, '0')).join('');
      }
      if (enc === 'base64' || enc === 'base64url') {
        let bin = '';
        for (let i = 0; i < this.length; i++) bin += String.fromCharCode(this[i]);
        const b64 = btoa(bin);
        return enc === 'base64url' ? b64.replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '') : b64;
      }
      return new TextDecoder().decode(this);
    }
    subarray(start, end) {
      return new NodeBuffer(super.subarray(start, end));
    }
    slice(start, end) {
      return new NodeBuffer(super.slice(start, end));
    }
  }
  window.Buffer = NodeBuffer;

  window.process = {
    env: { NODE_ENV: 'development', PORT: '3000' },
    argv: ['node', '/app/index.js'],
    platform: 'linux',
    version: 'v20.11.0',
    cwd: () => '/app',
    nextTick: (fn, ...args) => queueMicrotask(() => fn(...args)),
    hrtime: { bigint: () => BigInt(Math.round(performance.now() * 1e6)) }
  };
  window.__dirname = '/app';
  window.__filename = '/app/index.js';

  function normPosix(p) {
    const isAbs = String(p).startsWith('/');
    const parts = String(p).replace(/\\\\/g, '/').split('/');
    const stack = [];
    for (const part of parts) {
      if (!part || part === '.') continue;
      if (part === '..') {
        if (stack.length && stack[stack.length - 1] !== '..') stack.pop();
        else if (!isAbs) stack.push('..');
      } else {
        stack.push(part);
      }
    }
    return (isAbs ? '/' : '') + stack.join('/') || (isAbs ? '/' : '.');
  }

  const posixPath = {
    sep: '/',
    normalize: normPosix,
    join: (...args) => normPosix(args.filter(Boolean).join('/')),
    resolve: (...args) => {
      let cur = '';
      for (let i = args.length - 1; i >= 0; i--) {
        const s = String(args[i] || '');
        if (!s) continue;
        cur = cur ? s + '/' + cur : s;
        if (s.startsWith('/')) break;
      }
      if (!cur.startsWith('/')) cur = '/app/' + cur;
      return normPosix(cur);
    },
    dirname: (p) => {
      const n = normPosix(p);
      if (n === '/') return '/';
      const idx = n.lastIndexOf('/');
      if (idx < 0) return '.';
      return idx === 0 ? '/' : n.slice(0, idx);
    },
    basename: (p, ext = '') => {
      const n = normPosix(p);
      const base = n === '/' ? '' : n.slice(n.lastIndexOf('/') + 1);
      return ext && base.endsWith(ext) ? base.slice(0, base.length - ext.length) : base;
    },
    extname: (p) => {
      const b = posixPath.basename(p);
      const idx = b.lastIndexOf('.');
      return idx > 0 ? b.slice(idx) : '';
    },
    parse: (p) => {
      const n = normPosix(p);
      const root = n.startsWith('/') ? '/' : '';
      const dir = posixPath.dirname(n);
      const base = posixPath.basename(n);
      const ext = posixPath.extname(n);
      const name = ext ? base.slice(0, base.length - ext.length) : base;
      return { root, dir, base, ext, name };
    }
  };
  posixPath.posix = posixPath;

  const vFiles = new Map([
    ['/app/package.json', Buffer.from('{"name":"funda-node","version":"1.0.0"}')],
    ['/app/README.md', Buffer.from('# Virtual Node Workspace')]
  ]);
  const vDirs = new Set(['/', '/app']);

  function ensureParentDirs(filePath) {
    const d = posixPath.dirname(filePath);
    if (!vDirs.has(d)) {
      const err = new Error("ENOENT: no such file or directory, open '" + filePath + "'");
      err.code = 'ENOENT';
      throw err;
    }
  }

  const fsSync = {
    existsSync(p) {
      const rp = posixPath.resolve(p);
      return vFiles.has(rp) || vDirs.has(rp);
    },
    mkdirSync(p, opts = {}) {
      const rp = posixPath.resolve(p);
      if (opts && opts.recursive) {
        const segs = rp.split('/').filter(Boolean);
        let cur = '';
        for (const s of segs) {
          cur += '/' + s;
          vDirs.add(cur);
        }
        return rp;
      }
      const parent = posixPath.dirname(rp);
      if (!vDirs.has(parent)) throw new Error('ENOENT: parent missing');
      vDirs.add(rp);
    },
    readFileSync(p, enc) {
      const rp = posixPath.resolve(p);
      if (!vFiles.has(rp)) {
        const err = new Error("ENOENT: no such file or directory, open '" + rp + "'");
        err.code = 'ENOENT';
        throw err;
      }
      const buf = NodeBuffer.from(vFiles.get(rp));
      const encoding = typeof enc === 'string' ? enc : (enc && enc.encoding);
      return encoding ? buf.toString(encoding) : buf;
    },
    writeFileSync(p, data) {
      const rp = posixPath.resolve(p);
      ensureParentDirs(rp);
      const buf = NodeBuffer.isBuffer(data) ? NodeBuffer.from(data) : NodeBuffer.from(String(data), 'utf8');
      vFiles.set(rp, buf);
    },
    appendFileSync(p, data) {
      const rp = posixPath.resolve(p);
      ensureParentDirs(rp);
      const prev = vFiles.has(rp) ? vFiles.get(rp) : NodeBuffer.alloc(0);
      const add = NodeBuffer.isBuffer(data) ? data : NodeBuffer.from(String(data), 'utf8');
      vFiles.set(rp, NodeBuffer.concat([prev, add]));
    },
    unlinkSync(p) {
      const rp = posixPath.resolve(p);
      if (!vFiles.delete(rp)) throw new Error('ENOENT: ' + rp);
    },
    readdirSync(p) {
      const rp = posixPath.resolve(p);
      if (!vDirs.has(rp)) throw new Error('ENOENT: ' + rp);
      const prefix = rp === '/' ? '/' : rp + '/';
      const names = new Set();
      for (const f of vFiles.keys()) {
        if (f.startsWith(prefix)) {
          const rest = f.slice(prefix.length);
          if (rest && !rest.includes('/')) names.add(rest);
        }
      }
      for (const d of vDirs) {
        if (d !== rp && d.startsWith(prefix)) {
          const rest = d.slice(prefix.length);
          if (rest && !rest.includes('/')) names.add(rest);
        }
      }
      return Array.from(names).sort();
    },
    statSync(p) {
      const rp = posixPath.resolve(p);
      if (vDirs.has(rp)) return { isDirectory: () => true, isFile: () => false, size: 0 };
      if (vFiles.has(rp)) return { isDirectory: () => false, isFile: () => true, size: vFiles.get(rp).length };
      throw new Error('ENOENT: ' + rp);
    }
  };
  fsSync.promises = {
    readFile: async (p, enc) => fsSync.readFileSync(p, enc),
    writeFile: async (p, d) => fsSync.writeFileSync(p, d),
    appendFile: async (p, d) => fsSync.appendFileSync(p, d),
    mkdir: async (p, opts) => fsSync.mkdirSync(p, opts),
    readdir: async (p) => fsSync.readdirSync(p),
    stat: async (p) => fsSync.statSync(p),
    unlink: async (p) => fsSync.unlinkSync(p)
  };

  class EventEmitter {
    constructor() { this._events = new Map(); }
    on(ev, fn) {
      if (!this._events.has(ev)) this._events.set(ev, []);
      this._events.get(ev).push(fn);
      return this;
    }
    addListener(ev, fn) { return this.on(ev, fn); }
    once(ev, fn) {
      const wrap = (...args) => { this.off(ev, wrap); fn.apply(this, args); };
      wrap.listener = fn;
      return this.on(ev, wrap);
    }
    off(ev, fn) {
      const list = this._events.get(ev);
      if (!list) return this;
      this._events.set(ev, list.filter(x => x !== fn && x.listener !== fn));
      return this;
    }
    removeListener(ev, fn) { return this.off(ev, fn); }
    removeAllListeners(ev) {
      if (ev === undefined) this._events.clear();
      else this._events.delete(ev);
      return this;
    }
    emit(ev, ...args) {
      const list = this._events.get(ev);
      if (!list || !list.length) return false;
      for (const fn of [...list]) fn.apply(this, args);
      return true;
    }
    listenerCount(ev) {
      return (this._events.get(ev) || []).length;
    }
    listeners(ev) {
      return [...(this._events.get(ev) || [])];
    }
  }

  // Synchronous pure-JS SHA-256 + HMAC for Node crypto challenges
  function sha256Bytes(msgBytes) {
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const l = msgBytes.length;
    const bitLen = l * 8;
    const padLen = ((l + 9 + 63) & ~63);
    const buf = new Uint8Array(padLen);
    buf.set(msgBytes);
    buf[l] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
    dv.setUint32(padLen - 4, bitLen >>> 0, false);
    const w = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let off = 0; off < padLen; off += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ ((~e) & g);
        const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
      H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
    }
    const out = new NodeBuffer(32);
    const outDv = new DataView(out.buffer);
    for (let i = 0; i < 8; i++) outDv.setUint32(i * 4, H[i], false);
    return out;
  }

  const cryptoMod = {
    createHash(alg) {
      if (String(alg).toLowerCase() !== 'sha256') throw new Error('Only sha256 supported in browser shim');
      const chunks = [];
      return {
        update(data) { chunks.push(NodeBuffer.isBuffer(data) ? data : NodeBuffer.from(String(data))); return this; },
        digest(enc) {
          const d = sha256Bytes(NodeBuffer.concat(chunks));
          return enc ? d.toString(enc) : d;
        }
      };
    },
    createHmac(alg, secret) {
      if (String(alg).toLowerCase() !== 'sha256') throw new Error('Only sha256 HMAC supported in browser shim');
      let key = NodeBuffer.isBuffer(secret) ? secret : NodeBuffer.from(String(secret));
      if (key.length > 64) key = sha256Bytes(key);
      const padded = NodeBuffer.alloc(64);
      padded.set(key);
      const ipad = NodeBuffer.alloc(64);
      const opad = NodeBuffer.alloc(64);
      for (let i = 0; i < 64; i++) { ipad[i] = padded[i] ^ 0x36; opad[i] = padded[i] ^ 0x5c; }
      const chunks = [ipad];
      return {
        update(data) { chunks.push(NodeBuffer.isBuffer(data) ? data : NodeBuffer.from(String(data))); return this; },
        digest(enc) {
          const inner = sha256Bytes(NodeBuffer.concat(chunks));
          const outer = sha256Bytes(NodeBuffer.concat([opad, inner]));
          return enc ? outer.toString(enc) : outer;
        }
      };
    },
    timingSafeEqual(a, b) {
      if (!NodeBuffer.isBuffer(a) || !NodeBuffer.isBuffer(b) || a.length !== b.length) return false;
      let diff = 0;
      for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
      return diff === 0;
    },
    randomUUID: () => (crypto && crypto.randomUUID ? crypto.randomUUID() : '00000000-0000-4000-8000-000000000000')
  };

  const utilMod = {
    promisify(fn) {
      return function(...args) {
        return new Promise((resolve, reject) => {
          fn.call(this, ...args, (err, res) => err ? reject(err) : resolve(res));
        });
      };
    }
  };

  const modules = {
    fs: fsSync,
    'fs/promises': fsSync.promises,
    path: posixPath,
    events: { EventEmitter },
    crypto: cryptoMod,
    util: utilMod,
    url: { URL: window.URL, URLSearchParams: window.URLSearchParams },
    buffer: { Buffer: NodeBuffer }
  };

  window.require = function(id) {
    const clean = String(id).replace(/^node:/, '');
    if (modules[clean]) return modules[clean];
    throw new Error("Module '" + id + "' is not available in browser Node sandbox.");
  };
})();
`;

  function buildRunnerSrcdoc(runId, userCode) {
    const executableCode = state.track === 'typescript' ? compileTypeScript(userCode) : userCode;
    const safeUserCode = String(executableCode).replace(/<\/script/gi, '<\\/script');
    const runnerBridge = `
(function() {
  const RUN_ID = ${JSON.stringify(runId)};
  const startTime = performance.now();
  const timers = new Map();
  const counters = new Map();
  const groupStack = [];

  function post(payload) {
    window.parent.postMessage({ source: 'jsfunda-runner', runId: RUN_ID, ...payload }, '*');
  }

  function deepEqual(a, b, seen = new WeakMap()) {
    if (Object.is(a, b)) return true;
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
    if (a instanceof Date && b instanceof Date) {
      return a.getTime() === b.getTime() || (Number.isNaN(a.getTime()) && Number.isNaN(b.getTime()));
    }
    if (a instanceof RegExp && b instanceof RegExp) {
      return a.source === b.source && a.flags === b.flags;
    }
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (seen.has(a)) return seen.get(a) === b;
    seen.set(a, b);

    if (a instanceof Map && b instanceof Map) {
      if (a.size !== b.size) return false;
      for (const [k, v] of a) {
        if (!b.has(k) || !deepEqual(v, b.get(k), seen)) return false;
      }
      return true;
    }
    if (a instanceof Set && b instanceof Set) {
      if (a.size !== b.size) return false;
      for (const v of a) {
        if (!b.has(v)) return false;
      }
      return true;
    }

    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    for (const k of keysA) {
      if (!Object.prototype.hasOwnProperty.call(b, k)) return false;
      if (!deepEqual(a[k], b[k], seen)) return false;
    }
    return true;
  }

  function serializeValue(val, depth = 0, seen = new WeakSet()) {
    if (val === null) return { __kind: 'null' };
    if (val === undefined) return { __kind: 'undefined' };
    const t = typeof val;
    if (t === 'string') return { __kind: 'string', value: val };
    if (t === 'boolean') return { __kind: 'boolean', value: val };
    if (t === 'bigint') return { __kind: 'bigint', value: val.toString() };
    if (t === 'symbol') return { __kind: 'symbol', value: val.toString() };
    if (t === 'function') return { __kind: 'function', name: val.name || '' };
    if (t === 'number') {
      if (Number.isNaN(val)) return { __kind: 'number', special: 'NaN' };
      if (Object.is(val, -0)) return { __kind: 'number', special: '-0' };
      if (val === Infinity) return { __kind: 'number', special: 'Infinity' };
      if (val === -Infinity) return { __kind: 'number', special: '-Infinity' };
      return { __kind: 'number', value: val };
    }

    if (val instanceof Error) {
      return { __kind: 'error', name: val.name || 'Error', message: val.message || '', stack: val.stack || '' };
    }
    if (val instanceof Date) {
      return { __kind: 'date', value: Number.isNaN(val.getTime()) ? 'Invalid Date' : val.toISOString() };
    }
    if (val instanceof RegExp) {
      return { __kind: 'regexp', value: val.toString() };
    }
    if (val instanceof Promise) {
      return { __kind: 'promise' };
    }

    if (seen.has(val)) return { __kind: 'circular' };
    if (depth > 6) return { __kind: 'string', value: '[Max Depth]' };

    seen.add(val);
    let out;
    if (Array.isArray(val)) {
      out = { __kind: 'array', length: val.length, items: val.slice(0, 100).map(item => serializeValue(item, depth + 1, seen)) };
    } else if (val instanceof Set) {
      out = { __kind: 'set', size: val.size, values: [...val.values()].slice(0, 100).map(v => serializeValue(v, depth + 1, seen)) };
    } else if (val instanceof Map) {
      out = {
        __kind: 'map',
        size: val.size,
        entries: [...val.entries()].slice(0, 100).map(([k, v]) => [
          typeof k === 'string' ? k : String(k),
          serializeValue(v, depth + 1, seen)
        ])
      };
    } else {
      const keys = Object.keys(val);
      const ctor = val.constructor && val.constructor.name && val.constructor.name !== 'Object' ? val.constructor.name : 'Object';
      out = {
        __kind: 'object',
        ctor,
        size: keys.length,
        entries: keys.slice(0, 100).map(k => [k, serializeValue(val[k], depth + 1, seen)])
      };
    }
    seen.delete(val);
    return out;
  }

  function sendEntry(entry) {
    post({
      type: 'entry',
      entry: {
        ...entry,
        depth: groupStack.length,
        timeOffset: (performance.now() - startTime).toFixed(1)
      }
    });
  }

  console.log = (...args) => sendEntry({ category: 'log', tag: 'log', args: args.map(a => serializeValue(a)) });
  console.info = (...args) => sendEntry({ category: 'log', tag: 'info', args: args.map(a => serializeValue(a)) });
  console.warn = (...args) => sendEntry({ category: 'warn', tag: 'warn', args: args.map(a => serializeValue(a)) });
  console.error = (...args) => sendEntry({ category: 'error', tag: 'error', args: args.map(a => serializeValue(a)) });
  console.dir = (obj) => sendEntry({ category: 'log', tag: 'dir', args: [serializeValue(obj)] });
  console.table = (data, columns) => sendEntry({ category: 'table', tag: 'table', data: serializeValue(data), columns: Array.isArray(columns) ? columns : null });

  console.group = (...args) => {
    const title = args.length ? args.map(a => typeof a === 'string' ? a : JSON.stringify(a)).join(' ') : 'Group';
    sendEntry({ category: 'section', tag: 'group', title });
    groupStack.push(title);
  };
  console.groupCollapsed = console.group;
  console.groupEnd = () => { groupStack.pop(); };

  console.assert = (cond, ...args) => {
    if (!cond) {
      const items = args.length ? args.map(a => serializeValue(a)) : [serializeValue('Assertion failed')];
      sendEntry({ category: 'error', tag: 'assert', args: items });
    }
  };

  console.time = (label = 'default') => timers.set(label, performance.now());
  console.timeEnd = (label = 'default') => {
    const t = timers.get(label);
    if (t !== undefined) {
      timers.delete(label);
      sendEntry({ category: 'log', tag: 'time', args: [serializeValue(label + ': ' + (performance.now() - t).toFixed(2) + ' ms')] });
    }
  };

  console.count = (label = 'default') => {
    const next = (counters.get(label) || 0) + 1;
    counters.set(label, next);
    sendEntry({ category: 'log', tag: 'count', args: [serializeValue(label + ': ' + next)] });
  };

  console.clear = () => post({ type: 'clear' });

  window.section = (title) => sendEntry({ category: 'section', tag: 'section', title: String(title) });
  window.show = (label, value) => sendEntry({ category: 'log', tag: 'show', label: String(label), args: [serializeValue(value)] });
  window.test = (name, actual, expected) => {
    const passed = deepEqual(actual, expected);
    sendEntry({
      category: 'test',
      tag: passed ? 'pass' : 'fail',
      name: String(name),
      actual: serializeValue(actual),
      expected: serializeValue(expected),
      passed
    });
    return passed;
  };
  window.assertEqual = (actual, expected, name = 'Assertion') => window.test(name, actual, expected);

  window.onerror = function(message, source, lineno, colno, error) {
    const errObj = error || new Error(String(message));
    const loc = lineno ? ('line ' + lineno + (colno ? ':' + colno : '')) : 'runtime';
    sendEntry({
      category: 'error',
      tag: 'error',
      args: [serializeValue(errObj)],
      source: loc
    });
    return true;
  };

  window.addEventListener('unhandledrejection', function(event) {
    const reason = event.reason instanceof Error ? event.reason : new Error(String(event.reason));
    sendEntry({
      category: 'error',
      tag: 'async error',
      args: [serializeValue(reason)],
      source: 'promise'
    });
  });

  window.__jsFundaDone = () => {
    post({ type: 'done', duration: (performance.now() - startTime).toFixed(1) });
  };
})();
`;

    const nodeHead = state.track === 'nodejs' ? `<script>${NODE_RUNTIME_SHIM}<\/script>` : '';
    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><script>${runnerBridge}<\/script>${nodeHead}</head><body><script>${safeUserCode}
<\/script><script>window.__jsFundaDone && window.__jsFundaDone();<\/script></body></html>`;
  }

  let pyodideReadyPromise = null;
  let sqlReadyPromise = null;
  let lastSqlRun = null;

  function loadExternalScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        if (existing.dataset.loaded === '1') return resolve();
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.addEventListener('load', () => {
        s.dataset.loaded = '1';
        resolve();
      }, { once: true });
      s.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
      document.head.appendChild(s);
    });
  }

  function hostDeepEqual(a, b, seen = new WeakMap()) {
    if (Object.is(a, b)) return true;
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (seen.has(a)) return seen.get(a) === b;
    seen.set(a, b);
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        if (!hostDeepEqual(a[i], b[i], seen)) return false;
      }
      return true;
    }
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    for (const k of keysA) {
      if (!Object.prototype.hasOwnProperty.call(b, k) || !hostDeepEqual(a[k], b[k], seen)) return false;
    }
    return true;
  }

  function hostSerializeValue(val, depth = 0, seen = new WeakSet()) {
    if (val === null) return { __kind: 'null' };
    if (val === undefined) return { __kind: 'undefined' };
    const tp = typeof val;
    if (tp === 'string') return { __kind: 'string', value: val };
    if (tp === 'boolean') return { __kind: 'boolean', value: val };
    if (tp === 'bigint') return { __kind: 'bigint', value: val.toString() };
    if (tp === 'number') {
      if (Number.isNaN(val)) return { __kind: 'number', special: 'NaN' };
      if (Object.is(val, -0)) return { __kind: 'number', special: '-0' };
      if (!Number.isFinite(val)) return { __kind: 'number', special: val > 0 ? 'Infinity' : '-Infinity' };
      return { __kind: 'number', value: val };
    }
    if (val instanceof Error) {
      return { __kind: 'error', name: val.name || 'Error', message: val.message || '', stack: val.stack || '' };
    }
    if (seen.has(val)) return { __kind: 'circular' };
    if (depth > 6) return { __kind: 'string', value: '[Max Depth]' };
    seen.add(val);
    let out;
    if (Array.isArray(val)) {
      out = { __kind: 'array', length: val.length, items: val.slice(0, 100).map(v => hostSerializeValue(v, depth + 1, seen)) };
    } else if (val && typeof val === 'object' && Array.isArray(val.__funda_set__)) {
      out = { __kind: 'set', size: val.__funda_set__.length, values: val.__funda_set__.slice(0, 100).map(v => hostSerializeValue(v, depth + 1, seen)) };
    } else {
      const keys = Object.keys(val);
      out = {
        __kind: 'object',
        ctor: 'Object',
        size: keys.length,
        entries: keys.slice(0, 100).map(k => [k, hostSerializeValue(val[k], depth + 1, seen)])
      };
    }
    seen.delete(val);
    return out;
  }

  function pushHostEntry(runId, entry, startMs) {
    if (runId !== currentRunId) return;
    entry.id = ++entrySeq;
    entry.depth = 0;
    entry.timeOffset = (performance.now() - startMs).toFixed(1);
    entries.push(entry);

    if (entry.category === 'log') stats.logs++;
    if (entry.category === 'warn') stats.warnings++;
    if (entry.category === 'error') stats.errors++;
    if (entry.category === 'test') {
      stats.testsTotal++;
      if (entry.passed) stats.testsPassed++;
    }
    renderStream();
    updateMetrics();
    maybeAutoMarkSolved();
  }

  function unwrapPyProxy(val) {
    if (val && typeof val.toJs === 'function') {
      const jsVal = val.toJs({ dict_converter: Object.fromEntries });
      try { val.destroy(); } catch (_) {}
      return jsVal;
    }
    return val;
  }

  async function ensurePyodide() {
    if (pyodideReadyPromise) return pyodideReadyPromise;
    pyodideReadyPromise = (async () => {
      await loadExternalScript('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
      const py = await window.loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/' });
      return py;
    })().catch((err) => {
      pyodideReadyPromise = null;
      throw err;
    });
    return pyodideReadyPromise;
  }

  async function ensureSqlJs() {
    if (sqlReadyPromise) return sqlReadyPromise;
    sqlReadyPromise = (async () => {
      await loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-wasm.js');
      return window.initSqlJs({
        locateFile: (file) => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
      });
    })().catch((err) => {
      sqlReadyPromise = null;
      throw err;
    });
    return sqlReadyPromise;
  }

  async function runPythonCode(runId, code) {
    const startMs = performance.now();
    $('metricDuration').textContent = pyodideReadyPromise ? t('running') : 'Loading Python...';
    try {
      const py = await ensurePyodide();
      if (runId !== currentRunId) return;
      const runStart = performance.now();

      py.globals.set('__funda_py_log', (rawArgs) => {
        const list = unwrapPyProxy(rawArgs);
        const args = Array.isArray(list) ? list : [list];
        pushHostEntry(runId, { category: 'log', tag: 'log', args: args.map(a => hostSerializeValue(a)) }, runStart);
      });
      py.globals.set('__funda_py_show', (label, rawVal) => {
        const val = unwrapPyProxy(rawVal);
        pushHostEntry(runId, { category: 'log', tag: 'show', label: String(label), args: [hostSerializeValue(val)] }, runStart);
      });
      py.globals.set('__funda_py_section', (title) => {
        pushHostEntry(runId, { category: 'section', tag: 'section', title: String(title) }, runStart);
      });
      py.globals.set('__funda_py_test', (name, rawAct, rawExp) => {
        const actual = unwrapPyProxy(rawAct);
        const expected = unwrapPyProxy(rawExp);
        const passed = hostDeepEqual(actual, expected);
        pushHostEntry(runId, {
          category: 'test',
          tag: passed ? 'pass' : 'fail',
          name: String(name),
          passed,
          actual: hostSerializeValue(actual),
          expected: hostSerializeValue(expected)
        }, runStart);
      });

      const pyPrelude = `
def _funda_to_js(x):
    if isinstance(x, dict):
        return {str(k): _funda_to_js(v) for k, v in x.items()}
    if isinstance(x, (list, tuple)):
        return [_funda_to_js(i) for i in x]
    if isinstance(x, set):
        return {"__funda_set__": [_funda_to_js(i) for i in x]}
    return x

def print(*args, sep=' ', end='\\n', **kwargs):
    __funda_py_log([_funda_to_js(a) for a in args])

def show(label, val):
    __funda_py_show(str(label), _funda_to_js(val))

def section(title):
    __funda_py_section(str(title))

def test(name, actual, expected):
    __funda_py_test(str(name), _funda_to_js(actual), _funda_to_js(expected))
`;
      await py.runPythonAsync(pyPrelude + '\n' + code);
      if (runId !== currentRunId) return;
      lastRunDuration = (performance.now() - runStart).toFixed(1);
      updateMetrics();
      maybeAutoMarkSolved();
    } catch (err) {
      if (runId !== currentRunId) return;
      pushHostEntry(runId, {
        category: 'error',
        tag: 'error',
        args: [{ __kind: 'error', name: err.name || 'PythonError', message: err.message || String(err), stack: '' }]
      }, startMs);
      lastRunDuration = (performance.now() - startMs).toFixed(1);
      updateMetrics();
    }
  }

  async function runSQLCode(runId, code) {
    const startMs = performance.now();
    $('metricDuration').textContent = sqlReadyPromise ? t('running') : 'Loading SQLite...';
    let db = null;
    try {
      const SQL = await ensureSqlJs();
      if (runId !== currentRunId) return;
      const runStart = performance.now();
      db = new SQL.Database();
      if (DATA.seedSql) db.run(DATA.seedSql);

      const results = db.exec(code);
      if (!results.length) {
        lastSqlRun = { columns: [], rows: [], error: null, passed: null };
        pushHostEntry(runId, {
          category: 'log',
          tag: 'sql',
          args: [hostSerializeValue('Query executed (0 rows returned).')]
        }, runStart);
      } else {
        for (const res of results) {
          const rowObjects = res.values.map(vals => {
            const obj = {};
            res.columns.forEach((col, i) => { obj[col] = vals[i]; });
            return obj;
          });
          pushHostEntry(runId, {
            category: 'table',
            tag: 'sql',
            data: hostSerializeValue(rowObjects),
            columns: res.columns
          }, runStart);
        }

        const lastRes = results[results.length - 1];
        let passed = null;
        if (state.mode === 'question') {
          const q = getActiveQuestion();
          if (q && q.expected) {
            const gotCols = lastRes.columns.map(c => c.toLowerCase());
            const expCols = q.expected.columns.map(c => c.toLowerCase());
            const colsMatch = gotCols.length === expCols.length && gotCols.every((c, i) => c === expCols[i]);
            let rowsMatch = false;
            if (colsMatch && lastRes.values.length === q.expected.rows.length) {
              if (q.expected.ordered) {
                rowsMatch = hostDeepEqual(lastRes.values, q.expected.rows);
              } else {
                const sortKey = (r) => JSON.stringify(r);
                const gSorted = [...lastRes.values].sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
                const eSorted = [...q.expected.rows].sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
                rowsMatch = hostDeepEqual(gSorted, eSorted);
              }
            }
            passed = colsMatch && rowsMatch;
            pushHostEntry(runId, {
              category: 'test',
              tag: passed ? 'pass' : 'fail',
              name: 'Query matches expected columns & rows',
              passed,
              actual: hostSerializeValue({ columns: lastRes.columns, rows: lastRes.values }),
              expected: hostSerializeValue({ columns: q.expected.columns, rows: q.expected.rows })
            }, runStart);
          }
        }
        lastSqlRun = { columns: lastRes.columns, rows: lastRes.values, error: null, passed };
      }

      lastRunDuration = (performance.now() - runStart).toFixed(1);
      updateMetrics();
      maybeAutoMarkSolved();
      if (typeof renderWorkbenchVisualizer === 'function') renderWorkbenchVisualizer();
    } catch (err) {
      if (runId !== currentRunId) return;
      lastSqlRun = { columns: [], rows: [], error: err.message || String(err), passed: false };
      pushHostEntry(runId, {
        category: 'error',
        tag: 'sql error',
        args: [{ __kind: 'error', name: 'SQLiteError', message: err.message || String(err), stack: '' }]
      }, startMs);
      lastRunDuration = (performance.now() - startMs).toFixed(1);
      updateMetrics();
      if (typeof renderWorkbenchVisualizer === 'function') renderWorkbenchVisualizer();
    } finally {
      if (db) {
        try { db.close(); } catch (_) {}
      }
    }
  }

  let wandboxCompilersPromise = null;
  async function resolveWandboxCompiler(langKey) {
    const cfg = DSA_LANGS[langKey];
    if (!cfg) return null;
    if (!wandboxCompilersPromise) {
      wandboxCompilersPromise = fetch('https://wandbox.org/api/list.json')
        .then(r => (r.ok ? r.json() : []))
        .catch(() => []);
    }
    const list = await wandboxCompilersPromise;
    const match = Array.isArray(list) ? list.find(item => item && item.language === cfg.langName) : null;
    return (match && match.name) || cfg.compiler;
  }

  async function runWandboxCode(runId, langKey, code) {
    const cfg = DSA_LANGS[langKey] || DSA_LANGS.cpp;
    const startMs = performance.now();
    $('metricDuration').textContent = `Compiling ${cfg.label}...`;
    try {
      const compiler = await resolveWandboxCompiler(langKey);
      if (runId !== currentRunId) return;

      let sourceToCompile = code;
      if (langKey === 'java') {
        // Wandbox saves Java code as prog.java, so top-level class cannot be public
        sourceToCompile = code.replace(/^(\s*)public\s+(class\s+)/m, '$1$2');
      }

      const res = await fetch('https://wandbox.org/api/compile.json', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ compiler, code: sourceToCompile })
      });
      if (runId !== currentRunId) return;
      const rawText = await res.text();
      if (res.status === 429 || /too many requests/i.test(rawText)) {
        throw new Error('Compiler rate limit reached. Wait a few seconds and click Run again.');
      }
      if (!res.ok) {
        throw new Error(`Compiler service returned HTTP ${res.status}`);
      }
      let data;
      try {
        data = JSON.parse(rawText);
      } catch (_) {
        throw new Error(rawText.slice(0, 160) || 'Invalid response from compiler service');
      }
      if (runId !== currentRunId) return;

      const compErr = (data.compiler_error || '').trim();
      const progErr = (data.program_error || '').trim();
      const progOut = (data.program_output || '');
      const exitStatus = String(data.status ?? '0');

      if (compErr && exitStatus !== '0') {
        pushHostEntry(runId, {
          category: 'error',
          tag: `${cfg.label} compile`,
          args: [{ __kind: 'error', name: `${cfg.label} Compilation Error`, message: compErr, stack: '' }]
        }, startMs);
      } else {
        if (compErr) {
          pushHostEntry(runId, {
            category: 'warn',
            tag: 'warning',
            args: [hostSerializeValue(compErr)]
          }, startMs);
        }

        const lines = progOut ? progOut.replace(/\r\n/g, '\n').split('\n') : [];
        if (lines.length && lines[lines.length - 1] === '') lines.pop();

        for (const line of lines) {
          if (line.startsWith('[PASS] ')) {
            pushHostEntry(runId, {
              category: 'test',
              tag: 'pass',
              name: line.slice(7),
              passed: true,
              actual: hostSerializeValue('PASS'),
              expected: hostSerializeValue('PASS')
            }, startMs);
          } else if (line.startsWith('[FAIL] ')) {
            pushHostEntry(runId, {
              category: 'test',
              tag: 'fail',
              name: line.slice(7),
              passed: false,
              actual: hostSerializeValue('FAIL'),
              expected: hostSerializeValue('PASS')
            }, startMs);
          } else {
            pushHostEntry(runId, {
              category: 'log',
              tag: langKey,
              args: [hostSerializeValue(line)]
            }, startMs);
          }
        }

        if (progErr) {
          pushHostEntry(runId, {
            category: 'error',
            tag: 'stderr',
            args: [{ __kind: 'error', name: `${cfg.label} Runtime Error`, message: progErr, stack: '' }]
          }, startMs);
        } else if (!lines.length && exitStatus === '0') {
          pushHostEntry(runId, {
            category: 'log',
            tag: langKey,
            args: [hostSerializeValue(`Program exited with code 0 (no stdout).`)]
          }, startMs);
        }
      }

      lastRunDuration = (performance.now() - startMs).toFixed(1);
      updateMetrics();
      maybeAutoMarkSolved();
    } catch (err) {
      if (runId !== currentRunId) return;
      pushHostEntry(runId, {
        category: 'error',
        tag: 'error',
        args: [{ __kind: 'error', name: `${cfg.label} Runner Error`, message: err.message || String(err), stack: '' }]
      }, startMs);
      lastRunDuration = (performance.now() - startMs).toFixed(1);
      updateMetrics();
    }
  }

  function runCurrentCode() {
    clearOutput(false);
    currentRunId++;
    autoSolvedCurrentRun = false;
    lastRunDuration = null;
    $('metricDuration').textContent = t('running');

    if (runnerFrame && runnerFrame.parentNode) {
      runnerFrame.parentNode.removeChild(runnerFrame);
    }

    const code = $('codeEditor').value;
    if (isInitialized) {
      trackEvent('run_code', {
        track: state.track,
        mode: state.mode,
        lang: state.track === 'dsa' ? state.dsaLang : state.track,
        question_id: state.mode === 'question' ? state.activeQuestionId : 'scratchpad'
      });
    }

    fx.pop($('runCodeBtn'), 0.94);

    if (state.track === 'python' || (state.track === 'dsa' && state.dsaLang === 'py')) {
      runPythonCode(currentRunId, code);
      return;
    }
    if (state.track === 'dsa' && ['java', 'cpp', 'c', 'rs'].includes(state.dsaLang)) {
      runWandboxCode(currentRunId, state.dsaLang, code);
      return;
    }
    if (state.track === 'sql') {
      runSQLCode(currentRunId, code);
      return;
    }

    runnerFrame = document.createElement('iframe');
    runnerFrame.setAttribute('sandbox', 'allow-scripts');
    runnerFrame.style.display = 'none';
    runnerFrame.srcdoc = buildRunnerSrcdoc(currentRunId, code);
    document.body.appendChild(runnerFrame);
  }

  window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || data.source !== 'jsfunda-runner' || data.runId !== currentRunId) return;
    if (runnerFrame && event.source !== runnerFrame.contentWindow) return;

    if (data.type === 'clear') {
      clearOutput(false);
      return;
    }

    if (data.type === 'done') {
      lastRunDuration = data.duration;
      updateMetrics();
      maybeAutoMarkSolved();
      if (state.track === 'systemdesign') renderWorkbenchVisualizer();
      return;
    }

    if (data.type === 'entry') {
      const entry = data.entry;
      entry.id = ++entrySeq;
      entries.push(entry);

      if (entry.category === 'log') stats.logs++;
      if (entry.category === 'warn') stats.warnings++;
      if (entry.category === 'error') stats.errors++;
      if (entry.category === 'test') {
        stats.testsTotal++;
        if (entry.passed) stats.testsPassed++;
      }

      renderStream();
      updateMetrics();
      maybeAutoMarkSolved();
    }
  });

  function maybeAutoMarkSolved() {
    if (state.mode !== 'question' || autoSolvedCurrentRun) return;
    if (stats.testsTotal > 0 && stats.testsPassed === stats.testsTotal && stats.errors === 0) {
      autoSolvedCurrentRun = true;
      const q = getActiveQuestion();
      if (q && !state.solvedSet.has(q.id)) {
        state.solvedSet.add(q.id);
        localStorage.setItem(getTrackStorageKey(STORAGE.solved, state.track), JSON.stringify([...state.solvedSet]));
        renderCurriculumTree();
        renderRightQuestionPanel();
        renderModuleStepper();
        renderQuestionsDirectory();
        fx.pop($('markSolvedBtn'), 0.94);
        fx.pop($('topSolvedBadge'), 0.85);
        showToast(`Q${String(q.num).padStart(2, '0')} passed! Marked as solved ✓`);
        trackEvent('solve_question', {
          track: state.track,
          question_id: q.id,
          difficulty: q.difficulty,
          method: 'auto_tests'
        });
      }
    }
  }

  // =========================================================================
  // Serialized Value Rendering
  // =========================================================================
  function serializedToCopyText(node) {
    if (!node || typeof node !== 'object') return String(node);
    switch (node.__kind) {
      case 'null': return 'null';
      case 'undefined': return 'undefined';
      case 'string': return node.value;
      case 'boolean': return String(node.value);
      case 'number': return node.special || String(node.value);
      case 'bigint': return `${node.value}n`;
      case 'symbol': return node.value;
      case 'function': return `ƒ ${node.name || 'anonymous'}()`;
      case 'date': return node.value;
      case 'regexp': return node.value;
      case 'promise': return 'Promise { <pending> }';
      case 'circular': return '[Circular]';
      case 'error': return `${node.name}: ${node.message}`;
      case 'array': return `[${node.items.map(serializedToCopyText).join(', ')}]`;
      case 'set': return `Set(${node.size}) {${node.values.map(serializedToCopyText).join(', ')}}`;
      case 'map': return `Map(${node.size}) {${node.entries.map(([k, v]) => `${k} => ${serializedToCopyText(v)}`).join(', ')}}`;
      case 'object': return `{ ${node.entries.map(([k, v]) => `${k}: ${serializedToCopyText(v)}`).join(', ')} }`;
      default: return '';
    }
  }

  function shortPreviewText(node) {
    if (!node) return '';
    if (node.__kind === 'string') return node.value.length > 16 ? `"${node.value.slice(0, 16)}…"` : JSON.stringify(node.value);
    if (node.__kind === 'array') return `[…(${node.length})]`;
    if (node.__kind === 'object') return '{…}';
    return serializedToCopyText(node);
  }

  function renderSerializedNode(node, depth = 0) {
    if (!node || typeof node !== 'object') return createEl('span', 'val-nullish', String(node));

    switch (node.__kind) {
      case 'null': return createEl('span', 'val-nullish', 'null');
      case 'undefined': return createEl('span', 'val-nullish', 'undefined');
      case 'string': return createEl('span', 'val-string', JSON.stringify(node.value));
      case 'number': return createEl('span', 'val-number', node.special || String(node.value));
      case 'bigint': return createEl('span', 'val-number', `${node.value}n`);
      case 'boolean': return createEl('span', 'val-boolean', String(node.value));
      case 'symbol': return createEl('span', 'val-symbol', node.value);
      case 'date': return createEl('span', 'val-symbol', `Date(${node.value})`);
      case 'regexp': return createEl('span', 'val-string', node.value);
      case 'function': return createEl('span', 'val-fn', `ƒ ${node.name || ''}()`);
      case 'promise': return createEl('span', 'val-boolean', 'Promise { <pending / async> }');
      case 'circular': return createEl('span', 'val-nullish', '[Circular]');
      case 'error': {
        const wrap = document.createElement('div');
        wrap.style.width = '100%';
        wrap.appendChild(createEl('div', 'val-error-msg', `${node.name}: ${node.message}`));
        if (node.stack) {
          wrap.appendChild(createEl('pre', 'val-stack', node.stack));
        }
        return wrap;
      }
      case 'array':
      case 'set':
      case 'map':
      case 'object': {
        const isArr = node.__kind === 'array';
        const isSet = node.__kind === 'set';
        const isMap = node.__kind === 'map';

        const pairs = isArr
          ? node.items.map((item, idx) => [String(idx), item])
          : isSet
            ? node.values.map((item, idx) => [String(idx), item])
            : node.entries;

        const badgeLabel = isArr
          ? `Array(${node.length})`
          : isSet
            ? `Set(${node.size})`
            : isMap
              ? `Map(${node.size})`
              : `${node.ctor}(${node.size})`;

        const preview = isArr
          ? `[ ${pairs.slice(0, 4).map(([, v]) => shortPreviewText(v)).join(', ')}${pairs.length > 4 ? ', …' : ''} ]`
          : `{ ${pairs.slice(0, 3).map(([k, v]) => `${k}: ${shortPreviewText(v)}`).join(', ')}${pairs.length > 3 ? ', …' : ''} }`;

        const details = document.createElement('details');
        details.className = 'tree-val';
        if (depth === 0 && pairs.length > 0 && pairs.length <= 8) {
          details.open = true;
        }

        const summary = document.createElement('summary');
        summary.append(
          createEl('span', 'tree-caret', '▶'),
          createEl('span', 'tree-type-badge', badgeLabel),
          createEl('span', '', preview)
        );
        details.appendChild(summary);

        const children = createEl('div', 'tree-children');
        if (pairs.length === 0) {
          children.appendChild(createEl('span', 'val-nullish', '(empty)'));
        } else {
          for (const [k, v] of pairs) {
            const row = createEl('div', 'tree-row');
            row.append(createEl('span', 'tree-key', `${k}:`), renderSerializedNode(v, depth + 1));
            children.appendChild(row);
          }
        }
        details.appendChild(children);
        return details;
      }
      default:
        return createEl('span', '', String(node.value || ''));
    }
  }

  function renderTableNode(dataNode, columns) {
    const wrap = createEl('div', 'table-wrap');
    if (!dataNode || (dataNode.__kind !== 'array' && dataNode.__kind !== 'object')) {
      wrap.appendChild(renderSerializedNode(dataNode));
      return wrap;
    }

    const rows = dataNode.__kind === 'array'
      ? dataNode.items.map((item, idx) => [String(idx), item])
      : dataNode.entries;

    const colSet = new Set();
    if (Array.isArray(columns)) {
      columns.forEach(c => colSet.add(c));
    } else {
      rows.forEach(([, row]) => {
        if (row && (row.__kind === 'object' || row.__kind === 'array')) {
          const list = row.__kind === 'array' ? row.items.map((_, i) => [String(i)]) : row.entries;
          list.forEach(([k]) => colSet.add(k));
        }
      });
    }

    const cols = [...colSet];
    const hasPrimitiveRows = cols.length === 0;

    const table = createEl('table', 'data-table');
    const thead = document.createElement('thead');
    const trHead = document.createElement('tr');
    trHead.appendChild(createEl('th', '', '(index)'));
    if (hasPrimitiveRows) {
      trHead.appendChild(createEl('th', '', 'Value'));
    } else {
      cols.forEach(c => trHead.appendChild(createEl('th', '', c)));
    }
    thead.appendChild(trHead);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    for (const [idx, row] of rows) {
      const tr = document.createElement('tr');
      tr.appendChild(createEl('td', 'val-number', idx));
      if (hasPrimitiveRows) {
        const td = document.createElement('td');
        td.appendChild(renderSerializedNode(row));
        tr.appendChild(td);
      } else {
        for (const col of cols) {
          const td = document.createElement('td');
          let cell = { __kind: 'undefined' };
          if (row && row.__kind === 'object') {
            const found = row.entries.find(([k]) => k === col);
            if (found) cell = found[1];
          } else if (row && row.__kind === 'array') {
            const numIdx = Number(col);
            if (Number.isInteger(numIdx) && row.items[numIdx]) cell = row.items[numIdx];
          }
          td.appendChild(renderSerializedNode(cell));
          tr.appendChild(td);
        }
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    wrap.appendChild(table);
    return wrap;
  }

  // =========================================================================
  // Output Panel & Telemetry
  // =========================================================================
  function clearOutput(showNotice = true) {
    entries = [];
    entrySeq = 0;
    stats.logs = 0;
    stats.warnings = 0;
    stats.errors = 0;
    stats.testsPassed = 0;
    stats.testsTotal = 0;
    lastRunDuration = null;
    state.treesExpanded = false;
    const treeBtn = $('toggleTreeExpandBtn');
    if (treeBtn) {
      treeBtn.classList.remove('is-expanded');
      treeBtn.setAttribute('aria-expanded', 'false');
      treeBtn.title = t('btn_expand');
      treeBtn.setAttribute('aria-label', t('btn_expand'));
    }
    renderStream();
    updateMetrics();
    if (showNotice) showToast('Output cleared');
  }

  function updateMetrics() {
    $('metricLogs').textContent = String(stats.logs);
    $('metricErrors').textContent = String(stats.errors);
    $('metricErrorsWrap').className = 'inline-stat' + (stats.errors > 0 ? ' has-error' : '');

    const testEl = $('metricTests');
    const testWrap = $('metricTestsWrap');
    if (stats.testsTotal === 0) {
      testEl.textContent = '—';
      testWrap.className = 'inline-stat';
    } else {
      testEl.textContent = `${stats.testsPassed}/${stats.testsTotal}`;
      testWrap.className = 'inline-stat ' + (stats.testsPassed === stats.testsTotal ? 'has-pass' : 'has-error');
    }

    $('metricDuration').textContent = lastRunDuration !== null ? `${lastRunDuration}ms` : t('ready');

    $('countAll').textContent = String(entries.length);
    $('countTest').textContent = String(entries.filter(e => e.category === 'test').length);
    $('countLog').textContent = String(entries.filter(e => e.category === 'log' || e.category === 'table' || e.category === 'section').length);
    $('countError').textContent = String(entries.filter(e => e.category === 'error' || e.category === 'warn').length);
  }

  function matchesFilter(entry) {
    if (state.filter === 'all') return true;
    if (state.filter === 'test') return entry.category === 'test';
    if (state.filter === 'log') return entry.category === 'log' || entry.category === 'table' || entry.category === 'section';
    if (state.filter === 'error') return entry.category === 'error' || entry.category === 'warn';
    return true;
  }

  function renderStream() {
    const stream = $('outputStream');
    if (!stream) return;
    stream.innerHTML = '';

    const visible = entries.filter(matchesFilter);
    if (visible.length === 0) {
      const empty = createEl('div', 'empty-state');
      const badgeTxt = entries.length === 0 ? t('empty_ready_badge') : t('empty_filtered_badge');
      const titleTxt = entries.length === 0 ? t('empty_ready_title') : t('empty_filtered_title');
      const descTxt = entries.length === 0 ? t('empty_ready_desc') : t('empty_filtered_desc');
      empty.append(
        createEl('div', 'empty-state-badge', badgeTxt),
        createEl('h3', '', titleTxt),
        createEl('p', '', descTxt)
      );
      stream.appendChild(empty);
      return;
    }

    for (const entry of visible) {
      let kindClass = '';
      if (entry.category === 'warn') kindClass = 'kind-warn';
      else if (entry.category === 'error') kindClass = 'kind-error';
      else if (entry.category === 'section') kindClass = 'kind-section';
      else if (entry.category === 'test') kindClass = entry.passed ? 'kind-test-pass' : 'kind-test-fail';

      const card = createEl('div', `log-entry ${kindClass}`.trim());
      if (entry.depth > 0) {
        card.style.marginLeft = `${Math.min(entry.depth, 4) * 14}px`;
      }

      if (entry.category === 'section') {
        const head = createEl('div', 'log-entry-head');
        head.append(
          createEl('h4', 'section-title-text', entry.title),
          createEl('span', 'log-source', `+${entry.timeOffset}ms`)
        );
        card.appendChild(head);
        stream.appendChild(card);
        continue;
      }

      const head = createEl('div', 'log-entry-head');
      const headLeft = createEl('div', 'log-head-left');
      headLeft.appendChild(createEl('span', 'log-index', `#${String(entry.id).padStart(2, '0')}`));

      const tagClass = entry.tag === 'pass'
        ? 'tag-pass'
        : entry.tag === 'fail'
          ? 'tag-fail'
          : (entry.category === 'error' ? 'tag-error' : `tag-${entry.tag}`);
      headLeft.appendChild(createEl('span', `log-tag ${tagClass}`, entry.tag));

      if (entry.label) headLeft.appendChild(createEl('span', 'show-label', entry.label));
      if (entry.category === 'test') headLeft.appendChild(createEl('span', '', entry.name));

      const headRight = createEl('div', 'log-head-right');
      if (entry.source) headRight.appendChild(createEl('span', 'log-source', entry.source));

      const copyBtn = createEl('button', 'copy-mini-btn', 'Copy');
      copyBtn.type = 'button';
      copyBtn.addEventListener('click', () => {
        const txt = entry.category === 'table'
          ? serializedToCopyText(entry.data)
          : entry.category === 'test'
            ? `${entry.name}\nActual: ${serializedToCopyText(entry.actual)}\nExpected: ${serializedToCopyText(entry.expected)}`
            : (entry.args || []).map(serializedToCopyText).join(' ');
        navigator.clipboard?.writeText(txt).then(() => showToast('Copied output'));
      });
      headRight.appendChild(copyBtn);

      head.append(headLeft, headRight);
      card.appendChild(head);

      const body = createEl('div', 'log-values');
      if (entry.category === 'table') {
        body.appendChild(renderTableNode(entry.data, entry.columns));
      } else if (entry.category === 'test') {
        if (entry.passed) {
          body.append(
            createEl('span', 'val-string', '✓ Expected:'),
            renderSerializedNode(entry.actual)
          );
        } else {
          const grid = createEl('div', 'test-grid');
          const actualBox = createEl('div', 'test-box');
          actualBox.append(createEl('div', 'test-box-label', 'YOUR RESULT'), renderSerializedNode(entry.actual));

          const expBox = createEl('div', 'test-box');
          expBox.append(createEl('div', 'test-box-label', 'EXPECTED'), renderSerializedNode(entry.expected));

          grid.append(actualBox, expBox);
          body.appendChild(grid);
        }
      } else {
        for (const arg of entry.args || []) {
          if (arg.__kind === 'string' && entry.args.length > 1) {
            body.appendChild(createEl('span', '', arg.value));
          } else {
            body.appendChild(renderSerializedNode(arg));
          }
        }
      }

      card.appendChild(body);
      stream.appendChild(card);
    }

    const cards = stream.querySelectorAll('.log-entry');
    if (cards.length > 0 && cards.length <= 24) {
      fx.enterUp(cards, 24, 6);
    }
  }

  // =========================================================================
  // VS Code-Style JavaScript Syntax Highlighter (100% character-preserving)
  // =========================================================================
  const KEYWORDS_DECL = new Set([
    'function', 'const', 'let', 'var', 'class', 'extends', 'implements', 'interface', 'type', 'enum',
    'new', 'this', 'super', 'true', 'false', 'null', 'undefined', 'NaN', 'Infinity', 'async',
    'typeof', 'instanceof', 'in', 'of', 'void', 'delete', 'static', 'get', 'set', 'debugger',
    'readonly', 'keyof', 'infer', 'is', 'asserts', 'declare', 'namespace', 'abstract',
    'private', 'public', 'protected', 'unknown', 'never', 'any'
  ]);
  const KEYWORDS_CTRL = new Set([
    'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default',
    'break', 'continue', 'try', 'catch', 'finally', 'throw', 'await', 'yield',
    'import', 'export', 'from', 'as', 'satisfies'
  ]);
  const BUILTINS = new Set([
    'console', 'Math', 'Array', 'Object', 'String', 'Number', 'Boolean', 'Map',
    'Set', 'WeakMap', 'WeakSet', 'Promise', 'Date', 'RegExp', 'Error', 'TypeError',
    'RangeError', 'JSON', 'Symbol', 'BigInt', 'parseInt', 'parseFloat', 'isNaN',
    'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'queueMicrotask',
    'window', 'document', 'test', 'show', 'section', 'assertEqual',
    'Buffer', 'process', 'require', 'module', 'exports', '__dirname', '__filename',
    'URL', 'URLSearchParams', 'EventEmitter', 'Partial', 'Required', 'Readonly', 'Pick', 'Omit', 'Record', 'ReturnType', 'Parameters', 'NonNullable'
  ]);

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function highlightJS(code) {
    const len = code.length;
    let out = '';
    let i = 0;
    let bracketDepth = 0;
    let prevTokenType = 'start'; // helps disambiguate regex literal vs division

    function span(cls, text) {
      return `<span class="${cls}">${escapeHtml(text)}</span>`;
    }

    while (i < len) {
      const ch = code[i];

      // Whitespace (preserve verbatim)
      if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
        let j = i + 1;
        while (j < len && (code[j] === ' ' || code[j] === '\t' || code[j] === '\n' || code[j] === '\r')) j++;
        out += escapeHtml(code.slice(i, j));
        i = j;
        continue;
      }

      // Single-line comment
      if (ch === '/' && code[i + 1] === '/') {
        let j = i + 2;
        while (j < len && code[j] !== '\n') j++;
        out += span('tok-comment', code.slice(i, j));
        i = j;
        continue;
      }

      // Multi-line comment
      if (ch === '/' && code[i + 1] === '*') {
        let j = i + 2;
        while (j < len && !(code[j] === '*' && code[j + 1] === '/')) j++;
        j = Math.min(len, j + 2);
        out += span('tok-comment', code.slice(i, j));
        i = j;
        continue;
      }

      // Regex literal
      if (ch === '/' && (prevTokenType === 'start' || prevTokenType === 'op' || prevTokenType === 'open' || prevTokenType === 'kw')) {
        let j = i + 1;
        let inClass = false;
        let valid = false;
        while (j < len) {
          const c = code[j];
          if (c === '\n') break;
          if (c === '\\') { j += 2; continue; }
          if (c === '[') inClass = true;
          else if (c === ']') inClass = false;
          else if (c === '/' && !inClass) {
            j++;
            while (j < len && /[a-z]/i.test(code[j])) j++;
            valid = true;
            break;
          }
          j++;
        }
        if (valid) {
          out += span('tok-regexp', code.slice(i, j));
          i = j;
          prevTokenType = 'val';
          continue;
        }
      }

      // Quoted strings
      if (ch === '"' || ch === "'") {
        const quote = ch;
        let j = i + 1;
        while (j < len) {
          if (code[j] === '\\') { j += 2; continue; }
          if (code[j] === quote || code[j] === '\n') {
            if (code[j] === quote) j++;
            break;
          }
          j++;
        }
        out += span('tok-string', code.slice(i, j));
        i = j;
        prevTokenType = 'val';
        continue;
      }

      // Template literal (`...${expr}...`)
      if (ch === '`') {
        let j = i + 1;
        let segStart = i;
        while (j < len) {
          if (code[j] === '\\') { j += 2; continue; }
          if (code[j] === '$' && code[j + 1] === '{') {
            out += span('tok-string', code.slice(segStart, j));
            out += span('tok-keyword', '${');
            j += 2;
            let depth = 1;
            const exprStart = j;
            while (j < len && depth > 0) {
              if (code[j] === '\\') { j += 2; continue; }
              if (code[j] === '{') depth++;
              else if (code[j] === '}') depth--;
              if (depth > 0) j++;
            }
            out += highlightJS(code.slice(exprStart, j));
            if (j < len && code[j] === '}') {
              out += span('tok-keyword', '}');
              j++;
            }
            segStart = j;
            continue;
          }
          if (code[j] === '`') {
            j++;
            break;
          }
          j++;
        }
        if (segStart < j) {
          out += span('tok-string', code.slice(segStart, j));
        }
        i = j;
        prevTokenType = 'val';
        continue;
      }

      // Numbers (hex, binary, octal, decimal, BigInt)
      if ((ch >= '0' && ch <= '9') || (ch === '.' && code[i + 1] >= '0' && code[i + 1] <= '9')) {
        let j = i;
        if (code[j] === '0' && (code[j + 1] === 'x' || code[j + 1] === 'X' || code[j + 1] === 'b' || code[j + 1] === 'B' || code[j + 1] === 'o' || code[j + 1] === 'O')) {
          j += 2;
          while (j < len && /[0-9a-fA-F_]/.test(code[j])) j++;
        } else {
          while (j < len && /[0-9._eE]/.test(code[j])) {
            if ((code[j] === 'e' || code[j] === 'E') && (code[j + 1] === '+' || code[j + 1] === '-')) {
              j += 2;
            } else {
              j++;
            }
          }
        }
        if (code[j] === 'n') j++;
        out += span('tok-number', code.slice(i, j));
        i = j;
        prevTokenType = 'val';
        continue;
      }

      // Identifiers & Keywords
      if (/[a-zA-Z_$]/.test(ch)) {
        let j = i + 1;
        while (j < len && /[a-zA-Z0-9_$]/.test(code[j])) j++;
        const word = code.slice(i, j);

        // Peek ahead past spaces for '(' to detect function call/declaration name
        let k = j;
        while (k < len && (code[k] === ' ' || code[k] === '\t')) k++;
        const followedByParen = code[k] === '(';

        if (KEYWORDS_CTRL.has(word)) {
          out += span('tok-control', word);
          prevTokenType = 'kw';
        } else if (KEYWORDS_DECL.has(word)) {
          out += span('tok-keyword', word);
          prevTokenType = (word === 'true' || word === 'false' || word === 'null' || word === 'undefined' || word === 'NaN' || word === 'Infinity' || word === 'this') ? 'val' : 'kw';
        } else if (BUILTINS.has(word) && !followedByParen) {
          out += span('tok-type', word);
          prevTokenType = 'val';
        } else if (followedByParen) {
          out += span('tok-function', word);
          prevTokenType = 'val';
        } else if (/^[A-Z][a-zA-Z0-9_$]*$/.test(word)) {
          out += span('tok-type', word);
          prevTokenType = 'val';
        } else {
          out += span('tok-variable', word);
          prevTokenType = 'val';
        }
        i = j;
        continue;
      }

      // Brackets with VS Code bracket-pair colors
      if (ch === '(' || ch === '{' || ch === '[') {
        const bCls = `tok-bracket-${(bracketDepth % 3) + 1}`;
        bracketDepth++;
        out += span(bCls, ch);
        i++;
        prevTokenType = 'open';
        continue;
      }
      if (ch === ')' || ch === '}' || ch === ']') {
        bracketDepth = Math.max(0, bracketDepth - 1);
        const bCls = `tok-bracket-${(bracketDepth % 3) + 1}`;
        out += span(bCls, ch);
        i++;
        prevTokenType = 'val';
        continue;
      }

      // Arrow '=>'
      if (ch === '=' && code[i + 1] === '>') {
        out += span('tok-keyword', '=>');
        i += 2;
        prevTokenType = 'op';
        continue;
      }

      // Other single-char operators & punctuation
      out += span('tok-plain', ch);
      i++;
      prevTokenType = (ch === '.' || ch === ';') ? 'op' : 'op';
    }

    return out;
  }

  const PY_CTRL = new Set([
    'return', 'if', 'elif', 'else', 'for', 'while', 'break', 'continue', 'pass',
    'try', 'except', 'finally', 'raise', 'with', 'as', 'yield', 'await', 'import', 'from'
  ]);
  const PY_DECL = new Set([
    'def', 'class', 'lambda', 'async', 'global', 'nonlocal', 'True', 'False', 'None',
    'and', 'or', 'not', 'is', 'in', 'del', 'assert', 'self'
  ]);
  const PY_BUILTINS = new Set([
    'print', 'len', 'range', 'list', 'dict', 'set', 'tuple', 'int', 'float', 'str', 'bool',
    'enumerate', 'zip', 'sorted', 'reversed', 'max', 'min', 'sum', 'any', 'all', 'map',
    'filter', 'isinstance', 'ValueError', 'TypeError', 'Exception', 'test', 'show', 'section'
  ]);

  function highlightPython(code) {
    const len = code.length;
    let out = '';
    let i = 0;
    let bracketDepth = 0;
    const span = (cls, txt) => `<span class="${cls}">${escapeHtml(txt)}</span>`;

    while (i < len) {
      const ch = code[i];
      if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
        let j = i + 1;
        while (j < len && (code[j] === ' ' || code[j] === '\t' || code[j] === '\n' || code[j] === '\r')) j++;
        out += escapeHtml(code.slice(i, j));
        i = j;
        continue;
      }
      if (ch === '#') {
        let j = i + 1;
        while (j < len && code[j] !== '\n') j++;
        out += span('tok-comment', code.slice(i, j));
        i = j;
        continue;
      }
      if ((ch === '"' || ch === "'") && code.slice(i, i + 3) === ch.repeat(3)) {
        const delim = ch.repeat(3);
        let j = i + 3;
        while (j < len && code.slice(j, j + 3) !== delim) j++;
        j = Math.min(len, j + 3);
        out += span('tok-string', code.slice(i, j));
        i = j;
        continue;
      }
      if (ch === '"' || ch === "'") {
        const q = ch;
        let j = i + 1;
        while (j < len) {
          if (code[j] === '\\') { j += 2; continue; }
          if (code[j] === q || code[j] === '\n') { if (code[j] === q) j++; break; }
          j++;
        }
        out += span('tok-string', code.slice(i, j));
        i = j;
        continue;
      }
      if (ch >= '0' && ch <= '9') {
        let j = i + 1;
        while (j < len && /[0-9._a-fA-FxXbBoO]/.test(code[j])) j++;
        out += span('tok-number', code.slice(i, j));
        i = j;
        continue;
      }
      if (/[a-zA-Z_]/.test(ch)) {
        let j = i + 1;
        while (j < len && /[a-zA-Z0-9_]/.test(code[j])) j++;
        const word = code.slice(i, j);
        let k = j;
        while (k < len && (code[k] === ' ' || code[k] === '\t')) k++;
        const followedByParen = code[k] === '(';
        if (PY_CTRL.has(word)) out += span('tok-control', word);
        else if (PY_DECL.has(word)) out += span('tok-keyword', word);
        else if (PY_BUILTINS.has(word)) out += span('tok-type', word);
        else if (followedByParen) out += span('tok-function', word);
        else if (/^[A-Z][a-zA-Z0-9_]*$/.test(word)) out += span('tok-type', word);
        else out += span('tok-variable', word);
        i = j;
        continue;
      }
      if (ch === '(' || ch === '{' || ch === '[') {
        out += span(`tok-bracket-${(bracketDepth % 3) + 1}`, ch);
        bracketDepth++;
        i++;
        continue;
      }
      if (ch === ')' || ch === '}' || ch === ']') {
        bracketDepth = Math.max(0, bracketDepth - 1);
        out += span(`tok-bracket-${(bracketDepth % 3) + 1}`, ch);
        i++;
        continue;
      }
      out += span('tok-plain', ch);
      i++;
    }
    return out;
  }

  const SQL_KW = new Set([
    'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'CROSS', 'OUTER', 'ON',
    'AND', 'OR', 'NOT', 'IS', 'NULL', 'IN', 'EXISTS', 'BETWEEN', 'LIKE', 'AS', 'DISTINCT',
    'GROUP', 'BY', 'HAVING', 'ORDER', 'ASC', 'DESC', 'LIMIT', 'OFFSET', 'CASE', 'WHEN',
    'THEN', 'ELSE', 'END', 'WITH', 'UNION', 'ALL', 'OVER', 'PARTITION', 'ROWS', 'RANGE',
    'UNBOUNDED', 'PRECEDING', 'FOLLOWING', 'CURRENT', 'ROW', 'CREATE', 'TABLE', 'INDEX',
    'PRIMARY', 'KEY', 'INTEGER', 'TEXT', 'NOT', 'INSERT', 'INTO', 'VALUES', 'DELETE', 'TRUNCATE'
  ]);
  const SQL_FN = new Set([
    'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'ROUND', 'COALESCE', 'NULLIF', 'RANK',
    'DENSE_RANK', 'ROW_NUMBER', 'LEAD', 'LAG', 'UPPER', 'LOWER', 'LENGTH', 'ABS'
  ]);

  function highlightSQL(code) {
    const len = code.length;
    let out = '';
    let i = 0;
    let bracketDepth = 0;
    const span = (cls, txt) => `<span class="${cls}">${escapeHtml(txt)}</span>`;

    while (i < len) {
      const ch = code[i];
      if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
        let j = i + 1;
        while (j < len && (code[j] === ' ' || code[j] === '\t' || code[j] === '\n' || code[j] === '\r')) j++;
        out += escapeHtml(code.slice(i, j));
        i = j;
        continue;
      }
      if (ch === '-' && code[i + 1] === '-') {
        let j = i + 2;
        while (j < len && code[j] !== '\n') j++;
        out += span('tok-comment', code.slice(i, j));
        i = j;
        continue;
      }
      if (ch === '/' && code[i + 1] === '*') {
        let j = i + 2;
        while (j < len && !(code[j] === '*' && code[j + 1] === '/')) j++;
        j = Math.min(len, j + 2);
        out += span('tok-comment', code.slice(i, j));
        i = j;
        continue;
      }
      if (ch === "'") {
        let j = i + 1;
        while (j < len) {
          if (code[j] === "'" && code[j + 1] === "'") { j += 2; continue; }
          if (code[j] === "'" || code[j] === '\n') { if (code[j] === "'") j++; break; }
          j++;
        }
        out += span('tok-string', code.slice(i, j));
        i = j;
        continue;
      }
      if (ch >= '0' && ch <= '9') {
        let j = i + 1;
        while (j < len && /[0-9.]/.test(code[j])) j++;
        out += span('tok-number', code.slice(i, j));
        i = j;
        continue;
      }
      if (/[a-zA-Z_]/.test(ch)) {
        let j = i + 1;
        while (j < len && /[a-zA-Z0-9_]/.test(code[j])) j++;
        const word = code.slice(i, j);
        const upper = word.toUpperCase();
        if (SQL_KW.has(upper)) out += span('tok-keyword', word);
        else if (SQL_FN.has(upper)) out += span('tok-function', word);
        else out += span('tok-variable', word);
        i = j;
        continue;
      }
      if (ch === '(') {
        out += span(`tok-bracket-${(bracketDepth % 3) + 1}`, ch);
        bracketDepth++;
        i++;
        continue;
      }
      if (ch === ')') {
        bracketDepth = Math.max(0, bracketDepth - 1);
        out += span(`tok-bracket-${(bracketDepth % 3) + 1}`, ch);
        i++;
        continue;
      }
      out += span('tok-plain', ch);
      i++;
    }
    return out;
  }

  const CLIKE_SYNTAX = {
    java: {
      ctrl: new Set(['if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue', 'return', 'throw', 'try', 'catch', 'finally', 'new', 'instanceof']),
      decl: new Set(['public', 'private', 'protected', 'static', 'final', 'abstract', 'class', 'interface', 'extends', 'implements', 'void', 'import', 'package', 'this', 'super', 'var', 'true', 'false', 'null']),
      types: new Set(['int', 'long', 'double', 'float', 'boolean', 'char', 'byte', 'short', 'String', 'Integer', 'Long', 'Double', 'Boolean', 'List', 'ArrayList', 'LinkedList', 'Map', 'HashMap', 'Set', 'HashSet', 'Queue', 'Deque', 'ArrayDeque', 'Stack', 'Arrays', 'Collections', 'Objects', 'Math', 'System'])
    },
    cpp: {
      ctrl: new Set(['if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue', 'return', 'throw', 'try', 'catch', 'new', 'delete']),
      decl: new Set(['using', 'namespace', 'std', 'class', 'struct', 'template', 'typename', 'public', 'private', 'protected', 'const', 'constexpr', 'static', 'inline', 'virtual', 'override', 'auto', 'void', 'true', 'false', 'nullptr', 'sizeof', 'operator']),
      types: new Set(['int', 'long', 'short', 'char', 'bool', 'float', 'double', 'size_t', 'string', 'vector', 'unordered_map', 'unordered_set', 'map', 'set', 'queue', 'deque', 'stack', 'priority_queue', 'pair', 'cout', 'cin', 'endl', 'sort', 'max', 'min', 'swap', 'reverse'])
    },
    c: {
      ctrl: new Set(['if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue', 'return', 'goto']),
      decl: new Set(['struct', 'typedef', 'enum', 'union', 'const', 'static', 'extern', 'inline', 'void', 'sizeof', 'true', 'false', 'NULL']),
      types: new Set(['int', 'long', 'short', 'char', 'float', 'double', 'size_t', 'bool', 'unsigned', 'signed', 'printf', 'scanf', 'malloc', 'calloc', 'realloc', 'free', 'memset', 'memcpy', 'strlen', 'strcmp', 'qsort'])
    },
    rs: {
      ctrl: new Set(['if', 'else', 'match', 'for', 'in', 'while', 'loop', 'break', 'continue', 'return', 'yield', 'async', 'await']),
      decl: new Set(['fn', 'let', 'mut', 'const', 'static', 'struct', 'enum', 'impl', 'trait', 'pub', 'mod', 'use', 'crate', 'super', 'self', 'Self', 'where', 'type', 'as', 'ref', 'move', 'dyn', 'true', 'false']),
      types: new Set(['i8', 'i16', 'i32', 'i64', 'isize', 'u8', 'u16', 'u32', 'u64', 'usize', 'f32', 'f64', 'bool', 'char', 'str', 'String', 'Vec', 'HashMap', 'HashSet', 'VecDeque', 'BinaryHeap', 'Option', 'Result', 'Box', 'Some', 'None', 'Ok', 'Err'])
    }
  };

  function highlightCLike(code, lang) {
    const spec = CLIKE_SYNTAX[lang] || CLIKE_SYNTAX.cpp;
    const len = code.length;
    let out = '';
    let i = 0;
    let bracketDepth = 0;
    const span = (cls, txt) => `<span class="${cls}">${escapeHtml(txt)}</span>`;

    while (i < len) {
      const ch = code[i];
      if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
        let j = i + 1;
        while (j < len && (code[j] === ' ' || code[j] === '\t' || code[j] === '\n' || code[j] === '\r')) j++;
        out += escapeHtml(code.slice(i, j));
        i = j;
        continue;
      }
      if (ch === '/' && code[i + 1] === '/') {
        let j = i + 2;
        while (j < len && code[j] !== '\n') j++;
        out += span('tok-comment', code.slice(i, j));
        i = j;
        continue;
      }
      if (ch === '/' && code[i + 1] === '*') {
        let j = i + 2;
        while (j < len && !(code[j] === '*' && code[j + 1] === '/')) j++;
        j = Math.min(len, j + 2);
        out += span('tok-comment', code.slice(i, j));
        i = j;
        continue;
      }
      if (ch === '#' && (lang === 'c' || lang === 'cpp')) {
        let j = i + 1;
        while (j < len && code[j] !== '\n') j++;
        out += span('tok-control', code.slice(i, j));
        i = j;
        continue;
      }
      if (ch === '"' || (ch === "'" && lang !== 'rs')) {
        const q = ch;
        let j = i + 1;
        while (j < len) {
          if (code[j] === '\\') { j += 2; continue; }
          if (code[j] === q || code[j] === '\n') { if (code[j] === q) j++; break; }
          j++;
        }
        out += span('tok-string', code.slice(i, j));
        i = j;
        continue;
      }
      if (lang === 'rs' && ch === "'") {
        let j = i + 1;
        if (code[j] && /[a-zA-Z_]/.test(code[j]) && code[j + 1] !== "'") {
          while (j < len && /[a-zA-Z0-9_]/.test(code[j])) j++;
          out += span('tok-type', code.slice(i, j));
          i = j;
          continue;
        }
        while (j < len) {
          if (code[j] === '\\') { j += 2; continue; }
          if (code[j] === "'" || code[j] === '\n') { if (code[j] === "'") j++; break; }
          j++;
        }
        out += span('tok-string', code.slice(i, j));
        i = j;
        continue;
      }
      if (ch >= '0' && ch <= '9') {
        let j = i + 1;
        while (j < len && /[0-9._a-fA-FxXbBoOuUiIlLfF]/.test(code[j])) j++;
        out += span('tok-number', code.slice(i, j));
        i = j;
        continue;
      }
      if (/[a-zA-Z_]/.test(ch)) {
        let j = i + 1;
        while (j < len && /[a-zA-Z0-9_]/.test(code[j])) j++;
        if (lang === 'rs' && code[j] === '!') j++;
        const word = code.slice(i, j);
        let k = j;
        while (k < len && (code[k] === ' ' || code[k] === '\t')) k++;
        const followedByParen = code[k] === '(';
        if (word.endsWith('!')) out += span('tok-function', word);
        else if (spec.ctrl.has(word)) out += span('tok-control', word);
        else if (spec.decl.has(word)) out += span('tok-keyword', word);
        else if (spec.types.has(word)) out += span('tok-type', word);
        else if (followedByParen) out += span('tok-function', word);
        else if (/^[A-Z][a-zA-Z0-9_]*$/.test(word)) out += span('tok-type', word);
        else out += span('tok-variable', word);
        i = j;
        continue;
      }
      if (ch === '(' || ch === '{' || ch === '[') {
        out += span(`tok-bracket-${(bracketDepth % 3) + 1}`, ch);
        bracketDepth++;
        i++;
        continue;
      }
      if (ch === ')' || ch === '}' || ch === ']') {
        bracketDepth = Math.max(0, bracketDepth - 1);
        out += span(`tok-bracket-${(bracketDepth % 3) + 1}`, ch);
        i++;
        continue;
      }
      out += span('tok-plain', ch);
      i++;
    }
    return out;
  }

  function highlightCode(code, forceLang = null) {
    const lang = forceLang || (state.track === 'dsa' ? state.dsaLang : state.track);
    if (lang === 'python' || lang === 'py') return highlightPython(code);
    if (lang === 'sql') return highlightSQL(code);
    if (lang === 'java' || lang === 'cpp' || lang === 'c' || lang === 'rs') return highlightCLike(code, lang);
    return highlightJS(code);
  }

  // =========================================================================
  // Built-in Code Editor Helpers (Line Numbers, Highlighting, Tab, Indent)
  // =========================================================================
  function getBaseCodeKey() {
    return state.mode === 'scratchpad' ? 'scratchpad' : state.activeQuestionId;
  }

  function getCurrentCodeKey() {
    const base = getBaseCodeKey();
    if (state.track === 'dsa' && state.dsaLang !== 'js') {
      return `${base}::${state.dsaLang}`;
    }
    return base;
  }

  function getDefaultCodeForCurrent() {
    if (state.track === 'dsa' && state.dsaLang !== 'js') {
      const starters = window.FUNDA_DSA_STARTERS?.[state.dsaLang];
      const base = getBaseCodeKey();
      if (starters && typeof starters[base] === 'string') return starters[base];
    }
    if (state.mode === 'scratchpad') return DATA.scratchpadStarter || '';
    const q = getActiveQuestion();
    return q ? q.starter : '';
  }

  function updateCodeHighlight() {
    const editor = $('codeEditor');
    const codeEl = $('codeHighlight');
    const preEl = $('codeHighlightPre');
    if (!editor || !codeEl) return;
    const val = editor.value;
    // Trailing newline keeps pre scroll height identical to textarea when ending with \n
    codeEl.innerHTML = highlightCode(val) + (val.endsWith('\n') ? '\n' : '');
    if (preEl) {
      preEl.scrollTop = editor.scrollTop;
      preEl.scrollLeft = editor.scrollLeft;
    }
  }

  function updateQuickInsertChipsForTrack(trackId) {
    const box = document.querySelector('.quick-insert-group');
    if (!box) return;
    const effective = trackId === 'dsa' ? state.dsaLang : trackId;
    const snippetsByLang = {
      python: [
        { label: '+ print()', val: 'print()' },
        { label: '+ show()', val: 'show("Result", )' },
        { label: '+ test()', val: 'test("case", actual, expected)' },
        { label: '+ def fn():', val: 'def solve():\n    pass' },
        { label: '+ for x in:', val: 'for x in items:\n    ' }
      ],
      py: [
        { label: '+ print()', val: 'print()' },
        { label: '+ show()', val: 'show("Result", )' },
        { label: '+ test()', val: 'test("case", actual, expected)' },
        { label: '+ def fn():', val: 'def solve():\n    pass' },
        { label: '+ for x in:', val: 'for x in items:\n    ' }
      ],
      java: [
        { label: '+ println()', val: 'System.out.println();' },
        { label: '+ [PASS] check', val: 'System.out.println(ok ? "[PASS] case" : "[FAIL] case");' },
        { label: '+ HashMap', val: 'Map<Integer, Integer> map = new HashMap<>();' },
        { label: '+ ArrayList', val: 'List<Integer> list = new ArrayList<>();' },
        { label: '+ for..each', val: 'for (int x : nums) {\n    \n}' }
      ],
      cpp: [
        { label: '+ cout <<', val: 'cout <<  << "\\n";' },
        { label: '+ [PASS] check', val: 'cout << (ok ? "[PASS] case" : "[FAIL] case") << "\\n";' },
        { label: '+ vector', val: 'vector<int> res;' },
        { label: '+ unordered_map', val: 'unordered_map<int, int> mp;' },
        { label: '+ for..auto', val: 'for (auto& x : nums) {\n    \n}' }
      ],
      c: [
        { label: '+ printf()', val: 'printf("%d\\n", );' },
        { label: '+ [PASS] check', val: 'printf("%s\\n", ok ? "[PASS] case" : "[FAIL] case");' },
        { label: '+ malloc()', val: 'int* arr = (int*)malloc(sizeof(int) * n);' },
        { label: '+ for (i=0..n)', val: 'for (int i = 0; i < n; i++) {\n    \n}' }
      ],
      rs: [
        { label: '+ println!()', val: 'println!("{:?}", );' },
        { label: '+ [PASS] check', val: 'println!("{}", if ok { "[PASS] case" } else { "[FAIL] case" });' },
        { label: '+ HashMap', val: 'let mut map: HashMap<i32, i32> = HashMap::new();' },
        { label: '+ vec![]', val: 'let mut v = Vec::new();' },
        { label: '+ for x in', val: 'for &x in &nums {\n    \n}' }
      ],
      sql: [
        { label: '+ SELECT', val: 'SELECT * FROM ' },
        { label: '+ LEFT JOIN', val: 'LEFT JOIN departments d ON e.dept_id = d.id' },
        { label: '+ GROUP BY', val: 'GROUP BY ' },
        { label: '+ ORDER BY', val: 'ORDER BY ' },
        { label: '+ COUNT(*)', val: 'COUNT(*)' }
      ]
    };
    const items = snippetsByLang[effective] || [
      { label: '+ console.log()', val: 'console.log();' },
      { label: '+ console.table()', val: 'console.table([]);' },
      { label: '+ show()', val: 'show("Result", );' },
      { label: '+ test()', val: 'test("case", actual, expected);' },
      { label: '+ for..of', val: 'for (const item of arr) {\n  \n}' }
    ];
    box.innerHTML = '<span class="dock-label">QUICK INSERT</span>';
    for (const item of items) {
      const btn = createEl('button', 'snippet-chip', item.label);
      btn.type = 'button';
      btn.dataset.snippet = item.val;
      btn.addEventListener('click', () => insertSnippetAtCursor(item.val));
      box.appendChild(btn);
    }
  }

  function loadEditorForCurrent() {
    const key = getCurrentCodeKey();
    const saved = state.codeMap[key];
    const editor = $('codeEditor');
    const ext = state.track === 'dsa'
      ? (DSA_LANGS[state.dsaLang]?.ext || 'js')
      : (DATA.fileExt || (TRACK_META[state.track]?.fileExt) || 'js');
    const q = getActiveQuestion();
    const prefixMap = { nodejs: 'n', typescript: 'ts', dsa: 'd', python: 'py', sql: 'sq', systemdesign: 'sd' };
    const prefix = prefixMap[state.track] || 'q';
    editor.value = typeof saved === 'string' ? saved : getDefaultCodeForCurrent();
    $('editorFileLabel').textContent = state.mode === 'scratchpad'
      ? `scratchpad.${ext}`
      : `${prefix}${String(q ? q.num : 1).padStart(2, '0')}-solution.${ext}`;
    if ($('dsaLangSelect')) $('dsaLangSelect').value = state.dsaLang;
    updateLineGutter();
    updateCodeHighlight();
    updateCursorPosition();
    loadNotesForCurrent();
    updateQuickInsertChipsForTrack(state.track);
  }

  function loadNotesForCurrent() {
    const notesEl = $('questionNotesInput');
    if (!notesEl) return;
    const key = getBaseCodeKey();
    notesEl.value = state.notesMap[key] || '';
    $('notesSavedStatus').textContent = notesEl.value ? t('notes_saved_check') : t('notes_saved');
  }

  function saveCurrentNotes() {
    const notesEl = $('questionNotesInput');
    if (!notesEl) return;
    const key = getBaseCodeKey();
    state.notesMap[key] = notesEl.value;
    try {
      localStorage.setItem(getTrackStorageKey(STORAGE.notesMap, state.track), JSON.stringify(state.notesMap));
    } catch (_) {
      // ignore quota edge cases
    }
    $('notesSavedStatus').textContent = t('notes_saved_check');
  }

  function insertSnippetAtCursor(snippet) {
    const editor = $('codeEditor');
    if (!editor) return;
    const text = snippet.replace(/\\n/g, '\n');
    const start = editor.selectionStart ?? editor.value.length;
    const end = editor.selectionEnd ?? editor.value.length;
    const before = editor.value.slice(0, start);
    const needNewline = before.length > 0 && !before.endsWith('\n') && text.includes('\n');
    const insertion = (needNewline ? '\n' : '') + text;
    editor.value = before + insertion + editor.value.slice(end);
    const cursorPos = start + insertion.length;
    editor.focus();
    editor.selectionStart = editor.selectionEnd = cursorPos;
    updateLineGutter();
    updateCodeHighlight();
    updateCursorPosition();
    saveCurrentEditorCode();
  }

  function saveCurrentEditorCode() {
    const key = getCurrentCodeKey();
    state.codeMap[key] = $('codeEditor').value;
    try {
      localStorage.setItem(getTrackStorageKey(STORAGE.codeMap, state.track), JSON.stringify(state.codeMap));
    } catch (_) {
      // ignore quota edge cases
    }
  }

  function updateLineGutter() {
    const editor = $('codeEditor');
    const gutter = $('lineGutter');
    const lineCount = editor.value.split('\n').length;
    const nums = [];
    for (let i = 1; i <= lineCount; i++) nums.push(i);
    gutter.textContent = nums.join('\n');
    gutter.scrollTop = editor.scrollTop;
  }

  function updateCursorPosition() {
    const editor = $('codeEditor');
    const pos = editor.selectionStart || 0;
    const before = editor.value.slice(0, pos);
    const lines = before.split('\n');
    $('cursorPosLabel').textContent = `Ln ${lines.length}, Col ${lines[lines.length - 1].length + 1}`;
  }

  function setupEditorBehavior() {
    const editor = $('codeEditor');
    const gutter = $('lineGutter');
    const preEl = $('codeHighlightPre');

    editor.addEventListener('input', () => {
      updateLineGutter();
      updateCodeHighlight();
      updateCursorPosition();
      saveCurrentEditorCode();
    });

    editor.addEventListener('scroll', () => {
      gutter.scrollTop = editor.scrollTop;
      if (preEl) {
        preEl.scrollTop = editor.scrollTop;
        preEl.scrollLeft = editor.scrollLeft;
      }
    });

    editor.addEventListener('click', updateCursorPosition);
    editor.addEventListener('keyup', updateCursorPosition);

    editor.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runCurrentCode();
        return;
      }

      if (e.key === 'Tab') {
        e.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        const val = editor.value;
        editor.value = val.slice(0, start) + '  ' + val.slice(end);
        editor.selectionStart = editor.selectionEnd = start + 2;
        updateLineGutter();
        updateCodeHighlight();
        updateCursorPosition();
        saveCurrentEditorCode();
        return;
      }

      if (e.key === 'Enter') {
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        const val = editor.value;
        const lineStart = val.lastIndexOf('\n', start - 1) + 1;
        const currentLine = val.slice(lineStart, start);
        const indentMatch = currentLine.match(/^\s*/);
        let indent = indentMatch ? indentMatch[0] : '';
        if (/[{(\[]\s*$/.test(currentLine)) {
          indent += '  ';
        }
        e.preventDefault();
        editor.value = val.slice(0, start) + '\n' + indent + val.slice(end);
        editor.selectionStart = editor.selectionEnd = start + 1 + indent.length;
        updateLineGutter();
        updateCodeHighlight();
        updateCursorPosition();
        saveCurrentEditorCode();
      }
    });
  }

  // =========================================================================
  // Curriculum, Modes, Right Guide & Stepper
  // =========================================================================
  function getActiveQuestion() {
    return DATA.questions.find(q => q.id === state.activeQuestionId) || DATA.questions[0];
  }

  function selectQuestion(qId, switchToWorkspace = true) {
    const q = DATA.questions.find(item => item.id === qId);
    if (!q) return;
    state.mode = 'question';
    state.activeQuestionId = q.id;
    state.expandedCats.add(q.categoryId);
    lastSqlRun = null;
    vizStepIdx = 0;
    stopVizTimer();
    localStorage.setItem(getTrackStorageKey(STORAGE.mode, state.track), 'question');
    localStorage.setItem(getTrackStorageKey(STORAGE.activeQ, state.track), q.id);

    if (switchToWorkspace) setView('workspace');
    renderAllQuestionChrome();
    loadEditorForCurrent();
    clearOutput(false);
    trackEvent('select_question', { track: state.track, question_id: q.id, category: q.categoryId });
  }

  function openScratchpad() {
    state.mode = 'scratchpad';
    lastSqlRun = null;
    vizStepIdx = 0;
    stopVizTimer();
    localStorage.setItem(getTrackStorageKey(STORAGE.mode, state.track), 'scratchpad');
    setView('workspace');
    renderAllQuestionChrome();
    loadEditorForCurrent();
    runCurrentCode();
    trackEvent('open_scratchpad', { track: state.track });
  }

  function toggleSolved(qId) {
    if (state.solvedSet.has(qId)) {
      state.solvedSet.delete(qId);
      showToast('Marked as unsolved');
    } else {
      state.solvedSet.add(qId);
      showToast('Marked as solved ✓');
      trackEvent('solve_question', { track: state.track, question_id: qId, method: 'manual' });
    }
    localStorage.setItem(getTrackStorageKey(STORAGE.solved, state.track), JSON.stringify([...state.solvedSet]));
    renderCurriculumTree();
    renderRightQuestionPanel();
    renderModuleStepper();
    renderQuestionsDirectory();
    updateProgressUI();
    if (state.solvedSet.has(qId)) {
      fx.pop($('markSolvedBtn'), 0.94);
      fx.pop($('topSolvedBadge'), 0.85);
    }
  }

  function updateProgressUI() {
    const solved = state.solvedSet.size;
    const total = DATA.questions.length;
    $('topSolvedBadge').textContent = String(solved);
    $('topTotalBadge').textContent = `/ ${total}`;
    $('progressSummaryText').textContent = `${solved} / ${total}`;
    const pct = total ? Math.round((solved / total) * 100) : 0;
    $('progressFillBar').style.width = `${pct}%`;
  }

  function renderCurriculumTree() {
    $('openScratchpadBtn').classList.toggle('active', state.mode === 'scratchpad');

    const tree = $('curriculumTree');
    tree.innerHTML = '';

    const activeQ = getActiveQuestion();
    if (activeQ) state.expandedCats.add(activeQ.categoryId);

    for (const cat of DATA.categories) {
      const catQuestions = DATA.questions.filter(q => q.categoryId === cat.id);
      const solvedInCat = catQuestions.filter(q => state.solvedSet.has(q.id)).length;
      const isOpen = state.expandedCats.has(cat.id);

      const group = createEl('div', `folder-group${isOpen ? ' open' : ''}`);
      const btn = createEl('button', 'folder-btn');
      btn.type = 'button';

      const chevron = createEl('span', 'folder-chevron', '▶');
      const swatch = createEl('span', 'folder-swatch');
      swatch.style.background = cat.color;
      const label = createEl('span', 'folder-label', tCat(cat.id, cat.title));
      const prog = createEl('span', 'folder-progress', `${solvedInCat}/${catQuestions.length}`);
      btn.append(chevron, swatch, label, prog);

      btn.addEventListener('click', () => {
        if (state.expandedCats.has(cat.id)) state.expandedCats.delete(cat.id);
        else state.expandedCats.add(cat.id);
        renderCurriculumTree();
      });

      const itemsWrap = createEl('div', 'folder-items');
      for (const q of catQuestions) {
        const isSolved = state.solvedSet.has(q.id);
        const isActive = state.mode === 'question' && q.id === state.activeQuestionId;
        const itemBtn = createEl('button', `tree-item${isActive ? ' active' : ''}${isSolved ? ' solved' : ''}`);
        itemBtn.type = 'button';
        itemBtn.append(
          createEl('span', 'tree-item-check', isSolved ? '✓' : ''),
          createEl('span', 'tree-item-text', `${String(q.num).padStart(2, '0')}. ${q.title}`)
        );
        itemBtn.addEventListener('click', () => selectQuestion(q.id, true));
        itemsWrap.appendChild(itemBtn);
      }

      group.append(btn, itemsWrap);
      tree.appendChild(group);
    }
    updateProgressUI();
  }

  function renderStageHeader() {
    if (state.activeView !== 'workspace') return;

    if (state.mode === 'scratchpad') {
      $('stageTitle').textContent = t('scratchpad_heading');
      $('activeQuestionBadge').textContent = t('scratchpad_tag');
      const diffEl = $('activeDifficultyBadge');
      diffEl.textContent = t('diff_Free');
      diffEl.className = 'diff-badge diff-Easy';
      return;
    }

    const q = getActiveQuestion();
    $('stageTitle').textContent = q.title;
    $('activeQuestionBadge').textContent = `Q${String(q.num).padStart(2, '0')}`;
    const diffEl = $('activeDifficultyBadge');
    diffEl.textContent = t(`diff_${q.difficulty}`);
    diffEl.className = `diff-badge diff-${q.difficulty}`;
  }

  function renderRightQuestionPanel() {
    if (state.mode === 'scratchpad') {
      $('rightStepLabel').textContent = t('scratchpad_tag').toUpperCase();
      $('rightCategoryBadge').textContent = t('scratchpad_tag').toUpperCase();
      $('rightQuestionTitle').textContent = t('scratchpad_guide_title');
      $('rightQuestionPrompt').textContent = t('scratchpad_guide_prompt');
      $('rightExampleCode').textContent = 'console.log("Hello JS!");\nconsole.table([{ a: 1 }, { a: 2 }]);\ntest("Math works", 2 + 3, 5);';
      $('rightKeyIdea').textContent = t('scratchpad_guide_idea');
      $('keyIdeaBox').classList.remove('hidden-hint');
      $('toggleHintBtn').style.display = 'none';
      $('markSolvedBtn').disabled = true;
      $('markSolvedLabel').textContent = t('scratchpad_mode_btn');
      $('prevQuestionBtn').disabled = true;
      $('prevQuestionBtn').textContent = t('btn_back');
      $('nextQuestionBtn').disabled = false;
      $('nextQuestionBtn').textContent = t('scratchpad_start_q1');

      const list = $('rightConceptsList');
      list.innerHTML = '';
      ['Free experimentation', 'Object & table inspector', 'Async & Promise testing'].forEach(c => {
        list.appendChild(createEl('span', 'concept-tag', c));
      });
      return;
    }

    const q = getActiveQuestion();
    const cat = DATA.categories.find(c => c.id === q.categoryId);
    const idx = DATA.questions.findIndex(item => item.id === q.id);
    const isSolved = state.solvedSet.has(q.id);
    const catName = tCat(q.categoryId, cat ? cat.title : q.categoryId).replace(/^\d+\.\s*/, '');

    $('rightStepLabel').textContent = t('question_of', { n: q.num, total: DATA.questions.length });
    const badgeEl = $('rightCategoryBadge');
    badgeEl.textContent = catName.toUpperCase();
    badgeEl.title = catName.toUpperCase();
    $('rightQuestionTitle').textContent = q.title;
    $('rightQuestionPrompt').textContent = q.prompt;
    $('rightExampleCode').textContent = q.example;
    $('rightKeyIdea').textContent = q.keyIdea;

    $('toggleHintBtn').style.display = '';
    $('keyIdeaBox').classList.toggle('hidden-hint', state.hintHidden);
    $('toggleHintBtn').textContent = state.hintHidden ? t('btn_reveal') : t('btn_hide');

    const solveBtn = $('markSolvedBtn');
    solveBtn.disabled = false;
    solveBtn.classList.toggle('is-solved', isSolved);
    $('markSolvedLabel').textContent = isSolved ? t('btn_solved') : t('btn_mark_solved');

    $('prevQuestionBtn').disabled = idx <= 0;
    $('nextQuestionBtn').disabled = idx >= DATA.questions.length - 1;
    $('prevQuestionBtn').textContent = t('btn_back');
    $('nextQuestionBtn').textContent = t('btn_next');

    const list = $('rightConceptsList');
    list.innerHTML = '';
    for (const concept of q.concepts) {
      list.appendChild(createEl('span', 'concept-tag', concept));
    }
  }

  function renderModuleStepper() {
    const wrap = $('moduleDotsWrap');
    if (state.mode === 'scratchpad') {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;

    const q = getActiveQuestion();
    const cat = DATA.categories.find(c => c.id === q.categoryId);
    const moduleQuestions = DATA.questions.filter(item => item.categoryId === q.categoryId);
    const pos = moduleQuestions.findIndex(item => item.id === q.id) + 1;

    const catTitle = tCat(q.categoryId, cat ? cat.title : q.categoryId);
    $('stepperCategoryTitle').textContent = catTitle.replace(/^[^\s.]+\.\s*/, '').toUpperCase();
    $('stepperCounter').textContent = `${pos} / ${moduleQuestions.length}`;

    const track = $('stepperTrack');
    track.innerHTML = '';
    for (const mq of moduleQuestions) {
      const solved = state.solvedSet.has(mq.id);
      const active = mq.id === q.id;
      const dot = createEl('button', `dot-step${solved ? ' solved' : ''}${active ? ' active' : ''}`, String(mq.num));
      dot.type = 'button';
      dot.title = `Q${String(mq.num).padStart(2, '0')}: ${mq.title}`;
      dot.addEventListener('click', () => selectQuestion(mq.id, true));
      track.appendChild(dot);
    }
  }

  // =========================================================================
  // Interactive Visualizer (System Design Isometric Flow & SQL Query Pipeline)
  // =========================================================================
  let vizStepIdx = 0;
  let vizCollapsed = false;
  let vizTimerId = null;

  function stopVizTimer() {
    if (vizTimerId) {
      clearInterval(vizTimerId);
      vizTimerId = null;
    }
  }

  const SQL_PREVIEW_TABLES = {
    departments: {
      cols: ['id', 'name', 'budget'],
      rows: [
        [1, 'Engineering', 500000],
        [2, 'Product', 250000],
        [3, 'Analytics', 180000],
        [4, 'Legal', 120000]
      ]
    },
    employees: {
      cols: ['id', 'name', 'dept_id', 'role', 'salary', 'manager_id'],
      rows: [
        [1, 'Aarav', 1, 'Staff Eng', 145000, null],
        [2, 'Maya', 1, 'Senior Eng', 120000, 1],
        [4, 'Neha', 2, 'PM Lead', 115000, null],
        [7, 'Dev', 3, 'Data Eng', 110000, 6],
        [8, 'Isha', null, 'Contractor', 72000, 1]
      ]
    },
    customers: {
      cols: ['id', 'name', 'city', 'tier'],
      rows: [
        [1, 'Acme Corp', 'Mumbai', 'Enterprise'],
        [2, 'Pixel Labs', 'Bengaluru', 'Pro'],
        [3, 'Kite Retail', 'Delhi', 'Starter'],
        [4, 'Nova AI', 'Bengaluru', 'Enterprise']
      ]
    },
    orders: {
      cols: ['id', 'customer_id', 'product', 'amount', 'status', 'order_date'],
      rows: [
        [101, 1, 'Cloud Plan', 1200, 'paid', '2025-01-10'],
        [102, 1, 'Audit Addon', 400, 'paid', '2025-01-14'],
        [104, 2, 'Seat Pack', 300, 'refunded', '2025-02-05'],
        [105, 4, 'GPU Cluster', 2500, 'paid', '2025-02-11'],
        [107, 1, 'Seat Pack', 300, 'pending', '2025-03-01']
      ]
    }
  };

  function getIsoNodeSvg(kind, tone = 'amber') {
    const fills = {
      amber: { top: '#f5cb75', left: '#c98f32', right: '#a67122', accent: '#ffffff' },
      sage: { top: '#b5df93', left: '#6d9b4d', right: '#517936', accent: '#ffffff' },
      indigo: { top: '#c4b8f7', left: '#6b5aa6', right: '#4f4082', accent: '#ffffff' },
      rose: { top: '#f2a2a7', left: '#b8565f', right: '#8c3c44', accent: '#ffffff' },
      neutral: { top: '#d8d2c7', left: '#8a8275', right: '#676055', accent: '#1f1c17' }
    };
    const c = fills[tone] || fills.amber;

    if (kind === 'laptop') {
      return `<svg class="viz-iso-svg" viewBox="0 0 96 86" width="64" height="57" aria-hidden="true">
        <polygon points="48,40 88,58 48,76 8,58" fill="${c.left}" stroke="#1f1c17" stroke-width="1.8"/>
        <polygon points="8,58 48,76 48,84 8,66" fill="${c.right}" stroke="#1f1c17" stroke-width="1.8"/>
        <polygon points="48,76 88,58 88,66 48,84" fill="#504a40" stroke="#1f1c17" stroke-width="1.8"/>
        <polygon points="24,42 56,26 56,6 24,22" fill="#2a2620" stroke="#1f1c17" stroke-width="2"/>
        <polygon points="27,39 53,26 53,10 27,23" fill="#f2ece1"/>
        <polygon points="27,25 53,12 53,17 27,30" fill="#b2a3ef" opacity="0.65"/>
        <polygon points="24,42 56,26 76,37 44,53" fill="#e6dfd3" stroke="#1f1c17" stroke-width="1.8"/>
        <line x1="36" y1="42" x2="54" y2="33" stroke="#7f776c" stroke-width="1.5"/>
        <line x1="41" y1="45" x2="59" y2="36" stroke="#7f776c" stroke-width="1.5"/>
      </svg>`;
    }

    if (kind === 'db') {
      return `<svg class="viz-iso-svg" viewBox="0 0 88 86" width="58" height="56" aria-hidden="true">
        <path d="M16,24 v38 c0,9 12.5,16 28,16 s28-7 28-16 v-38 z" fill="${c.right}" stroke="#1f1c17" stroke-width="1.8"/>
        <path d="M16,24 v38 c0,9 12.5,16 28,16 v-38 c-15.5,0-28-7-28-16 z" fill="${c.left}"/>
        <ellipse cx="44" cy="24" rx="28" ry="13" fill="${c.top}" stroke="#1f1c17" stroke-width="1.8"/>
        <path d="M16,38 c0,7.2 12.5,13 28,13 s28-5.8 28-13" fill="none" stroke="#1f1c17" stroke-width="1.5" opacity="0.6"/>
        <path d="M16,51 c0,7.2 12.5,13 28,13 s28-5.8 28-13" fill="none" stroke="#1f1c17" stroke-width="1.5" opacity="0.6"/>
      </svg>`;
    }

    // Isometric cube (dns, gateway, server)
    const glyph = kind === 'gateway'
      ? '<path d="M40 16h8M44 12l4 4-4 4" stroke="#1f1c17" stroke-width="2" stroke-linecap="round"/>'
      : kind === 'server'
        ? '<rect x="37" y="13" width="14" height="4" rx="1" fill="#1f1c17"/><rect x="37" y="20" width="14" height="4" rx="1" fill="#1f1c17"/>'
        : '<circle cx="44" cy="18" r="6.5" fill="none" stroke="#1f1c17" stroke-width="1.6"/><ellipse cx="44" cy="18" rx="3" ry="6.5" fill="none" stroke="#1f1c17" stroke-width="1.2"/><line x1="37.5" y1="18" x2="50.5" y2="18" stroke="#1f1c17" stroke-width="1.2"/>';

    return `<svg class="viz-iso-svg" viewBox="0 0 88 86" width="58" height="56" aria-hidden="true">
      <polygon points="44,8 78,24 44,40 10,24" fill="${c.top}" stroke="#1f1c17" stroke-width="1.8"/>
      <polygon points="10,24 44,40 44,74 10,58" fill="${c.left}" stroke="#1f1c17" stroke-width="1.8"/>
      <polygon points="44,40 78,24 78,58 44,74" fill="${c.right}" stroke="#1f1c17" stroke-width="1.8"/>
      ${glyph}
    </svg>`;
  }

  function renderSqlVisualizer(panel, q) {
    const viz = q.visual || {
      tables: ['employees', 'departments'],
      joinKey: 'employees.dept_id = departments.id',
      highlightCols: {},
      pipeline: ['FROM source tables', 'Filter / Join / Aggregate', 'Inspect live result table'],
      caption: 'Run any SQLite query above to inspect matching columns & rows live.'
    };

    const head = createEl('div', 'viz-header');
    const headLeft = createEl('div', 'viz-head-left');
    headLeft.append(
      createEl('span', 'viz-badge viz-badge-sql', 'SQL QUERY VISUALIZER'),
      viz.joinKey ? createEl('span', 'viz-join-pill', viz.joinKey) : createEl('span', 'viz-caption', viz.caption)
    );
    const headRight = createEl('div', 'viz-head-right');
    if (viz.joinKey) headRight.appendChild(createEl('span', 'viz-caption', viz.caption));
    const toggleBtn = createEl('button', 'mini-btn viz-collapse-btn', vizCollapsed ? 'Expand ▴' : 'Hide ▾');
    toggleBtn.type = 'button';
    toggleBtn.addEventListener('click', () => {
      vizCollapsed = !vizCollapsed;
      renderWorkbenchVisualizer();
    });
    headRight.appendChild(toggleBtn);
    head.append(headLeft, headRight);
    panel.appendChild(head);

    if (vizCollapsed) return;

    const stage = createEl('div', 'viz-sql-stage');

    // 1. Source Tables Preview
    const tablesCol = createEl('div', 'viz-sql-tables');
    for (const tName of (viz.tables || []).slice(0, 2)) {
      const tbl = SQL_PREVIEW_TABLES[tName];
      if (!tbl) continue;
      const hiCols = new Set((viz.highlightCols && viz.highlightCols[tName]) || []);
      const card = createEl('div', 'viz-mini-table-card');
      const cardHead = createEl('div', 'viz-mini-table-head');
      cardHead.append(createEl('span', 'viz-tbl-name', tName), createEl('span', 'viz-tbl-tag', 'SOURCE'));
      card.appendChild(cardHead);

      const tblEl = document.createElement('table');
      tblEl.className = 'viz-table';
      const thead = document.createElement('thead');
      const trH = document.createElement('tr');
      for (const c of tbl.cols) {
        const th = document.createElement('th');
        th.textContent = c;
        if (hiCols.has(c)) th.className = 'is-hi-col';
        trH.appendChild(th);
      }
      thead.appendChild(trH);
      tblEl.appendChild(thead);

      const tbody = document.createElement('tbody');
      for (const r of tbl.rows) {
        const tr = document.createElement('tr');
        r.forEach((cell, idx) => {
          const td = document.createElement('td');
          td.textContent = cell === null ? 'NULL' : String(cell);
          if (cell === null) td.classList.add('is-null');
          if (hiCols.has(tbl.cols[idx])) td.classList.add('is-hi-cell');
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      }
      tblEl.appendChild(tbody);
      card.appendChild(tblEl);
      tablesCol.appendChild(card);
    }

    // 2. Execution Pipeline Steps
    const pipeCol = createEl('div', 'viz-sql-pipeline');
    pipeCol.appendChild(createEl('div', 'viz-pipe-title', 'EXECUTION FLOW'));
    (viz.pipeline || []).forEach((stepTxt, idx) => {
      const stepEl = createEl('div', 'viz-pipe-step');
      stepEl.append(
        createEl('span', 'viz-pipe-idx', String(idx + 1)),
        createEl('span', 'viz-pipe-txt', stepTxt)
      );
      pipeCol.appendChild(stepEl);
      if (idx < viz.pipeline.length - 1) {
        pipeCol.appendChild(createEl('div', 'viz-pipe-arrow', '↓'));
      }
    });

    // 3. Live Result Preview
    const resCol = createEl('div', 'viz-sql-result');
    const resHead = createEl('div', 'viz-mini-table-head');
    const statusBadge = lastSqlRun
      ? (lastSqlRun.error
          ? createEl('span', 'viz-res-tag err', 'ERROR')
          : lastSqlRun.passed === true
            ? createEl('span', 'viz-res-tag ok', `PASS · ${lastSqlRun.rows.length} ROWS`)
            : lastSqlRun.passed === false
              ? createEl('span', 'viz-res-tag warn', `GOT ${lastSqlRun.rows.length} ROWS`)
              : createEl('span', 'viz-res-tag ok', `${lastSqlRun.rows.length} ROWS`))
      : createEl('span', 'viz-res-tag', 'WAITING FOR RUN');
    resHead.append(createEl('span', 'viz-tbl-name', 'Live Query Output'), statusBadge);
    resCol.appendChild(resHead);

    if (!lastSqlRun) {
      resCol.appendChild(createEl('div', 'viz-sql-placeholder', 'Click Run (Ctrl+↵) to execute your SQL against SQLite and preview returned rows here.'));
    } else if (lastSqlRun.error) {
      resCol.appendChild(createEl('div', 'viz-sql-placeholder is-err', lastSqlRun.error));
    } else if (!lastSqlRun.columns.length) {
      resCol.appendChild(createEl('div', 'viz-sql-placeholder', 'Query executed cleanly with 0 rows returned.'));
    } else {
      const tblEl = document.createElement('table');
      tblEl.className = 'viz-table';
      const thead = document.createElement('thead');
      const trH = document.createElement('tr');
      lastSqlRun.columns.forEach(c => {
        const th = document.createElement('th');
        th.textContent = c;
        trH.appendChild(th);
      });
      thead.appendChild(trH);
      tblEl.appendChild(thead);

      const tbody = document.createElement('tbody');
      lastSqlRun.rows.slice(0, 8).forEach(r => {
        const tr = document.createElement('tr');
        r.forEach(cell => {
          const td = document.createElement('td');
          td.textContent = cell === null ? 'NULL' : String(cell);
          if (cell === null) td.className = 'is-null';
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      tblEl.appendChild(tbody);
      resCol.appendChild(tblEl);
    }

    stage.append(tablesCol, pipeCol, resCol);
    panel.appendChild(stage);
  }

  function renderSystemDesignVisualizer(panel, q) {
    const viz = q.visual || {
      nodes: [
        { id: 'client', kind: 'laptop', title: 'Client', sub: 'Caller', pill: 'Request', x: 24, y: 54, tone: 'neutral' },
        { id: 'svc', kind: 'cube', title: 'System', sub: 'Architecture', pill: 'Response', x: 74, y: 42, tone: 'amber' }
      ],
      links: [{ from: 'client', to: 'svc', label: 'RPC / HTTP' }],
      steps: [{ title: 'Run your code to verify simulation behavior', active: ['client', 'svc'], linkIdx: 0, dir: 'fwd', badge: 'LIVE SANDBOX' }]
    };

    const steps = viz.steps || [];
    if (vizStepIdx >= steps.length) vizStepIdx = 0;
    const activeStep = steps[vizStepIdx] || { title: q.title, active: [], linkIdx: 0, dir: 'fwd', badge: 'FLOW' };

    const head = createEl('div', 'viz-header');
    const headLeft = createEl('div', 'viz-head-left');
    headLeft.append(
      createEl('span', 'viz-badge viz-badge-sd', 'ARCHITECTURE FLOW'),
      createEl('span', 'viz-step-title', activeStep.title),
      activeStep.badge ? createEl('span', 'viz-status-pill', activeStep.badge) : createEl('span', '', '')
    );

    const headRight = createEl('div', 'viz-head-right');
    steps.forEach((_, idx) => {
      const sBtn = createEl('button', `viz-step-btn${idx === vizStepIdx ? ' active' : ''}`, `Step ${idx + 1}`);
      sBtn.type = 'button';
      sBtn.addEventListener('click', () => {
        stopVizTimer();
        vizStepIdx = idx;
        renderWorkbenchVisualizer();
      });
      headRight.appendChild(sBtn);
    });

    const playBtn = createEl('button', `mini-btn viz-play-btn${vizTimerId ? ' playing' : ''}`, vizTimerId ? '❚❚ Pause' : '▶ Simulate');
    playBtn.type = 'button';
    playBtn.addEventListener('click', () => {
      if (vizTimerId) {
        stopVizTimer();
        renderWorkbenchVisualizer();
      } else {
        vizStepIdx = (vizStepIdx + 1) % Math.max(1, steps.length);
        renderWorkbenchVisualizer();
        vizTimerId = setInterval(() => {
          vizStepIdx = (vizStepIdx + 1) % Math.max(1, steps.length);
          renderWorkbenchVisualizer();
        }, 2100);
      }
    });
    headRight.appendChild(playBtn);

    const toggleBtn = createEl('button', 'mini-btn viz-collapse-btn', vizCollapsed ? 'Expand ▴' : 'Hide ▾');
    toggleBtn.type = 'button';
    toggleBtn.addEventListener('click', () => {
      vizCollapsed = !vizCollapsed;
      if (vizCollapsed) stopVizTimer();
      renderWorkbenchVisualizer();
    });
    headRight.appendChild(toggleBtn);
    head.append(headLeft, headRight);
    panel.appendChild(head);

    if (vizCollapsed) return;

    const stage = createEl('div', 'viz-iso-stage');

    // SVG Links + Animated Packet Pulse
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'viz-svg-layer');
    svg.setAttribute('viewBox', '0 0 1000 340');
    svg.setAttribute('preserveAspectRatio', 'none');

    const defs = document.createElementNS(svgNS, 'defs');
    defs.innerHTML = `
      <marker id="vizArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#b7afa2"/>
      </marker>
      <marker id="vizArrowActive" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#9fd179"/>
      </marker>
    `;
    svg.appendChild(defs);

    const nodeById = Object.fromEntries((viz.nodes || []).map(n => [n.id, n]));
    (viz.links || []).forEach((lnk, idx) => {
      const a = nodeById[lnk.from];
      const b = nodeById[lnk.to];
      if (!a || !b) return;
      const x1 = a.x * 10;
      const y1 = a.y * 3.4;
      const x2 = b.x * 10;
      const y2 = b.y * 3.4;
      const isAct = idx === activeStep.linkIdx;

      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', String(x1));
      line.setAttribute('y1', String(y1));
      line.setAttribute('x2', String(x2));
      line.setAttribute('y2', String(y2));
      line.setAttribute('class', `viz-link-line${isAct ? ' active' : ''}`);
      line.setAttribute('marker-end', isAct ? 'url(#vizArrowActive)' : 'url(#vizArrow)');
      line.setAttribute('marker-start', isAct ? 'url(#vizArrowActive)' : 'url(#vizArrow)');
      svg.appendChild(line);

      if (isAct) {
        const dot = document.createElementNS(svgNS, 'circle');
        dot.setAttribute('r', '6');
        dot.setAttribute('class', 'viz-packet-dot');
        const anim = document.createElementNS(svgNS, 'animateMotion');
        anim.setAttribute('dur', '1.4s');
        anim.setAttribute('repeatCount', 'indefinite');
        const sx = activeStep.dir === 'rev' ? x2 : x1;
        const sy = activeStep.dir === 'rev' ? y2 : y1;
        const ex = activeStep.dir === 'rev' ? x1 : x2;
        const ey = activeStep.dir === 'rev' ? y1 : y2;
        anim.setAttribute('path', `M${sx},${sy} L${ex},${ey}`);
        dot.appendChild(anim);
        svg.appendChild(dot);
      }
    });
    stage.appendChild(svg);

    // Floating Callout Pills on Links
    (viz.links || []).forEach((lnk, idx) => {
      const a = nodeById[lnk.from];
      const b = nodeById[lnk.to];
      if (!a || !b || !lnk.label) return;
      const pill = createEl('div', `viz-link-label${idx === activeStep.linkIdx ? ' active' : ''}`, lnk.label);
      pill.style.left = `${(a.x + b.x) / 2}%`;
      pill.style.top = `${(a.y + b.y) / 2}%`;
      stage.appendChild(pill);
    });

    // Isometric Node Cards
    const activeSet = new Set(activeStep.active || []);
    for (const node of viz.nodes || []) {
      const isAct = activeSet.has(node.id);
      const wrap = createEl('div', `viz-iso-node${isAct ? ' active' : ''}`);
      wrap.style.left = `${node.x}%`;
      wrap.style.top = `${node.y}%`;

      if (node.pill) {
        wrap.appendChild(createEl('div', `viz-node-pill tone-${node.tone || 'amber'}`, node.pill));
      }

      const body = createEl('div', 'viz-node-art');
      body.innerHTML = getIsoNodeSvg(node.kind, node.tone);
      wrap.appendChild(body);

      const cap = createEl('div', 'viz-node-cap');
      cap.append(
        createEl('strong', '', node.title),
        createEl('span', '', node.sub || '')
      );
      wrap.appendChild(cap);
      stage.appendChild(wrap);
    }

    panel.appendChild(stage);
  }

  function renderWorkbenchVisualizer() {
    const panel = $('workbenchVisualizer');
    if (!panel) return;

    const showViz = state.routeMode === 'track' && state.activeView === 'workspace' && (state.track === 'sql' || state.track === 'systemdesign');
    panel.hidden = !showViz;
    panel.classList.toggle('is-collapsed', vizCollapsed);
    if (!showViz) {
      stopVizTimer();
      return;
    }

    panel.innerHTML = '';
    const q = state.mode === 'question' ? getActiveQuestion() : {
      title: `${TRACK_META[state.track]?.name || ''} Scratchpad`,
      visual: null
    };
    if (state.track === 'sql') {
      renderSqlVisualizer(panel, q);
    } else {
      renderSystemDesignVisualizer(panel, q);
    }
  }

  function renderAllQuestionChrome() {
    renderCurriculumTree();
    renderStageHeader();
    renderRightQuestionPanel();
    renderModuleStepper();
    renderQuestionsDirectory();
    renderWorkbenchVisualizer();
  }

  // =========================================================================
  // Views: Practice Workspace, 50 Questions Directory, Cheatsheets
  // =========================================================================
  function setView(viewName) {
    state.activeView = viewName;
    localStorage.setItem(STORAGE.view, viewName);
    if (isInitialized) {
      trackEvent('switch_view', { view_name: viewName });
    }

    document.querySelectorAll('.nav-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    document.querySelectorAll('.stage-view').forEach(sec => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });

    renderStageHeader();
    renderModuleStepper();

    const activeSection = $(`view-${viewName}`);
    if (activeSection) fx.enterUp(activeSection, 0, 6);
    if (viewName === 'questions') {
      const cards = document.querySelectorAll('#questionsGrid .q-grid-card');
      if (cards.length) fx.enterUp([...cards].slice(0, 18), 16, 8);
    } else if (viewName === 'cheatsheets') {
      const cards = document.querySelectorAll('#cheatsheetsGrid .cheat-card');
      if (cards.length) fx.enterUp(cards, 28, 8);
    } else if (viewName === 'quiz') {
      fx.enterUp($('quizCard'), 0, 8);
    }
  }

  function renderQuestionsDirectory() {
    const grid = $('questionsGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const qTerm = state.dirSearch.trim().toLowerCase();
    const filtered = DATA.questions.filter(q => {
      const solved = state.solvedSet.has(q.id);
      if (state.dirDiff === 'solved' && !solved) return false;
      if (state.dirDiff === 'unsolved' && solved) return false;
      if (['Easy', 'Medium', 'Hard'].includes(state.dirDiff) && q.difficulty !== state.dirDiff) return false;
      if (qTerm) {
        const hay = `${q.num} ${q.title} ${q.prompt} ${q.concepts.join(' ')}`.toLowerCase();
        if (!hay.includes(qTerm)) return false;
      }
      return true;
    });

    for (const q of filtered) {
      const solved = state.solvedSet.has(q.id);
      const isActive = state.mode === 'question' && q.id === state.activeQuestionId;
      const card = createEl('button', `q-grid-card${isActive ? ' active' : ''}`);
      card.type = 'button';

      const top = createEl('div', 'q-grid-top');
      top.append(
        createEl('span', 'q-grid-num', `Q${String(q.num).padStart(2, '0')}`),
        createEl('span', `diff-badge diff-${q.difficulty}`, t(`diff_${q.difficulty}`))
      );

      const foot = createEl('div', 'q-grid-foot');
      foot.append(
        createEl('span', '', q.concepts[0] || ''),
        createEl('span', solved ? 'solved-pill' : '', solved ? t('status_solved_pill') : t('status_unsolved_pill'))
      );

      card.append(
        top,
        createEl('div', 'q-grid-title', q.title),
        createEl('div', 'q-grid-desc', q.prompt),
        foot
      );
      card.addEventListener('click', () => selectQuestion(q.id, true));
      grid.appendChild(card);
    }
  }

  function renderCheatsheets() {
    const grid = $('cheatsheetsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    for (const sheet of DATA.cheatsheets) {
      const card = createEl('div', 'cheat-card');
      const pre = document.createElement('pre');
      const code = document.createElement('code');
      code.innerHTML = highlightCode(sheet.code, state.track);
      pre.appendChild(code);
      card.append(
        createEl('h3', '', sheet.title),
        createEl('p', 'cheat-note', sheet.note),
        pre
      );
      grid.appendChild(card);
    }
  }

  // =========================================================================
  // Quiz Engine
  // =========================================================================
  function getFilteredQuizzes() {
    const all = DATA.quizzes || [];
    if (state.quizTopic === 'all') return all;
    return all.filter(q => q.topic === state.quizTopic);
  }

  function computeQuizStats() {
    const all = DATA.quizzes || [];
    let answered = 0;
    let correct = 0;
    let streak = 0;
    for (const q of all) {
      const picked = state.quizAnswers[q.id];
      if (typeof picked === 'number') {
        answered++;
        if (picked === q.answer) {
          correct++;
          streak++;
        } else {
          streak = 0;
        }
      }
    }
    return { total: all.length, answered, correct, streak };
  }

  function renderQuizTopicTabs() {
    const box = $('quizTopicTabs');
    if (!box) return;
    box.innerHTML = '';
    const allQuizzes = DATA.quizzes || [];
    const topics = ['all', ...new Set(allQuizzes.map(q => q.topic))];

    for (const topic of topics) {
      const btn = createEl(
        'button',
        `filter-tab${state.quizTopic === topic ? ' active' : ''}`,
        topic === 'all' ? `All (${allQuizzes.length})` : topic
      );
      btn.type = 'button';
      btn.dataset.topic = topic;
      btn.addEventListener('click', () => {
        state.quizTopic = topic;
        state.quizIndex = 0;
        renderQuizTopicTabs();
        renderQuiz();
      });
      box.appendChild(btn);
    }
  }

  function renderQuiz(justAnsweredOutcome = null) {
    const list = getFilteredQuizzes();
    if (list.length === 0) return;
    if (state.quizIndex >= list.length) state.quizIndex = 0;
    if (state.quizIndex < 0) state.quizIndex = 0;

    const q = list[state.quizIndex];
    const picked = state.quizAnswers[q.id];
    const isAnswered = typeof picked === 'number';
    const letters = ['A', 'B', 'C', 'D'];

    $('quizTopicBadge').textContent = state.quizTopic === 'all' ? t('quiz_all_topics') : state.quizTopic;
    $('quizProgressLabel').textContent = t('quiz_progress', { n: state.quizIndex + 1, total: list.length });
    $('quizQNum').textContent = `QUIZ ${String(state.quizIndex + 1).padStart(2, '0')}`;
    $('quizQTopic').textContent = q.topic;
    $('quizQuestionText').textContent = q.question;

    const codeWrap = $('quizCodeBlock');
    if (q.code) {
      codeWrap.hidden = false;
      $('quizCodeContent').innerHTML = highlightCode(q.code, state.track);
    } else {
      codeWrap.hidden = true;
    }

    const optsBox = $('quizOptions');
    optsBox.innerHTML = '';
    q.options.forEach((optText, idx) => {
      let cls = 'quiz-option-btn';
      if (isAnswered) {
        if (idx === q.answer) cls += ' correct';
        else if (idx === picked) cls += ' wrong';
        else cls += ' dimmed';
      }
      const btn = createEl('button', cls);
      btn.type = 'button';
      btn.disabled = isAnswered;
      btn.append(
        createEl('span', 'quiz-opt-letter', letters[idx] || String(idx + 1)),
        createEl('span', '', optText)
      );
      btn.addEventListener('click', () => {
        state.quizAnswers[q.id] = idx;
        try {
          localStorage.setItem(getTrackStorageKey(STORAGE.quizAnswers, state.track), JSON.stringify(state.quizAnswers));
        } catch (_) {}
        trackEvent('answer_quiz', { track: state.track, quiz_id: q.id, correct: idx === q.answer });
        renderQuiz(idx === q.answer ? 'correct' : 'wrong');
      });
      optsBox.appendChild(btn);
    });

    const expBox = $('quizExplanation');
    if (isAnswered) {
      expBox.hidden = false;
      const isRight = picked === q.answer;
      $('quizExpTitle').textContent = isRight ? t('quiz_correct_why') : t('quiz_wrong_why');
      $('quizExpBody').textContent = q.explanation;
      if (justAnsweredOutcome === 'correct') {
        const rightBtn = optsBox.querySelector('.quiz-option-btn.correct');
        if (rightBtn) fx.pop(rightBtn, 0.96);
        fx.enterUp(expBox, 0, 6);
      } else if (justAnsweredOutcome === 'wrong') {
        const wrongBtn = optsBox.querySelector('.quiz-option-btn.wrong');
        if (wrongBtn) fx.shake(wrongBtn);
        fx.enterUp(expBox, 0, 6);
      }
    } else {
      expBox.hidden = true;
    }

    // Footer dots
    const strip = $('quizDotsStrip');
    strip.innerHTML = '';
    list.forEach((item, idx) => {
      const ans = state.quizAnswers[item.id];
      let cls = 'quiz-dot';
      if (idx === state.quizIndex) cls += ' active';
      else if (typeof ans === 'number') cls += (ans === item.answer ? ' q-correct' : ' q-wrong');
      const dot = createEl('button', cls, String(idx + 1));
      dot.type = 'button';
      dot.addEventListener('click', () => {
        state.quizIndex = idx;
        renderQuiz();
      });
      strip.appendChild(dot);
    });

    $('quizPrevBtn').disabled = state.quizIndex <= 0;
    $('quizNextBtn').disabled = state.quizIndex >= list.length - 1;

    // Header stats
    const qs = computeQuizStats();
    $('quizScoreText').textContent = `${qs.correct} / ${qs.total}`;
    const scoreWrap = $('quizScoreWrap');
    scoreWrap.className = 'inline-stat' + (qs.answered > 0 ? (qs.correct === qs.answered ? ' has-pass' : '') : '');
    $('quizAccuracyText').textContent = qs.answered > 0 ? `${Math.round((qs.correct / qs.answered) * 100)}%` : '—';
    $('quizStreakText').textContent = String(qs.streak);
  }

  // =========================================================================
  // Quick Search Modal (Ctrl + K)
  // =========================================================================
  function openSearchModal() {
    const modal = $('searchModal');
    const input = $('modalSearchInput');
    modal.hidden = false;
    input.value = '';
    renderModalSearchResults('');
    fx.modalIn(modal.querySelector('.search-modal'));
    setTimeout(() => input.focus(), 10);
  }

  function closeSearchModal() {
    $('searchModal').hidden = true;
  }

  function renderModalSearchResults(term) {
    const box = $('modalSearchResults');
    const query = term.trim().toLowerCase();
    box.innerHTML = '';

    const matchedQs = DATA.questions.filter(q =>
      !query || `${q.num} ${q.title} ${q.concepts.join(' ')}`.toLowerCase().includes(query)
    ).slice(0, 14);

    for (const q of matchedQs) {
      const btn = createEl('button', 'search-result-item');
      btn.type = 'button';
      const titleWrap = document.createElement('span');
      const numStrong = createEl('strong', '', `Q${String(q.num).padStart(2, '0')}. `);
      titleWrap.append(numStrong, document.createTextNode(q.title));
      btn.append(titleWrap, createEl('span', `diff-badge diff-${q.difficulty}`, t(`diff_${q.difficulty}`)));
      btn.addEventListener('click', () => {
        closeSearchModal();
        selectQuestion(q.id, true);
      });
      box.appendChild(btn);
    }

    if (matchedQs.length === 0) {
      box.appendChild(createEl('div', 'search-result-item', t('search_no_results')));
    }
  }

  // =========================================================================
  // Theme & Event Binding
  // =========================================================================
  function applyLanguage(langCode) {
    if (!I18N.strings[langCode]) langCode = 'en';
    state.lang = langCode;
    localStorage.setItem(STORAGE.lang, langCode);

    const langObj = I18N.languages.find(l => l.code === langCode) || I18N.languages[0];
    $('activeLangCode').textContent = langObj.short;
    document.documentElement.lang = langCode;
    document.documentElement.dir = langObj.rtl ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });

    // Nav tabs
    const navMap = { workspace: 'nav_practice', questions: 'nav_all50', quiz: 'nav_quiz', cheatsheets: 'nav_cheatsheets' };
    document.querySelectorAll('.nav-pill').forEach(btn => {
      const span = btn.querySelector('span');
      if (span && navMap[btn.dataset.view]) {
        if (btn.dataset.view === 'questions' && state.track !== 'js') {
          span.textContent = `All ${DATA.questions.length}`;
        } else {
          span.textContent = t(navMap[btn.dataset.view]);
        }
      }
    });

    const meta = TRACK_META[state.track] || TRACK_META.js;

    // Sidebar & scratchpad
    const sbTitle = document.querySelector('.sidebar-title');
    if (sbTitle) sbTitle.textContent = state.track === 'js' ? t('curriculum_title') : meta.curriculumLabel;
    $('totalQuestionsCount').textContent = t('problems_count', { n: DATA.questions.length });
    const spText = document.querySelector('.scratchpad-text');
    if (spText) spText.textContent = t('scratchpad_title');
    const spTag = document.querySelector('.scratchpad-tag');
    if (spTag) spTag.textContent = t('scratchpad_tag');
    const progLabel = document.querySelector('.progress-label');
    if (progLabel) progLabel.textContent = t('progress_label');

    // Action bar buttons
    const resetBtn = $('resetCodeBtn');
    if (resetBtn) {
      resetBtn.title = t('btn_reset');
      resetBtn.setAttribute('aria-label', t('btn_reset'));
    }
    const clearBtn = $('clearConsoleBtn');
    if (clearBtn) {
      clearBtn.title = t('btn_clear');
      clearBtn.setAttribute('aria-label', t('btn_clear'));
    }
    const runSpan = $('runCodeBtn')?.querySelector('span');
    if (runSpan) runSpan.textContent = t('btn_run');
    $('copyCodeBtn').textContent = t('btn_copy');
    const treeToggleBtn = $('toggleTreeExpandBtn');
    if (treeToggleBtn) {
      const lbl = state.treesExpanded ? t('btn_collapse') : t('btn_expand');
      treeToggleBtn.title = lbl;
      treeToggleBtn.setAttribute('aria-label', lbl);
    }

    const dockLbl = document.querySelector('.dock-label');
    if (dockLbl) dockLbl.textContent = t('quick_insert');

    // Right sidebar & inputs
    const exLbl = document.querySelector('.example-label');
    if (exLbl) exLbl.textContent = t('example_label');
    const kiTitle = document.querySelector('.key-idea-title-wrap span');
    if (kiTitle) kiTitle.textContent = t('key_idea');
    const notesLbl = document.querySelector('.notes-head .learn-header');
    if (notesLbl) notesLbl.textContent = t('my_notes');
    const conceptsLbl = document.querySelector('.learn-card .learn-header');
    if (conceptsLbl) conceptsLbl.textContent = t('concepts_label');
    $('questionNotesInput').placeholder = t('notes_placeholder');
    $('modalSearchInput').placeholder = t('search_modal_placeholder');
    $('directorySearchInput').placeholder = t('dir_filter_placeholder');

    const designedSub = document.querySelector('.creator-sub');
    if (designedSub) designedSub.textContent = t('designed_by');

    // Directory & Cheatsheets titles
    const qViewTitle = document.querySelector('#view-questions .stage-title');
    const qViewSub = document.querySelector('#view-questions .stage-subtitle');
    if (qViewTitle) qViewTitle.textContent = state.track === 'js' ? t('dir_title') : meta.dirTitle;
    if (qViewSub) qViewSub.textContent = state.track === 'js' ? t('dir_sub') : meta.dirSub;
    const cViewTitle = document.querySelector('#view-cheatsheets .stage-title');
    const cViewSub = document.querySelector('#view-cheatsheets .stage-subtitle');
    if (cViewTitle) cViewTitle.textContent = state.track === 'js' ? t('cheats_title') : meta.cheatsTitle;
    if (cViewSub) cViewSub.textContent = state.track === 'js' ? t('cheats_sub') : meta.cheatsSub;

    // Difficulty filter tabs
    document.querySelectorAll('#difficultyFilterTabs .filter-tab').forEach(btn => {
      if (btn.dataset.diff === 'all') {
        btn.textContent = state.track === 'js' ? t('diff_all') : `All ${DATA.questions.length}`;
        return;
      }
      const k = `diff_${btn.dataset.diff}`;
      if (I18N.strings.en[k]) btn.textContent = t(k);
    });

    // Quiz static text
    const qzTitle = document.querySelector('#view-quiz .stage-title');
    if (qzTitle) qzTitle.textContent = state.track === 'js' ? t('quiz_title') : meta.quizTitle;
    $('quizResetBtn').textContent = t('quiz_reset');
    $('quizPrevBtn').textContent = t('quiz_prev');
    $('quizNextBtn').textContent = t('btn_next');

    renderLanguageMenu();
    renderAllQuestionChrome();
    renderQuiz();
    renderStream();
    updateMetrics();
    loadNotesForCurrent();
    syncVideoPlayerState();
  }

  function renderLanguageMenu() {
    const menu = $('langMenu');
    if (!menu) return;
    menu.innerHTML = '';

    const header = createEl('div', 'lang-menu-header', 'LANGUAGE');
    const grid = createEl('div', 'lang-grid');

    for (const lang of I18N.languages) {
      const isAct = lang.code === state.lang;
      const btn = createEl('button', `lang-option${isAct ? ' active' : ''}`);
      btn.type = 'button';
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');

      const badge = createEl('span', 'lang-badge');
      if (isAct) {
        badge.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
      } else {
        badge.textContent = lang.short;
      }

      const meta = createEl('span', 'lang-meta');
      meta.append(
        createEl('span', 'lang-native', lang.native || lang.label),
        createEl('span', 'lang-english', lang.english || lang.label)
      );

      btn.append(badge, meta);
      btn.addEventListener('click', () => {
        closeLangMenu();
        applyLanguage(lang.code);
        showToast(lang.label);
        trackEvent('change_language', { language: lang.code });
      });
      grid.appendChild(btn);
    }

    menu.append(header, grid);
  }

  function closeLangMenu() {
    const dd = $('langDropdown');
    const menu = $('langMenu');
    const btn = $('langTriggerBtn');
    if (!dd || !menu || !btn) return;
    dd.classList.remove('open');
    menu.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
  }

  // =========================================================================
  // Floating Minimizable & Draggable YouTube Player
  // =========================================================================
  function syncVideoPlayerState() {
    const wrap = $('floatingVideoWrap');
    const frame = $('youtubePlayerFrame');
    if (!wrap || !frame) return;

    const video = getTrackVideoMeta();
    const titleEl = $('floatingVideoTitle');
    const pillEl = $('videoMiniText');
    const captionEl = $('videoCaption');
    const linkHead = $('videoExtLinkHead');
    const linkFoot = $('videoExtLinkFoot');
    const topBtn = $('openVideoTopBtn');
    const restoreBtn = $('videoRestoreBtn');

    if (titleEl) titleEl.textContent = video.title;
    if (pillEl) pillEl.textContent = video.pill;
    if (captionEl) captionEl.textContent = video.caption;
    if (linkHead) linkHead.setAttribute('href', video.watchUrl);
    if (linkFoot) linkFoot.setAttribute('href', video.watchUrl);
    if (topBtn) topBtn.setAttribute('title', `Watch ${video.title}`);
    if (restoreBtn) restoreBtn.setAttribute('title', `Open ${video.title}`);
    frame.setAttribute('title', video.title);

    wrap.classList.toggle('minimized', state.videoState === 'minimized');
    wrap.classList.toggle('closed', state.videoState === 'closed');

    if (state.videoState === 'open') {
      if (frame.getAttribute('src') !== video.embedUrl) {
        frame.setAttribute('src', video.embedUrl);
      }
      fx.modalIn($('floatingVideoCard'));
    } else if (state.videoState === 'closed') {
      frame.setAttribute('src', '');
    } else {
      const currentSrc = frame.getAttribute('src');
      if (currentSrc && currentSrc !== video.embedUrl) {
        frame.setAttribute('src', '');
      }
    }
  }

  function setVideoState(nextState) {
    state.videoState = nextState;
    localStorage.setItem(STORAGE.videoState, nextState);
    syncVideoPlayerState();
  }

  function setupVideoDrag() {
    const wrap = $('floatingVideoWrap');
    const handle = $('floatingVideoDragHandle');
    if (!wrap || !handle) return;

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let startLeft = 0;
    let startTop = 0;

    handle.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a')) return;
      dragging = true;
      const rect = wrap.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      startLeft = rect.left;
      startTop = rect.top;
      wrap.style.right = 'auto';
      wrap.style.bottom = 'auto';
      wrap.style.left = `${startLeft}px`;
      wrap.style.top = `${startTop}px`;
      handle.setPointerCapture(e.pointerId);
    });

    handle.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const maxL = Math.max(8, window.innerWidth - wrap.offsetWidth - 8);
      const maxT = Math.max(8, window.innerHeight - wrap.offsetHeight - 8);
      wrap.style.left = `${Math.min(maxL, Math.max(8, startLeft + dx))}px`;
      wrap.style.top = `${Math.min(maxT, Math.max(8, startTop + dy))}px`;
    });

    handle.addEventListener('pointerup', () => {
      dragging = false;
    });
  }

  const THEME_SUN_SVG =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';

  const THEME_MOON_SVG =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

  function applyTheme(theme) {
    state.theme = theme;
    localStorage.setItem(STORAGE.theme, theme);
    document.documentElement.setAttribute('data-theme', theme);
    const btn = $('themeToggleBtn');
    if (btn) {
      const isLight = theme === 'light';
      btn.innerHTML = isLight ? THEME_MOON_SVG : THEME_SUN_SVG;
      btn.title = isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme';
      btn.setAttribute('aria-label', btn.title);
    }
  }

  function applyLayoutPrefs() {
    $('workspaceRoot').classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
    $('workbenchSplit').classList.toggle('stacked', state.stackedLayout);
  }

  function closeTrackMenu() {
    const dd = $('trackDropdown');
    const menu = $('trackMenu');
    const btn = $('trackTriggerBtn');
    if (!dd || !menu || !btn) return;
    dd.classList.remove('open');
    menu.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
  }

  function getSolvedCountForTrack(trackId) {
    const arr = safeLoadJson(getTrackStorageKey(STORAGE.solved, trackId), []);
    return Array.isArray(arr) ? arr.length : 0;
  }

  function renderLandingPage() {
    const grid = $('landingTracksGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const trackOrder = ['js', 'nodejs', 'typescript', 'dsa', 'python', 'sql', 'systemdesign'];
    let sumProblems = 0;
    let sumQuizzes = 0;
    let sumSolved = 0;

    for (const id of trackOrder) {
      const meta = TRACK_META[id];
      const ds = TRACK_REGISTRY[id] || { questions: [], quizzes: [] };
      const totalQ = (ds.questions || []).length;
      const totalQz = (ds.quizzes || []).length;
      const solvedQ = getSolvedCountForTrack(id);
      const pct = totalQ ? Math.round((solvedQ / totalQ) * 100) : 0;

      sumProblems += totalQ;
      sumQuizzes += totalQz;
      sumSolved += solvedQ;

      const card = createEl('button', 'track-card');
      card.type = 'button';

      const top = createEl('div', 'track-card-top');
      const brand = createEl('div', 'track-card-brand');
      const iconBox = createEl('span', 'track-card-icon');
      iconBox.innerHTML = meta.iconSvg;
      brand.append(iconBox, createEl('span', 'track-card-title', meta.name));
      top.append(brand, createEl('span', 'track-card-route', meta.route));

      const desc = createEl('p', 'track-card-desc', meta.desc);

      const topicsWrap = createEl('div', 'track-card-topics');
      for (const topic of meta.topics) {
        topicsWrap.appendChild(createEl('span', 'track-topic-pill', topic));
      }

      const foot = createEl('div', 'track-card-foot');
      const prog = createEl('div', 'track-card-prog');
      const progMeta = createEl('div', 'track-card-prog-meta');
      progMeta.append(
        createEl('span', '', `${totalQ} problems · ${totalQz} quiz`),
        createEl('span', '', `${solvedQ}/${totalQ} solved`)
      );
      const bar = createEl('div', 'track-card-bar');
      const fill = createEl('div', 'track-card-bar-fill');
      fill.style.width = `${pct}%`;
      bar.appendChild(fill);
      prog.append(progMeta, bar);

      foot.append(prog, createEl('span', 'track-card-launch', 'Open Track →'));
      card.append(top, desc, topicsWrap, foot);
      card.addEventListener('click', () => navigateTo(id, true));
      grid.appendChild(card);
    }

    if ($('landTotalProblems')) $('landTotalProblems').textContent = String(sumProblems);
    if ($('landTotalQuizzes')) $('landTotalQuizzes').textContent = String(sumQuizzes);
    if ($('landTotalSolved')) $('landTotalSolved').textContent = String(sumSolved);
    if ($('posterVolCount')) $('posterVolCount').textContent = `${sumProblems} CHALLENGES`;
    if ($('landHeroQuizzesMeta')) $('landHeroQuizzesMeta').textContent = `${sumQuizzes} QUIZZES · 17 LANGUAGES`;
  }

  function updateTrackChrome() {
    const isHome = state.routeMode === 'home';
    const shell = $('appShell');
    if (shell) shell.setAttribute('data-route-mode', state.routeMode);
    document.body.classList.toggle('route-home', isHome);

    const meta = TRACK_META[state.track] || TRACK_META.js;
    if ($('activeTrackLabel')) {
      $('activeTrackLabel').textContent = isHome ? 'Explore Tracks' : meta.name;
    }
    if ($('activeTrackIcon')) {
      $('activeTrackIcon').innerHTML = isHome
        ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>'
        : meta.iconSvg;
    }

    document.querySelectorAll('#trackMenu .track-option[data-track]').forEach(btn => {
      const target = btn.dataset.track;
      const isSelected = isHome ? target === 'home' : target === state.track;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    if (isHome) {
      document.title = 'Funda | Interactive Coding Practice (JS, Node.js, TypeScript & DSA)';
    } else {
      document.title = `Funda | ${meta.name} Practice`;
    }

    const dsaWrap = $('dsaLangWrap');
    const dsaSelect = $('dsaLangSelect');
    if (dsaWrap) dsaWrap.hidden = isHome || state.track !== 'dsa';
    if (dsaSelect) dsaSelect.value = state.dsaLang;
  }

  function pushUrlForRoute(routeTarget) {
    const meta = TRACK_META[routeTarget];
    const targetPath = routeTarget === 'home' ? '/' : (meta ? meta.route : '/');
    if (shouldUseHashRouting()) {
      const targetHash = targetPath === '/' ? '#/' : '#' + targetPath;
      if (window.location.hash !== targetHash) {
        window.history.pushState({ route: routeTarget }, '', targetHash);
      }
      return;
    }
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ route: routeTarget }, '', targetPath);
    }
  }

  function navigateTo(routeTarget, pushHistory = true) {
    closeTrackMenu();
    closeLangMenu();

    if (routeTarget === 'home') {
      state.routeMode = 'home';
      if (pushHistory) pushUrlForRoute('home');
      renderLandingPage();
      updateTrackChrome();
      fx.enterUp($('landingView'), 0, 8);
      trackEvent('view_landing');
      return;
    }

    const trackId = TRACK_REGISTRY[routeTarget] ? routeTarget : 'js';
    state.routeMode = 'track';
    lastSqlRun = null;
    vizStepIdx = 0;
    stopVizTimer();
    hydrateTrackState(trackId);
    if (pushHistory) pushUrlForRoute(trackId);

    updateTrackChrome();
    renderQuizTopicTabs();
    renderCheatsheets();
    applyLanguage(state.lang);
    syncVideoPlayerState();
    setView('workspace');
    loadEditorForCurrent();

    if (state.mode === 'scratchpad') {
      runCurrentCode();
    } else {
      clearOutput(false);
    }
    trackEvent('switch_track', { track: trackId });
  }

  function bindEvents() {
    document.querySelectorAll('.nav-pill').forEach(btn => {
      btn.addEventListener('click', () => setView(btn.dataset.view));
    });

    $('brandHomeBtn').addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo('home', true);
    });

    $('landingStartJsBtn')?.addEventListener('click', () => navigateTo('js', true));
    $('posterScrollExploreBtn')?.addEventListener('click', () => {
      $('landingExploreSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    document.querySelectorAll('.poster-index-item').forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        document.querySelectorAll('.poster-index-item').forEach(b => b.classList.toggle('active', b === btn));
      });
    });
    document.querySelectorAll('[data-launch-track]').forEach(btn => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.launchTrack, true));
    });

    document.querySelectorAll('#trackMenu .track-option[data-track]').forEach(btn => {
      btn.addEventListener('click', () => {
        navigateTo(btn.dataset.track, true);
      });
    });

    // Track / Language Dropdown
    $('trackTriggerBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const dd = $('trackDropdown');
      const menu = $('trackMenu');
      const isOpen = !menu.hidden;
      if (isOpen) {
        closeTrackMenu();
      } else {
        dd.classList.add('open');
        menu.hidden = false;
        $('trackTriggerBtn').setAttribute('aria-expanded', 'true');
        fx.modalIn(menu);
      }
    });

    // Language Dropdown
    $('langTriggerBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const dd = $('langDropdown');
      const menu = $('langMenu');
      const isOpen = !menu.hidden;
      if (isOpen) {
        closeLangMenu();
      } else {
        closeTrackMenu();
        dd.classList.add('open');
        menu.hidden = false;
        $('langTriggerBtn').setAttribute('aria-expanded', 'true');
        fx.modalIn(menu);
      }
    });

    // Floating Video Player Controls
    $('openVideoTopBtn').addEventListener('click', () => {
      setVideoState(state.videoState === 'open' ? 'minimized' : 'open');
    });
    $('videoRestoreBtn').addEventListener('click', () => setVideoState('open'));
    $('videoMinimizeBtn').addEventListener('click', () => setVideoState('minimized'));
    $('videoCloseBtn').addEventListener('click', () => setVideoState('closed'));
    $('videoSizeBtn').addEventListener('click', () => {
      $('floatingVideoWrap').classList.toggle('expanded-size');
    });

    document.addEventListener('click', (e) => {
      const dd = $('trackDropdown');
      if (dd && !dd.contains(e.target)) closeTrackMenu();
      const ldd = $('langDropdown');
      if (ldd && !ldd.contains(e.target)) closeLangMenu();
    });

    $('toggleSidebarBtn').addEventListener('click', () => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      localStorage.setItem(STORAGE.sidebarCollapsed, String(state.sidebarCollapsed));
      applyLayoutPrefs();
    });

    $('layoutToggleBtn').addEventListener('click', () => {
      state.stackedLayout = !state.stackedLayout;
      localStorage.setItem(STORAGE.stackedLayout, String(state.stackedLayout));
      applyLayoutPrefs();
      showToast(state.stackedLayout ? 'Stacked layout' : 'Side-by-side layout');
    });

    $('copyCodeBtn').addEventListener('click', () => {
      navigator.clipboard?.writeText($('codeEditor').value).then(() => showToast('Code copied'));
    });

    $('dsaLangSelect')?.addEventListener('change', (e) => {
      const nextLang = e.target.value;
      if (!DSA_LANGS[nextLang]) return;
      state.dsaLang = nextLang;
      localStorage.setItem(STORAGE.dsaLang, nextLang);
      loadEditorForCurrent();
      clearOutput(false);
      showToast(`DSA language: ${DSA_LANGS[nextLang].label}`);
    });

    document.querySelectorAll('.snippet-chip[data-snippet]').forEach(btn => {
      btn.addEventListener('click', () => insertSnippetAtCursor(btn.dataset.snippet));
    });

    $('questionNotesInput').addEventListener('input', saveCurrentNotes);

    $('quizPrevBtn').addEventListener('click', () => {
      if (state.quizIndex > 0) {
        state.quizIndex--;
        renderQuiz();
      }
    });

    $('quizNextBtn').addEventListener('click', () => {
      const list = getFilteredQuizzes();
      if (state.quizIndex < list.length - 1) {
        state.quizIndex++;
        renderQuiz();
      }
    });

    $('quizResetBtn').addEventListener('click', () => {
      state.quizAnswers = {};
      state.quizIndex = 0;
      localStorage.setItem(getTrackStorageKey(STORAGE.quizAnswers, state.track), '{}');
      renderQuiz();
      showToast('Quiz reset');
    });

    $('openScratchpadBtn').addEventListener('click', openScratchpad);
    $('runCodeBtn').addEventListener('click', runCurrentCode);

    $('resetCodeBtn').addEventListener('click', () => {
      const def = getDefaultCodeForCurrent();
      $('codeEditor').value = def;
      delete state.codeMap[getCurrentCodeKey()];
      localStorage.setItem(getTrackStorageKey(STORAGE.codeMap, state.track), JSON.stringify(state.codeMap));
      updateLineGutter();
      updateCodeHighlight();
      updateCursorPosition();
      clearOutput(false);
      showToast('Editor reset to starter code');
    });

    $('clearConsoleBtn').addEventListener('click', () => clearOutput(true));

    document.querySelectorAll('.filter-tab[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        document.querySelectorAll('.filter-tab[data-filter]').forEach(b => b.classList.toggle('active', b === btn));
        renderStream();
      });
    });

    document.querySelectorAll('#difficultyFilterTabs .filter-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        state.dirDiff = btn.dataset.diff;
        document.querySelectorAll('#difficultyFilterTabs .filter-tab').forEach(b => b.classList.toggle('active', b === btn));
        renderQuestionsDirectory();
      });
    });

    $('directorySearchInput').addEventListener('input', (e) => {
      state.dirSearch = e.target.value;
      renderQuestionsDirectory();
    });

    $('toggleTreeExpandBtn')?.addEventListener('click', () => {
      state.treesExpanded = !state.treesExpanded;
      document.querySelectorAll('#outputStream details.tree-val').forEach(d => {
        d.open = state.treesExpanded;
      });
      const btn = $('toggleTreeExpandBtn');
      if (btn) {
        btn.classList.toggle('is-expanded', state.treesExpanded);
        btn.setAttribute('aria-expanded', String(state.treesExpanded));
        const lbl = state.treesExpanded ? t('btn_collapse') : t('btn_expand');
        btn.title = lbl;
        btn.setAttribute('aria-label', lbl);
      }
    });

    $('themeToggleBtn').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    $('toggleHintBtn').addEventListener('click', () => {
      state.hintHidden = !state.hintHidden;
      localStorage.setItem(STORAGE.hintHidden, String(state.hintHidden));
      renderRightQuestionPanel();
    });

    $('keyIdeaBox').addEventListener('click', (e) => {
      if (state.hintHidden && e.target !== $('toggleHintBtn')) {
        state.hintHidden = false;
        localStorage.setItem(STORAGE.hintHidden, 'false');
        renderRightQuestionPanel();
      }
    });

    $('markSolvedBtn').addEventListener('click', () => {
      if (state.mode !== 'question') return;
      const q = getActiveQuestion();
      if (q) toggleSolved(q.id);
    });

    $('prevQuestionBtn').addEventListener('click', () => {
      const idx = DATA.questions.findIndex(q => q.id === state.activeQuestionId);
      if (idx > 0) selectQuestion(DATA.questions[idx - 1].id, true);
    });

    $('nextQuestionBtn').addEventListener('click', () => {
      if (state.mode === 'scratchpad') {
        selectQuestion(DATA.questions[0].id, true);
        return;
      }
      const idx = DATA.questions.findIndex(q => q.id === state.activeQuestionId);
      if (idx >= 0 && idx < DATA.questions.length - 1) {
        selectQuestion(DATA.questions[idx + 1].id, true);
      }
    });

    $('openSearchBtn').addEventListener('click', openSearchModal);
    $('closeSearchEscBtn').addEventListener('click', closeSearchModal);
    $('modalSearchInput').addEventListener('input', (e) => renderModalSearchResults(e.target.value));
    $('searchModal').addEventListener('click', (e) => {
      if (e.target === $('searchModal')) closeSearchModal();
    });

    window.addEventListener('popstate', () => {
      navigateTo(resolveRouteFromLocation(), false);
    });

    window.addEventListener('hashchange', () => {
      if (shouldUseHashRouting()) {
        navigateTo(resolveRouteFromLocation(), false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        if (state.routeMode === 'home') return;
        e.preventDefault();
        openSearchModal();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        if (state.routeMode === 'home') return;
        e.preventDefault();
        $('toggleSidebarBtn').click();
        return;
      }
      if (e.key === 'Escape') {
        closeTrackMenu();
        closeLangMenu();
        if (!$('searchModal').hidden) closeSearchModal();
      }
    });
  }

  // =========================================================================
  // Initialization
  // =========================================================================
  applyTheme(state.theme);

  document.addEventListener('DOMContentLoaded', () => {
    applyLayoutPrefs();
    bindEvents();
    setupEditorBehavior();
    setupVideoDrag();
    syncVideoPlayerState();

    const route = resolveRouteFromLocation();
    pendingSpaRedirect = null;
    if (route === 'home') {
      state.routeMode = 'home';
      applyLanguage(state.lang);
      renderLandingPage();
      updateTrackChrome();
    } else {
      if (!shouldUseHashRouting() && window.location.pathname !== (TRACK_META[route]?.route || '/')) {
        window.history.replaceState({ route }, '', TRACK_META[route]?.route || '/');
      }
      navigateTo(route, false);
    }
    isInitialized = true;
  });
})();
