## What I need from you

- End every turn where you're blocked on me, or where the next step needs me, with a short "**What I need from you**" section. Numbered, one concrete action or decision per item: exactly what to do, where (which site, app, file or person), and what to send back. e.g. "Open the Convex dashboard, add `OPENAI_API_KEY` under Settings → Environment Variables, then reply 'done'", not "I need the API key set up".
- If there are several, put the quickest or most blocking one first, and say what you'll get on with in the meantime.
- If you don't need anything from me, say "Nothing needed from you right now", and say whether the work is finished or still going.
- Never bury a request for me in the middle of a long update.

## Git workflow

- Work directly on the `main` branch.
- Do not create feature, ticket, or integration branches.
- Do not create or use git worktrees.

## Adding a font

- Add the new font to the list in `README.md` whenever a font package is added under `apps/`, linking to its npm package.
- Check the font's license before adding or publishing it. Do not add or publish paid fonts or fonts whose licenses prohibit redistribution; decline them and explain the license issue.

## Code Comments

- Avoid unnecessary code comments.
- Only add comments when they explain non-obvious logic, important decisions, workarounds, or potential pitfalls.
- Never add comments that merely describe what the code already makes clear.
- Prefer self-explanatory code over comments.
