# Sajal Sameer — Portfolio (React + physics)

Interactive portfolio built with React, Vite and matter-js.

## Just view it
Open `dist/index.html` in a browser (double-click). Everything is bundled into that one file.

## Run / edit the source
Needs Node.js 20+.

```bash
npm install
npm run dev      # local dev server at http://localhost:5173
npm run build    # rebuilds dist/
```

## Where things are
- `src/data.js` — all résumé content (edit text here)
- `src/components/PhysicsBox.jsx` — matter-js sandbox (skills + contact letters)
- `src/hooks.js` — spring tilt cards, magnetic buttons, spring cursor, count-up stats
- `src/index.css` — styles and colours
- `public/Sajal_Sameer_Resume.pdf` — résumé linked from the site

## Deploy
Push to GitHub and import into Vercel or Netlify (build: `npm run build`, output: `dist`).
