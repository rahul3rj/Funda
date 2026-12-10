<div align="center">
  <img src="./assets/funda-logo.png" alt="Funda Logo" width="120" />
  <h1>Funda</h1>
  <p>
    <strong>Interactive JavaScript Fundamentals Practice Studio</strong><br />
    50 curated JS problems, a Free Scratchpad, a 20-question Basics Quiz, Cheatsheets, and a multi-language UI — running directly in your browser with zero build tools.
  </p>
</div>

---

<div align="center">
  <img src="./assets/funda-preview.png" alt="Funda Workspace Screenshot" width="100%" />
</div>

---

## Highlights

- **Zero-Build Standalone Portal**: Open [`index.html`](./index.html) directly in any modern browser — no Node setup, bundler, or backend required.
- **Built-In VS Code-Style Editor**: Syntax-highlighted code overlay supporting Dark+ and Light+ themes, 2-space `Tab` indentation, line/column indicator, one-click Copy, and a **Quick Insert** dock (`console.log()`, `console.table()`, `show()`, `test()`, `for..of`).
- **Sandboxed Code Runner**: Executes JavaScript safely inside an isolated `<iframe sandbox="allow-scripts">` and streams `Tests`, `Logs`, and `Errors` live with deep-equality diffs.
- **50 Curated JS Problems + Free Scratchpad**: Organized into 8 progressive modules. Passing every `test()` assertion automatically marks the problem **Solved ✓**, while **My Notes**, code edits, and progress auto-save to `localStorage`.
- **Basics Quiz & Cheatsheets**: Dedicated **Quiz** mode with 20 foundational MCQs and instant explanations, plus **Cheatsheets** for quick syntax revision and an **All 50** filterable directory (`Easy`, `Medium`, `Hard`).
- **Floating ~1 Hr Video Companion**: Draggable, minimizable YouTube JS Fundamentals player (`1hr Video`) visible by default and dismissible/re-openable anytime from the top bar.
- **Instant Quick Search (`Ctrl + K`)**: Jump directly to any problem across all 50 questions by number, title, or concept.
- **Track Switcher**: Currently active for **JavaScript**, with upcoming slots prepared for **Node.js**, **TypeScript**, **React**, and **DSA**.

---

## Supported Languages (17)

Funda includes a non-scrollable 2-column language switcher covering **17 languages** (including full RTL layout support for Arabic):

| Code | Native Name | Language | Code | Native Name | Language |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `EN` | ENGLISH | English | `ES` | ESPAÑOL | Spanish |
| `HI` | हिन्दी | Hindi | `PT` | PORTUGUÊS | Portuguese |
| `BN` | বাংলা | Bengali | `FR` | FRANÇAIS | French |
| `TA` | தமிழ் | Tamil | `DE` | DEUTSCH | German |
| `TE` | తెలుగు | Telugu | `PL` | POLSKI | Polish |
| `KN` | ಕನ್ನಡ | Kannada | `KO` | 한국어 | Korean |
| `ML` | മലയാളം | Malayalam | `JA` | 日本語 | Japanese |
| `AR` | العربية *(RTL)* | Arabic | `ZH` | 中文 | Chinese |
| `RU` | РУССКИЙ | Russian | | | |

---

## Curriculum (50 Questions across 8 Modules)

1. **Foundations & Types** — Swapping, accurate type checking, falsy filtering, `Object.is`, integer parsing, deep cloning
2. **Strings & Numbers** — String manipulation, formatting, numeric edge cases
3. **Arrays & Iteration** — Flattening, deduplication, chunking, grouping, sorting, custom iterators
4. **Objects & Prototypes** — Deep merge, key transforms, property lookup, prototype inheritance
5. **Functions & Closures** — Currying, memoization, debounce, throttle, `once`, binding
6. **Async & Event Loop** — Promises, retries, concurrency limits, microtasks vs macrotasks
7. **ES6+ & Iterables** — Destructuring, `Map`/`Set`, generators, symbols
8. **Logic & Classics** — Binary search, LRU/frequency problems, classic JS patterns

---

## Getting Started

1. Clone or download the `js funda` folder.
2. Open [`index.html`](./index.html) directly in your browser (or serve locally with `npx serve` / Live Server).
3. Select a question from the **JS Curriculum** sidebar or open **Free Scratchpad**.
4. Write your JavaScript solution and press **`Ctrl + Enter`** (or click **Run**) to inspect test results and console output.

---

## Built-In Runner Helpers & Shortcuts

### Test & Console Helpers
- `console.log(...)`, `console.table(...)`, `console.warn(...)`, `console.error(...)` — Rendered as structured output cards
- `show(label, value)` — Displays a highlighted inspection card for any expression
- `test(name, actual, expected)` — Performs deep equality comparison and updates the problem's pass/fail counter

### Keyboard Shortcuts
| Shortcut | Action |
| :--- | :--- |
| `Ctrl + Enter` | Run code in the sandbox |
| `Ctrl + K` | Open Quick Search modal |
| `Ctrl + B` | Toggle curriculum sidebar |
| `Tab` | Insert 2 spaces in editor |
| `Esc` | Close active modal or dropdown |

---

## Project Structure

```text
js funda/
├── index.html             # App layout, topbar, modals, and floating video container
├── styles.css             # Warm espresso dark & light parchment themes + responsive layout
├── portal.js              # Sandbox runner, syntax highlighter, quiz engine, i18n & state
├── questions.js           # 8 categories, 50 JS questions, 20 quiz MCQs, and cheatsheets
├── i18n.js                # 17-language dictionary and metadata
├── index.js               # Standalone sample scratchpad file
├── vendor/
│   └── anime.min.js       # Micro-animations library
└── assets/
    ├── funda-logo.png     # Funda brand logo
    ├── favicon.png        # Browser tab icon
    └── funda-preview.png  # Workspace screenshot
```

---

## Author

Designed by [@rahul_3rj](https://x.com/rahul_3rj)
