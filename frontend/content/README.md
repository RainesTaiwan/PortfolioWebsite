# Content

Single source for the learning notes shown on the site — and the public demo corpus for PKM AI.

| File | What it holds |
|---|---|
| `journey.json` | The day-by-day plan (D10–D106 as of the Dec 8 replan; the site counts days from this file): goal, weeks, both tracks per day (`en` / `zh`), linked LeetCode numbers, progress (`doneUntil`, `current`) |
| `leetcode/<num>.json` | Problem restated in English (Markdown) + link to the original, lead and notes (`en` / `zh`, Markdown), flashcards (`cloze` code uses `[[cN::answer::hint]]`) |
| `pitfalls.json` | Mistakes and environment issues: symptom / cause / fix (`en` / `zh`, Markdown) |

Rules: problem statements are restated in my own words, never copied. No project IDs, account emails or other identifiers.
Step-by-step visualizers live in code (`src/leetcode/steps/<num>.js`) because they execute the algorithm.
