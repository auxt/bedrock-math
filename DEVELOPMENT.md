# Bedrock Math: developer notes

A foundations-first maths web app for learners from age 10 up. This prototype covers 60 concepts: Tiers 0–6 (bedrock to university year 1) in five maths strands (Number, Rate and change, Algebra, Geometry, Data) and a Computing strand (16 tiles, bits to neural networks), plus a Tier 7 of degree-track topics for physics, economics, engineering and computing. It runs the full learning loop from the Bedrock design doc, with an optional AI hint tutor.

## What works

- **Onboarding**: name, age band (Explorer 10–12, Climber 13–16, Studio 17+), interests for real-world contexts.
- **Placement check**: adaptive search over the knowledge graph (up to 16 questions). Each answer gets a confidence tap; a confident wrong answer flags the misconception it reveals.
- **Terrain map**: every concept is a labelled rectangle in its tier row and strand column (solid, cracked, flagged, ready, fog), with suggested next climbs. Columns 0–9 are the maths strands and 10–11 the Computing strand (faintly tinted). Below about 1280 px wide the map scrolls sideways inside its card rather than shrinking its labels. The picks always include the highest-tier concept that is ready to learn.
- **Placing new concepts**: when concepts are added to the map, a short check (`#placement-new`) places only those, starting from what the learner already owns.
- **Lesson loop** per concept: Explore (interactive) → worked example → faded step → two solo problems with a hint ladder → Mission (real-world problem plus a "why it matters to me" note) → 3-question mastery check.
- **Interactives**: zoomable number line, recipe scaler, fraction bars (compare, equivalent, add), balance scale (equals sign, two-step equations), drone launch (linear graphs), derivative zoom (zoom in on a curve until it looks straight, then measure the slope), Riemann sums (area under x² with 1–60 rectangles), bit switches (eight bits under 128 … 1: make 13, make 200, the biggest byte) and logic gates (A and B switches, six gates, an output lamp, a truth table that fills in as inputs are tried, predict-the-gate questions and, for Logic gates, two mystery boxes).
- **Missions**: nine full missions with predict-first, sliders, a live chart, a reveal, a generalise question and a reflection: bike or bus (linear graphs), park shortcut (Pythagoras), doubling views (exponential growth), over the branch (quadratics), rare-card scanner (conditional probability), biggest pen (differentiation), scooter ride (integration), cooling cocoa (differential equations) and spring (oscillations).
- **Degree tracks (Tier 7)**: Newton's method, Taylor series, partial derivatives, oscillations, eigenvalues, constrained optimisation, dot and cross product, normal distribution, linear regression, state machines and computability, neural networks. Pick Physics, Economics, Engineering, Computing or all; off-track tiles dim and stay out of suggestions.
- **AI hint tutor** (off by default, set up by a grown-up in Me, optional PIN): Claude through claude.ai (no key, when opened on claude.ai), the Claude API with your own key, or Ollama on your own computer. It sees the question and what is typed, never the learner's name. While the learner is still working, every reply is checked before it is shown: give-aways are rejected and "a × b = c" sums are recomputed; one retry with the checker's note, then the app's own hint. Questions asked appear in the parent view and report.
- **Moving between devices**: profile file (.json, everything), compressed progress code (copy or QR code, about 400 characters), "copy profile text", share sheet where supported; import by file, drag and drop, paste or QR photo, with a preview, merge (newest result per concept wins) or replace, and undo. Optional sync through the claude.ai account (private per person). Reports: printable report / PDF, web page, progress CSV, activity CSV, Markdown summary.
- **Offline app**: `dist/bedrock-math-offline.html` (or "Download the offline app" in Me) is the whole app in one file, for Ollama and API-key use.
- **Computing strand**: bits, algorithms, logic, bytes and hex, logic gates, searching and sorting, binary arithmetic, codes and ciphers, how a CPU works, algorithm efficiency, error detection, hashing, public-key cryptography, graphs, state machines, neural networks. Each has a Learn page, generators with misconception-tagged distractors, a mastery check and review like the maths tiles, and maths prerequisites (for example binary arithmetic needs negative numbers, neural networks need differentiation and matrices). Instead of lecture, real-life and Python tabs they link to the Computer science class.
- **Class links**: `src/data/classes/links.ts` maps tiles to class lessons. The Explain overview and the lesson's Learn step show "Go deeper in the … class"; a class lesson shows "On the map: …" linking back.
- **Topic tabs**: every maths concept has Overview (the Learn page), Lectures (4 per topic, with step-by-step worked examples, diagrams and check questions), Real life (4 detailed scenarios from different fields) and Python (3 runnable examples). Routes: `#explain-<id>`, `#explain-<id>/lectures/<n>`, `#explain-<id>/real-life`, `#explain-<id>/python`.
- **Python course** (`#python`, `#python/<lesson-id>`): 18 units and 60 lessons from Hello World to modelling in physics, engineering and economics; 130 exercises checked by comparing printed output. Progress is `pythonDone` in the state (lesson ids, and `<lesson-id>/<n>` for exercises), included in profile files and merges.
- **Classes** (`#classes`, `#classes/<class>`, `#class/<lesson-id>`): Calculus, Matrix algebra, Economic models and Computer science, built up from the basics. Lessons are made of blocks (paragraphs, notes, definition/theorem/rule/method/model boxes, step-by-step worked examples, checks, diagrams, charts from precomputed points with labelled marks, matrices with an optional augmented bar, runnable Python), then practice problems with worked answers and checked Python exercises. Progress is `classDone` in the state (lesson ids, and `<lesson-id>/<n>` for exercises), included in profile files, progress codes and merges. Money is allowed in Economic models only.
- **Root-cause tracer**: a failed check probes prerequisites, deepest first, until it finds the broken one.
- **Weekly checkup**: spaced, interleaved review; intervals grow with confident correct answers.
- **Parent view** and a **Me** page (age band, weekly goal, progress code to move devices, reset).

