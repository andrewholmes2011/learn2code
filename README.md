# Code Ladder
Build: `node build.mjs`. Preview: `npx wrangler dev`.
Add a language: add a row to `content/languages.json`. Add lessons: create `content/<slug>.mjs` like `python.mjs` .
Level bands: grades 6-8, grades 9-12, college.
Deploy: Cloudflare > Workers & Pages > Create > Import a repository. Name `code-ladder`, build command `node build.mjs`, deploy command `npx wrangler deploy`.
Status: Python has 6 of 21 topics. Other languages have only a first program (content/starters.json).
