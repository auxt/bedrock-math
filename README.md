<p align="center"><img src="pwa/icons/icon.svg" width="96" height="96" alt=""></p>

<h1 align="center">Bedrock Math</h1>

<p align="center"><strong>Foundations-first maths, from age 10 to first-year university.</strong><br>
Find the gaps, fix them, then climb.</p>

<p align="center"><a href="https://auxt.github.io/bedrock-math/"><strong>Open the app</strong></a> · works offline · installs on iPad, Android and computers · no accounts, ads or tracking</p>

![The terrain map: every concept is a labelled hex, from bedrock at the bottom to degree-level topics at the top](media/screenshots/map.png)

## What it is

Most maths trouble comes from a crack lower down: a shaky idea about decimals or fractions that makes everything built on it wobble. Bedrock finds those cracks first, fixes them, and then builds up, all the way to the maths used in first-year physics, economics and engineering.

- **A placement check that builds your map.** About 15 minutes, no timer. After each answer you tap how sure you are: a confident wrong answer usually points to a specific misconception, and that gets flagged so it can be fixed.
- **An explanation for every concept.** Before any questions, each topic gets a plain-words page: the big idea, a diagram, a worked example you step through, common mistakes, key words and where it's used. Pages can be read aloud, and you can ask the optional AI tutor about the idea. All 44 are in the **Learn** tab, like a textbook.
- **A terrain map of 44 concepts.** Bedrock (place value, the equals sign) at the bottom; GCSE, A-level, university year 1 and degree-track topics above. Every hex is labelled with its topic and shows whether it is *solid*, *cracked* (right but unsure), *flagged* (a misconception) or *ready to learn*. Tap one to read its explanation or start its lesson.
- **Lessons you do, not just watch.** Read the explanation, explore an interactive, follow a worked example, finish a half-done one, solve two on your own with a hint ladder, use it in a real situation, then a short mastery check. Jump to any step from the step bar.
- **A root-cause tracer.** If a check fails, it probes the ideas underneath, deepest first, until it finds the one that's actually broken.
- **Weekly checkup.** Spaced, mixed review so solid stays solid.
- **A parent view.** This week's minutes, what's now solid, one thing being fixed, and a question to try at dinner.

## How a lesson works

| Step | What happens |
| --- | --- |
| **Learn** | The explanation page: big idea, diagram, step-by-step worked example, mistakes to avoid and key words. Read it yourself or have it read aloud. |
| **Explore** | An interactive to play with first: zoom into a number line, balance a scale, launch a drone along a line, zoom in on a curve until it looks straight. Predict before you reveal. |
| **Practise** | A worked example, then a faded one, then two on your own. Wrong answers explain the mix-up they show. A four-step hint ladder (and an optional AI tutor) helps without giving it away. |
| **Mission** | A real situation with sliders and a live graph: *bike or bus?*, *cut across the park?*, *over the branch?*, *can you trust the beep?*, *the biggest pen*, *when can I drink my cocoa?*, *bouncing on a spring*. Predict first, explore, then generalise. |
| **Check** | Three fresh questions with a confidence tap. All right and sure: solid. |

![A Learn page: the big idea of quadratics with a graph of the parabola, then step-by-step sections](media/screenshots/learn.png)

![A mission: throw a ball to knock it off a branch, with sliders and a live graph](media/screenshots/mission.png)

## The map

| Tier | Level | Examples |
| --- | --- | --- |
| 0 | Bedrock | Place value, multiplication facts, the equals sign as a balance |
| 1–2 | Age 11–13 | Negative numbers, fractions, percentages, ratio, two-step equations |
| 3 | Age 13–14 | Linear graphs, standard form, Pythagoras |
| 4 | Age 14–16 | Indices, quadratics, simultaneous equations, trigonometry |
| 5 | A-level | Logarithms, differentiation, vectors, conditional probability |
| 6 | University year 1 | Complex numbers, integration, differential equations, matrices |
| 7 | Degree tracks | Newton's method, Taylor series, partial derivatives, oscillations, eigenvalues, constrained optimisation, normal distribution, regression |

Pick a degree track (Physics, Economics, Engineering or all) and the top row follows it.

## Optional AI hint tutor