Progress is stored in the browser (`localStorage`). Device-only settings (tutor provider, API key, Ollama address, PIN) are kept separately and never exported or synced. There are no ads or tracking.

## Run it

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + single-file build in dist/index.html
npm run artifact   # also writes dist/bedrock-math.html (page to publish) and dist/bedrock-math-offline.html
```

## Code map

| Path | What it holds |
| --- | --- |
| `src/data/concepts.ts` | The knowledge graph (concepts, prerequisites, tiers) and the misconception library |
| `src/data/items.ts` | Seeded item generators for Tiers 0–3: practice items with misconception-tagged distractors, worked steps and nudges, plus real-world variants by interest |
| `src/data/items-advanced.ts` | Generators for Geometry, Data and Tiers 4–6 (indices to matrices) |
| `src/data/gen-utils.ts` | Shared helpers: seeded RNG, number formatting, option builder |
| `src/engine/diagnostic.ts` | Placement: picks the most informative concept, propagates passes to prerequisites and fails to dependants |
| `src/engine/mastery.ts` | Mastery check, root-cause tracer, spaced review scheduling |
| `src/engine/graph.ts` | Graph walks, status per concept, next-step suggestions |
| `src/engine/store.ts` | State, persistence, weekly minutes, validation (`normalize`), merging two devices |
| `src/engine/transfer.ts` | Profile file, progress code (deflate + base64url), QR, CSV/Markdown reports, downloads |
| `src/engine/sync.ts` | Optional claude.ai sync (one private document per person) |
| `src/engine/tutor.ts` | Tutor providers (claude.ai, Claude API, Ollama), grounded instructions, give-away and sum checks |
| `src/engine/device.ts` | Device-only settings |
| `src/data/items-track.ts` | Generators for the Tier 7 degree-track concepts |
| `src/data/computing/` | The Computing strand, one file per group: `data.ts` (bits, bytes, binary arithmetic), `logic.ts` (logic, gates, CPU, error detection), `algorithms.ts` (algorithms, searching and sorting, efficiency, graphs), `security.ts` (ciphers, hashing, public key), `theory.ts` (state machines, neural networks). Each exports its generators, Learn pages and misconceptions; `index.ts` merges them into `GENERATORS`, `LESSONS` and `MISCONCEPTIONS` |
| `src/data/classes/links.ts` | Map tile → class lessons (and the reverse), shown on Explain pages, Learn steps and class lessons |
| `src/components/learn/Gates.tsx` | Logic-gate symbols, truth tables and gate rules shared by the Learn diagrams and the gates interactive |
| `src/components/missions/` | Mission framework and the eight newer missions |
| `src/components/` | Question (confidence tap, interpretive feedback, hint ladder), TerrainMap, interactives, Mission |
| `src/screens/` | Onboarding, Home, Placement, Lesson, Review, Parent, Me |
| `src/data/deep/` | Per concept: lecture series, real-life scenarios and Python examples (`TopicDeep`, one batch file per few concepts) |
| `src/data/course/` | The Python course, from Hello World to modelling (units in four parts) |
| `src/py/` | `bedrock.py` (the chart helper Python code imports) and `prelude.py` (makes `input()` read the Input box and echo) |
| `src/engine/python.ts` | Python runtime: Pyodide in a module worker, runs, Stop and time limit, charts, `window.__bedrockPy` test hook |
| `src/components/python/` | Python window (editor, Run/Stop/Reset, Input box, output, errors, expected-output check) and charts |
| `src/components/deep/` | Topic tabs: Lectures, Real life, Python |
| `src/data/classes/` | The classes: `types.ts` (format), one file per part (`calculus-1` … `econ-6`, `cs-1` … `cs-7`), `index.ts` puts them together |
| `src/screens/Classes.tsx` | Classes home, class page and lesson page (boxes, charts, matrices, tables, practice, exercises) |

## Adding a concept

1. Add it to `CONCEPTS` with its prerequisites, tier and map column, and a short tile name to `SHORT` in `src/data/lessons/short.ts` (at most 12 characters a line).
2. Add a generator to `GENERATORS` in `items.ts` (or `ADVANCED` in `items-advanced.ts`) (`gen` for practice, `real` for a real-world Mission item). Tag each wrong option with a misconception id.
3. Optionally give it an `explore` interactive.
4. Run `npm run check:map`: it checks the graph (prerequisites exist and sit on a lower or equal tier, no two concepts share a tile), short names, Learn pages, 400 practice and 300 real-world items per concept (one correct option, 3–4 distinct options, known misconception ids, worked steps), the misconception library and the class links. Computing concepts get the full rules; maths concepts the basic ones, with style findings as warnings.

## Install as an app (GitHub Pages, works offline)

`npm run pwa` builds `dist-pwa/`: the app plus an icon set, a web app manifest, a service worker (everything cached on first visit, works offline afterwards) and bundled fonts. All paths are relative, so it works in a sub-folder such as `https://<user>.github.io/bedrock-math/`.

