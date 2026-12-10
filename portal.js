(() => {
  'use strict';

  const DATA = window.JS_FUNDA_DATA || { scratchpadStarter: '', categories: [], questions: [], cheatsheets: [], quizzes: [] };
  const I18N = window.FUNDA_I18N || { languages: [{ code: 'en', short: 'EN', label: 'English' }], strings: { en: {} } };
  const YT_EMBED_URL = 'https://www.youtube.com/embed/W6NZfCO5SIk?rel=0&modestbranding=1';

  const STORAGE = {
    theme: 'jsfunda_theme',
    lang: 'funda_ui_lang',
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

  let isInitialized = false;

  const state = {
    theme: localStorage.getItem(STORAGE.theme) || 'dark',
    lang: localStorage.getItem(STORAGE.lang) || 'en',
    mode: localStorage.getItem(STORAGE.mode) || 'question', // 'question' | 'scratchpad'
    activeQuestionId: localStorage.getItem(STORAGE.activeQ) || (DATA.questions[0] && DATA.questions[0].id) || 'q1',
    solvedSet: new Set(safeLoadJson(STORAGE.solved, [])),
    codeMap: safeLoadJson(STORAGE.codeMap, {}),
    notesMap: safeLoadJson(STORAGE.notesMap, {}),
    quizAnswers: safeLoadJson(STORAGE.quizAnswers, {}),
    quizTopic: 'all',
    quizIndex: 0,
    activeView: localStorage.getItem(STORAGE.view) || 'workspace',
    filter: 'all',
    dirDiff: 'all',
    dirSearch: '',
    hintHidden: localStorage.getItem(STORAGE.hintHidden) === 'true',
    sidebarCollapsed: localStorage.getItem(STORAGE.sidebarCollapsed) === 'true',
    stackedLayout: localStorage.getItem(STORAGE.stackedLayout) === 'true',
    videoState: localStorage.getItem(STORAGE.videoState) || 'open', // 'open' | 'minimized' | 'closed'
    expandedCats: new Set()
  };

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
  function buildRunnerSrcdoc(runId, userCode) {
    const safeUserCode = String(userCode).replace(/<\/script/gi, '<\\/script');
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

    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><script>${runnerBridge}<\/script></head><body><script>${safeUserCode}
<\/script><script>window.__jsFundaDone && window.__jsFundaDone();<\/script></body></html>`;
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
        mode: state.mode,
        question_id: state.mode === 'question' ? state.activeQuestionId : 'scratchpad'
      });
    }
    runnerFrame = document.createElement('iframe');
    runnerFrame.setAttribute('sandbox', 'allow-scripts');
    runnerFrame.style.display = 'none';
    runnerFrame.srcdoc = buildRunnerSrcdoc(currentRunId, code);
    document.body.appendChild(runnerFrame);
    fx.pop($('runCodeBtn'), 0.94);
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
        localStorage.setItem(STORAGE.solved, JSON.stringify([...state.solvedSet]));
        renderCurriculumTree();
        renderRightQuestionPanel();
        renderModuleStepper();
        renderQuestionsDirectory();
        fx.pop($('markSolvedBtn'), 0.94);
        fx.pop($('topSolvedBadge'), 0.85);
        showToast(`Q${String(q.num).padStart(2, '0')} passed! Marked as solved ✓`);
        trackEvent('solve_question', {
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
    'function', 'const', 'let', 'var', 'class', 'extends', 'new', 'this', 'super',
    'true', 'false', 'null', 'undefined', 'NaN', 'Infinity', 'async', 'typeof',
    'instanceof', 'in', 'of', 'void', 'delete', 'static', 'get', 'set', 'debugger'
  ]);
  const KEYWORDS_CTRL = new Set([
    'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default',
    'break', 'continue', 'try', 'catch', 'finally', 'throw', 'await', 'yield',
    'import', 'export', 'from', 'as'
  ]);
  const BUILTINS = new Set([
    'console', 'Math', 'Array', 'Object', 'String', 'Number', 'Boolean', 'Map',
    'Set', 'WeakMap', 'WeakSet', 'Promise', 'Date', 'RegExp', 'Error', 'TypeError',
    'RangeError', 'JSON', 'Symbol', 'BigInt', 'parseInt', 'parseFloat', 'isNaN',
    'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'queueMicrotask',
    'window', 'document', 'test', 'show', 'section', 'assertEqual'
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

  // =========================================================================
  // Built-in Code Editor Helpers (Line Numbers, Highlighting, Tab, Indent)
  // =========================================================================
  function getCurrentCodeKey() {
    return state.mode === 'scratchpad' ? 'scratchpad' : state.activeQuestionId;
  }

  function getDefaultCodeForCurrent() {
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
    codeEl.innerHTML = highlightJS(val) + (val.endsWith('\n') ? '\n' : '');
    if (preEl) {
      preEl.scrollTop = editor.scrollTop;
      preEl.scrollLeft = editor.scrollLeft;
    }
  }

  function loadEditorForCurrent() {
    const key = getCurrentCodeKey();
    const saved = state.codeMap[key];
    const editor = $('codeEditor');
    editor.value = typeof saved === 'string' ? saved : getDefaultCodeForCurrent();
    $('editorFileLabel').textContent = state.mode === 'scratchpad'
      ? 'scratchpad.js'
      : `q${String(getActiveQuestion().num).padStart(2, '0')}-solution.js`;
    updateLineGutter();
    updateCodeHighlight();
    updateCursorPosition();
    loadNotesForCurrent();
  }

  function loadNotesForCurrent() {
    const notesEl = $('questionNotesInput');
    if (!notesEl) return;
    const key = getCurrentCodeKey();
    notesEl.value = state.notesMap[key] || '';
    $('notesSavedStatus').textContent = notesEl.value ? t('notes_saved_check') : t('notes_saved');
  }

  function saveCurrentNotes() {
    const notesEl = $('questionNotesInput');
    if (!notesEl) return;
    const key = getCurrentCodeKey();
    state.notesMap[key] = notesEl.value;
    try {
      localStorage.setItem(STORAGE.notesMap, JSON.stringify(state.notesMap));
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
      localStorage.setItem(STORAGE.codeMap, JSON.stringify(state.codeMap));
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
    localStorage.setItem(STORAGE.mode, 'question');
    localStorage.setItem(STORAGE.activeQ, q.id);

    if (switchToWorkspace) setView('workspace');
    renderAllQuestionChrome();
    loadEditorForCurrent();
    clearOutput(false);
    trackEvent('select_question', { question_id: q.id, category: q.categoryId });
  }

  function openScratchpad() {
    state.mode = 'scratchpad';
    localStorage.setItem(STORAGE.mode, 'scratchpad');
    setView('workspace');
    renderAllQuestionChrome();
    loadEditorForCurrent();
    runCurrentCode();
    trackEvent('open_scratchpad');
  }

  function toggleSolved(qId) {
    if (state.solvedSet.has(qId)) {
      state.solvedSet.delete(qId);
      showToast('Marked as unsolved');
    } else {
      state.solvedSet.add(qId);
      showToast('Marked as solved ✓');
      trackEvent('solve_question', { question_id: qId, method: 'manual' });
    }
    localStorage.setItem(STORAGE.solved, JSON.stringify([...state.solvedSet]));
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
    $('rightCategoryBadge').textContent = catName.toUpperCase();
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

  function renderAllQuestionChrome() {
    renderCurriculumTree();
    renderStageHeader();
    renderRightQuestionPanel();
    renderModuleStepper();
    renderQuestionsDirectory();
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
      code.innerHTML = highlightJS(sheet.code);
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
      $('quizCodeContent').innerHTML = highlightJS(q.code);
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
          localStorage.setItem(STORAGE.quizAnswers, JSON.stringify(state.quizAnswers));
        } catch (_) {}
        trackEvent('answer_quiz', { quiz_id: q.id, correct: idx === q.answer });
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
      if (span && navMap[btn.dataset.view]) span.textContent = t(navMap[btn.dataset.view]);
    });

    // Sidebar & scratchpad
    const sbTitle = document.querySelector('.sidebar-title');
    if (sbTitle) sbTitle.textContent = t('curriculum_title');
    $('totalQuestionsCount').textContent = t('problems_count', { n: DATA.questions.length });
    const spText = document.querySelector('.scratchpad-text');
    if (spText) spText.textContent = t('scratchpad_title');
    const spTag = document.querySelector('.scratchpad-tag');
    if (spTag) spTag.textContent = t('scratchpad_tag');
    const progLabel = document.querySelector('.progress-label');
    if (progLabel) progLabel.textContent = t('progress_label');

    // Action bar buttons
    const resetSpan = $('resetCodeBtn')?.querySelector('span');
    if (resetSpan) resetSpan.textContent = t('btn_reset');
    const clearSpan = $('clearConsoleBtn')?.querySelector('span');
    if (clearSpan) clearSpan.textContent = t('btn_clear');
    const runSpan = $('runCodeBtn')?.querySelector('span');
    if (runSpan) runSpan.textContent = t('btn_run');
    $('copyCodeBtn').textContent = t('btn_copy');
    $('expandAllBtn').textContent = t('btn_expand');
    $('collapseAllBtn').textContent = t('btn_collapse');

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
    if (qViewTitle) qViewTitle.textContent = t('dir_title');
    if (qViewSub) qViewSub.textContent = t('dir_sub');
    const cViewTitle = document.querySelector('#view-cheatsheets .stage-title');
    const cViewSub = document.querySelector('#view-cheatsheets .stage-subtitle');
    if (cViewTitle) cViewTitle.textContent = t('cheats_title');
    if (cViewSub) cViewSub.textContent = t('cheats_sub');

    // Difficulty filter tabs
    document.querySelectorAll('#difficultyFilterTabs .filter-tab').forEach(btn => {
      const k = `diff_${btn.dataset.diff}`;
      if (I18N.strings.en[k]) btn.textContent = t(k);
    });

    // Quiz static text
    const qzTitle = document.querySelector('#view-quiz .stage-title');
    if (qzTitle) qzTitle.textContent = t('quiz_title');
    $('quizResetBtn').textContent = t('quiz_reset');
    $('quizPrevBtn').textContent = t('quiz_prev');
    $('quizNextBtn').textContent = t('btn_next');

    renderLanguageMenu();
    renderAllQuestionChrome();
    renderQuiz();
    renderStream();
    updateMetrics();
    loadNotesForCurrent();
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

    wrap.classList.toggle('minimized', state.videoState === 'minimized');
    wrap.classList.toggle('closed', state.videoState === 'closed');

    if (state.videoState === 'open') {
      if (!frame.getAttribute('src')) {
        frame.setAttribute('src', YT_EMBED_URL);
      }
      fx.modalIn($('floatingVideoCard'));
    } else if (state.videoState === 'closed') {
      frame.setAttribute('src', '');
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

  function applyTheme(theme) {
    state.theme = theme;
    localStorage.setItem(STORAGE.theme, theme);
    document.documentElement.setAttribute('data-theme', theme);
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

  function bindEvents() {
    document.querySelectorAll('.nav-pill').forEach(btn => {
      btn.addEventListener('click', () => setView(btn.dataset.view));
    });

    $('brandHomeBtn').addEventListener('click', (e) => {
      e.preventDefault();
      setView('workspace');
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

    document.querySelectorAll('.snippet-chip[data-snippet]').forEach(btn => {
      btn.addEventListener('click', () => insertSnippetAtCursor(btn.dataset.snippet));
    });

    $('questionNotesInput').addEventListener('input', saveCurrentNotes);

    document.querySelectorAll('#quizTopicTabs .filter-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        state.quizTopic = btn.dataset.topic;
        state.quizIndex = 0;
        document.querySelectorAll('#quizTopicTabs .filter-tab').forEach(b => b.classList.toggle('active', b === btn));
        renderQuiz();
      });
    });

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
      localStorage.setItem(STORAGE.quizAnswers, '{}');
      renderQuiz();
      showToast('Quiz reset');
    });

    $('openScratchpadBtn').addEventListener('click', openScratchpad);
    $('runCodeBtn').addEventListener('click', runCurrentCode);

    $('resetCodeBtn').addEventListener('click', () => {
      const def = getDefaultCodeForCurrent();
      $('codeEditor').value = def;
      delete state.codeMap[getCurrentCodeKey()];
      localStorage.setItem(STORAGE.codeMap, JSON.stringify(state.codeMap));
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

    $('expandAllBtn').addEventListener('click', () => {
      document.querySelectorAll('#outputStream details.tree-val').forEach(d => { d.open = true; });
    });

    $('collapseAllBtn').addEventListener('click', () => {
      document.querySelectorAll('#outputStream details.tree-val').forEach(d => { d.open = false; });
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

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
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
    $('totalQuestionsCount').textContent = t('problems_count', { n: DATA.questions.length });
    applyLayoutPrefs();
    bindEvents();
    setupEditorBehavior();
    setupVideoDrag();
    syncVideoPlayerState();
    renderCheatsheets();
    applyLanguage(state.lang);
    setView(state.activeView);
    loadEditorForCurrent();

    if (state.mode === 'scratchpad') {
      runCurrentCode();
    } else {
      clearOutput(false);
    }
    isInitialized = true;
  });
})();
