# Bedrock Math: developer notes

A foundations-first maths web app for learners from age 10 up. This prototype covers 44 concepts: Tiers 0–6 (bedrock to university year 1) in five strands (Number, Rate and change, Algebra, Geometry, Data), plus a Tier 7 of degree-track topics for physics, economics and engineering. It runs the full learning loop from the Bedrock design doc, with an optional AI hint tutor.

## What works

- **Onboarding**: name, age band (Explorer 10–12, Climber 13–16, Studio 17+), interests for real-world contexts.
- **Placement check**: adaptive search over the knowledge graph (up to 16 questions). Each answer gets a confidence tap; a confident wrong answer flags the misconception it reveals.
- **Terrain map**: every concept is a hex (solid, cracked, flagged, ready, fog), with suggested next climbs. The picks always include the highest-tier concept that is ready to learn.
- **Placing new concepts**: when concepts are added to the map, a short check (`#placement-new`) places only those, starting from what the learner already owns.
- **Lesson loop** per concept: Explore (interactive) → worked example → faded step → two solo problems with a hint ladder → Mission (real-world problem plus a "why it matters to me" note) → 3-question mastery check.
- **Interactives**: zoomable number line, recipe scaler, fraction bars (compare, equivalent, add), balance scale (equals sign, two-step equations), drone launch (linear graphs), derivative zoom (zoom in on a curve until it looks straight, then measure the slope) and Riemann sums (area under x² with 1–60 rectangles).
- **Missions**: nine full missions with predict-first, sliders, a live chart, a reveal, a generalise question and a reflection: bike or bus (linear graphs), park shortcut (Pythagoras), doubling views (exponential growth), over the branch (quadratics), rare-card scanner (conditional probability), biggest pen (differentiation), scooter ride (integration), cooling cocoa (differential equations) and spring (oscillations).
- **Degree tracks (Tier 7)**: Newton's method, Taylor series, partial derivatives, oscillations, eigenvalues, constrained optimisation, dot and cross product, normal distribution, linear regression. Pick Physics, Economics, Engineering or all; off-track hexes dim and stay out of suggestions.
- **AI hint tutor** (off by default, set up by a grown-up in Me, optional PIN): Claude through claude.ai (no key, when opened on claude.ai), the Claude API with your own key, or Ollama on your own computer. It sees the question and what is typed, never the learner's name. While the learner is still working, every reply is checked before it is shown: give-aways are rejected and "a × b = c" sums are recomputed; one retry with the checker's note, then the app's own hint. Questions asked appear in the parent view and report.
- **Moving between devices**: profile file (.json, everything), compressed progress code (copy or QR code, about 400 characters), "copy profile text", share sheet where supported; import by file, drag and drop, paste or QR photo, with a preview, merge (newest result per concept wins) or replace, and undo. Optional sync through the claude.ai account (private per person). Reports: printable report / PDF, web page, progress CSV, activity CSV, Markdown summary.
- **Offline app**: `dist/bedrock-math-offline.html` (or "Download the offline app" in Me) is the whole app in one file, for Ollama and API-key use.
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
| `src/components/missions/` | Mission framework and the eight newer missions |
| `src/components/` | Question (confidence tap, interpretive feedback, hint ladder), HexMap, interactives, Mission |
| `src/screens/` | Onboarding, Home, Placement, Lesson, Review, Parent, Me |

## Adding a concept

1. Add it to `CONCEPTS` with its prerequisites, tier and map column.
2. Add a generator to `GENERATORS` in `items.ts` (or `ADVANCED` in `items-advanced.ts`) (`gen` for practice, `real` for a real-world Mission item). Tag each wrong option with a misconception id.
3. Optionally give it an `explore` interactive.

## Install as an app (GitHub Pages, works offline)

`npm run pwa` builds `dist-pwa/`: the app plus an icon set, a web app manifest, a service worker (everything cached on first visit, works offline afterwards) and bundled fonts. All paths are relative, so it works in a sub-folder such as `https://<user>.github.io/bedrock-math/`.

- Quick: upload the contents of `dist-pwa/` to a repository and turn on Pages (Settings → Pages → Deploy from a branch → `main` / root).
- In this repository: `npm run site` builds the same app into `docs/`, which GitHub Pages serves from `main`.

On iPad or iPhone: open it in Safari → Share → Add to Home Screen. New versions download in the background and the app offers a Reload button; it never reloads by itself. The home-screen app keeps its own progress, separate from Safari: bring progress in with a profile file, code or QR code. The icon sources are in `pwa/icons/`.

## Ollama

Use the offline file on the computer that runs Ollama. Served from `http://localhost` it works as is (`python3 -m http.server 8080` in the file's folder). Opened by double-clicking, Ollama must allow file pages: set `OLLAMA_ORIGINS="*"` and restart Ollama. (`OLLAMA_ORIGINS=null` is rejected by Ollama and stops it starting.)

## Next steps from the doc

Deeper degree tracks (Laplace and Fourier transforms, vector calculus, statistics in depth), a full computer-algebra check of tutor replies, a teacher view, and an external benchmark to validate the placement check.
