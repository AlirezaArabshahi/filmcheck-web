# FilmCheck

Persian, RTL Next.js demo. No backend: data comes from src/data/catalog.json.

## Commands
`npm ci` · `npm run dev` · `npm run lint` · `npm test` · `npm run build`
Run lint, test and build before requesting review.

## Budget
- At most 45 files in src/, none over 150 lines (CSS included).
- Before writing code, list the files you will create and wait for approval.

## Folders and import rules
- src/app/ routes only. Page-specific pieces stay in the page file.
- src/components/ shared UI. src/context/ state and localStorage.
- src/data/ types and content only. src/lib/ pure functions, no React.
- Imports go one way: data <- lib <- context <- components <- app. Use relative imports.
- Pages are server components. Use 'use client' only in small islands that need state.
- Put a test next to the file it tests.

## Style
- Components PascalCase with a matching .module.css; everything else camelCase.
- CSS Modules and tokens only, logical properties for RTL. One visual style.
- No variant, tone or size props. Extract a component only on its second use or for a client boundary.

## Dependencies
- Runtime: next, react, react-dom only. Anything else needs approval.
- Before adding one, write: what it solves, what plain code would cost, size and upkeep.
- Allow it only if plain code is over ~50 lines or error-prone.
- Prefer fetch, Intl, CSS, <dialog>, <details>.

## Never
- Refactor old code. Write new code; delete before adding.
- Commit secrets or .env files.
- Drop poster credits: keep public/demo/CREDITS.md linked from /about.
- Add scripts that police structure.
