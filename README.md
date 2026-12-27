# Sajad Naderzadeh Mehrabani — portfolio

This is a Next.js static export for https://sajad-naderzadeh.github.io/.
Use Node.js 22 and npm. Run `npm ci` and `npm run dev` for development.

## Validate the static site

Run `npm run lint`, `npm run build` and `npm run check`. Run `npm start`
with Python 3 installed to serve only `out/` at http://127.0.0.1:4189.
In a second terminal, run `node test.mjs` with Chrome installed.

## Publishing

Keep the draft private until publication is approved. After approval,
select GitHub Actions as the Pages source and merge the reviewed branch
into main. The workflow deploys only the exported directory. Further
pushes to main redeploy automatically. The draft uses noindex in
app/layout.tsx. Review indexing preferences before launch.

Project content lives in app/projects.json and contact details in
app/profile.ts. Only include public material in source files and public/.
