# Sajad Naderzadeh Mehrabani — portfolio

This is a Next.js static export for https://sajad-naderzadeh.github.io/.
Use Node.js 22 and npm. Run `npm ci` and `npm run dev` for development.

## Validate the static site

Run `npm run lint`, `npm run build` and `npm run check`. Run `npm start`
with Python 3 installed to serve only `out/` at http://127.0.0.1:4189.
In a second terminal, run `node test.mjs` with Chrome installed.

## Publishing

GitHub Actions deploys the static export on pushes to main.
Review changes before merging. The source and the website are public.

Project content lives in app/projects.json and contact details in app/profile.ts.