![The AI tutor gives a nudge on a practice question without giving the answer away](media/screenshots/tutor.png)

Off until a grown-up turns it on (Me → AI tutor, optional PIN). It can use:

- **Claude with your own API key** (works in this GitHub Pages version),
- **Ollama** running on your own computer, for a free, private, offline tutor,
- **Claude through claude.ai**, when the app is opened there.

The tutor sees the question and what's typed, never the learner's name. While the learner is still working, every reply is checked before it's shown: replies that give the answer away are rejected, and simple sums in the reply are recomputed. If a reply fails twice, the app shows its own hint instead. In placement checks and mastery checks the tutor only appears after the answer is in.

## Moving between devices

![Taking progress to another device with a QR code](media/screenshots/devices.png)

Progress lives on the device. To move it:

- **Profile file** (.json): everything, including history. Best for moving and backups.
- **Progress code**: about 400 characters, or as a **QR code** to scan with the other device.
- **Import** by file, drag and drop, paste or a QR photo, with a preview and a choice to **merge** (the most recent result per concept wins) or **replace**, plus undo.
- **Reports**: printable report or PDF, progress and activity spreadsheets (CSV), and a Markdown summary.

## Install it

**iPad and iPhone:** open the app link in Safari → Share → **Add to Home Screen**. Open it once while online; after that it works without internet. The home-screen app keeps its own progress, separate from Safari, so bring existing progress in with a profile file or QR code.

**Android, Windows, Mac, Chromebook:** open the link in Chrome or Edge and choose **Install app**.

New versions download in the background; the app offers a **Reload** button and never reloads in the middle of a lesson.

![Bedrock on an iPad in dark mode: the cooling cocoa mission](media/screenshots/ipad-dark.png)

## Built on learning research

The design follows well-studied ideas rather than streaks and leaderboards: mastery before moving on, a knowledge graph of prerequisites (in the spirit of ALEKS and Math Academy), retrieval practice with confidence ratings, answer options tagged with common misconceptions (in the spirit of Eedi's diagnostic questions), worked examples that fade into independent practice, spaced and interleaved review, predict-then-reveal interactives, and praise for effort and strategy rather than ability. Three age bands (10–12, 13–16, 17+) change the tone and look, not the maths.

## Privacy

- No accounts, no ads, no analytics, no tracking.
- Progress is stored in the browser on your device. It only leaves when you export it.
- AI tutor keys and settings stay on the device and are never put in profile files or codes.
- Fonts are bundled, so the app makes no requests to third-party font services.

## Run it yourself

Requires Node.js 18 or later.

```bash
npm install
npm run dev        # development server
npm run site       # rebuilds the offline web app into docs/
```

GitHub Pages serves the `docs/` folder from `main` (Settings → Pages → Deploy from a branch → `main` / `docs`). After changing the source, run `npm run site` and commit `docs/` to update the live app. `npm run pwa` builds the same app into `dist-pwa/` for hosting anywhere else.

Developer notes (code map, how to add a concept, the tutor, Ollama setup): [DEVELOPMENT.md](DEVELOPMENT.md).

## Project structure

| Path | What it holds |
| --- | --- |
| `src/data/` | The knowledge graph, misconception library, question generators and the explanation pages (`src/data/lessons/`) |
| `src/engine/` | Placement, mastery and review, state and merging, transfer formats, the AI tutor, sync |
| `src/components/` | Questions, the map, interactives, missions, tutor panel, transfer panel |
| `src/screens/` | Onboarding, map, placement, lesson, checkup, parent view, Me, report |
| `docs/` | The built web app that GitHub Pages serves (generated by `npm run site`) |
| `pwa/` | App icons and the README for standalone hosting |
| `media/` | Screenshots for this README |
| `scripts/` | Build scripts for the offline web app and single-file versions |

## Status

A working prototype, made for families first. Next on the list: deeper degree tracks (Laplace and Fourier transforms, vector calculus, statistics), a teacher view, and checking the placement check against an external benchmark.

## Licence

[PolyForm Noncommercial 1.0.0](LICENSE.md): free to use, change and share for personal, educational and other non-commercial purposes, including by schools and charities. Commercial use is not permitted.

Fonts: Space Grotesk and Atkinson Hyperlegible, under the SIL Open Font License (included with the built app).