- Quick: upload the contents of `dist-pwa/` to a repository and turn on Pages (Settings → Pages → Deploy from a branch → `main` / root).
- In this repository: `npm run site` builds the same app into `docs/`, which GitHub Pages serves from `main`.

On iPad or iPhone: open it in Safari → Share → Add to Home Screen. New versions download in the background and the app offers a Reload button; it never reloads by itself. The home-screen app keeps its own progress, separate from Safari: bring progress in with a profile file, code or QR code. The icon sources are in `pwa/icons/`.

## Python in the app

Python runs in the browser with [Pyodide](https://pyodide.org) 314.0.7 (CPython 3.14 in WebAssembly) and numpy, in a module worker that starts on the first Run.

- `node scripts/fetch-pyodide.mjs` puts the runtime in `vendor/pyodide/` (gitignored), checking every file against a pinned SHA-256. `npm run site` / `npm run pwa` do this automatically and copy it to `<output>/pyodide/` (about 16 MB). `PYODIDE_FROM=<folder>` reuses files you already downloaded.
- The service worker caches `pyodide/` the first time Python runs (not on first visit), in its own cache that survives app updates, so Python then works offline.
- Where Python comes from: `pyodide/` next to the app if it is there (the web app and the dev server), otherwise the Pyodide CDN, otherwise the window explains Python can't start here. Pages opened from a file can't run it (browsers block the worker).
- Programs may use the standard library, numpy and `bedrock` (`plot`, `scatter`, `bar`, `show`). A run stops after 15 seconds; Stop restarts the worker. Output is compared with expected output after trimming trailing spaces and blank lines.

## Writing lectures, scenarios and Python

- Formats: `src/data/deep/types.ts` (lectures, scenarios, Python examples per topic) and `src/data/course/types.ts` (course units, lessons, exercises). Text uses `**bold**` and backticks; maths is written in Unicode, never LaTeX.
- House rules: UK spelling; nothing commercial outside the Economic models class (no money, prices, shopping, wages, budgets and so on: economics on the topic pages and in the Python course uses production, hours, resources and population); families first.
- `npm run check:content` checks structure, length, spelling and banned words, then runs every snippet with python3 (standard library, numpy and `src/py/bedrock.py`, after `src/py/prelude.py`) and compares what it prints with the stored output. `npm run check:content -- deep 3` or `-- course B` checks one file. `npm run check:classes` does the same for the classes (`npm run check:classes -- econ-2` checks one part); it also checks lesson structure (at least three code blocks, two worked examples, a box, a check, 2–4 practice problems and 2–3 exercises) and that money words stay out of Calculus and Matrix algebra. Store outputs by running the code, never by hand.
- Code must also print the same in the browser: avoid printing values that can differ in the last digit between platforms (round them), turn `-0.0` into `0.0`, and test a matrix's determinant before `np.linalg.solve` (in-browser numpy returns `nan` for a singular matrix instead of raising an error).

## Ollama

Use the offline file on the computer that runs Ollama. Served from `http://localhost` it works as is (`python3 -m http.server 8080` in the file's folder). Opened by double-clicking, Ollama must allow file pages: set `OLLAMA_ORIGINS="*"` and restart Ollama. (`OLLAMA_ORIGINS=null` is rejected by Ollama and stops it starting.)

## Next steps from the doc

Deeper degree tracks (Laplace and Fourier transforms, vector calculus, statistics in depth), a full computer-algebra check of tutor replies, a teacher view, and an external benchmark to validate the placement check.
