# BELT English Assessment Simulator (unofficial)

An independent, unofficial practice simulator inspired by the public structure of the
Business English Level Test (BELT) used in corporate recruitment in Costa Rica. It is **not**
affiliated with, endorsed by or connected to Idioma Internacional, CINDE, Procter & Gamble or any
other organisation. All questions, texts and recordings are original practice material, and the
CEFR level shown in the results is an orientative estimate, not a certification and not a
reproduction of the official scoring system.

## Run it

```powershell
npm install
npm run dev
```

Then open <http://localhost:5173> in Chrome, Edge or Safari (needed for the listening audio,
which is generated locally with the Web Speech API).

Other scripts:

| Command             | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `npm run typecheck` | TypeScript type check                            |
| `npm test`          | Vitest suite (bank integrity, selection, scoring)|
| `npm run build`     | Type check + production build into `dist/`       |
| `npm run preview`   | Serve the production build                       |

No account, API key, payment or internet service is required. History, results and mistakes are
stored in the browser's `localStorage`.

## Live version

The app is published with GitHub Pages at
<https://justinlc-369.github.io/belt-english-simulator/>. Anyone with the link can use it in
Chrome or Edge; nothing to install. To publish a new version after changing the code:

```powershell
npm run deploy
```

That builds the app and pushes `dist/` to the `gh-pages` branch, which GitHub Pages serves.

## Sharing it another way

`npm run build:single` writes `dist/belt-simulator.html`: the whole app in one self-contained file.
Send that file to anyone; they double-click it and it opens in their browser with no installation.
The same file can be uploaded to any static host (Netlify Drop, GitHub Pages, Vercel, a shared
drive with a web link) to get a URL. Each person's history stays in their own browser.

## What is inside

- **Full Exam Simulation**: 100 questions, 60 minutes. Language Knowledge (50), Reading
  Comprehension (20), Listening Comprehension (30), each with an independent 20-minute timer,
  instructions screen, audio check before listening, question navigator, automatic save and
  automatic advance when a section's time runs out. Progress survives a page reload.
- **Practice Mode**: pick a section, CEFR levels and number of questions; immediate feedback with
  the explanation and, for listening, the transcript.
- **Mistake Review**: re-attempt every question you got wrong (grouped by topic and skill) or
  generate new exercises drawn from the bank for your weakest topics.
- **Results dashboard**: overall score, estimated CEFR level, per-section scores, correct /
  incorrect / unanswered, time per section, accuracy per level, strengths, weaknesses, topics to
  improve, study recommendations and a full question-by-question review with texts and transcripts.

## Question bank

| Section            | Items | Source file(s)                                   |
| ------------------ | ----- | ------------------------------------------------ |
| Language Knowledge | 160   | `src/data/languageKnowledgeA.ts`, `...B.ts`      |
| Reading            | 67    | `src/data/reading.ts` (13 passages)              |
| Listening          | 100   | `src/data/listeningA.ts`, `...B.ts` (32 scripts) |

Every item carries a CEFR level (A1 to C2, weighted towards B2, B2+, C1 and C2), a topic or
skill, four options and an explanation. Each exam attempt picks a fresh selection, avoids the
questions used in the two previous exams and shuffles option order (except for labelled
error-identification items). `npm test` verifies counts, unique ids, option integrity, balanced
answer positions and that every reading and listening question is backed by its text or script.

To add questions, append objects to the arrays in `src/data/` following the `Question`,
`ReadingPassage` and `ListeningScript` types in `src/types.ts`, then run `npm test`.

## Listening audio

Audio is synthesised in the browser from the scripts with the Web Speech API. The app maps four
voice profiles (US/UK, female/male) to the best English voices installed on the device, prefers
"Natural" or Google voices when present, and keeps speakers distinct where possible. On Windows,
extra voices can be added under *Settings > Time & language > Speech*; Microsoft Edge ships
high-quality online English voices. The maximum number of plays per recording and the speech
speed are configurable on the home screen.

## Project layout

```
src/
  types.ts            data contracts and exam constants
  data/               question bank
  lib/selection.ts    exam / practice assembly, option shuffling
  lib/scoring.ts      results, CEFR estimate, recommendations
  lib/storage.ts      localStorage persistence and mistake tracking
  lib/speech.ts       Web Speech API voice mapping and script playback
  components/         React UI (Welcome, ExamFlow, SectionRunner, Results, ...)
tests/                Vitest suites
```
