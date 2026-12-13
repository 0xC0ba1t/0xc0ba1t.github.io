# c0ba1t.is-a.dev

My site. Astro and TypeScript, built to static files and hosted on GitHub Pages.

```sh
npm install
npm run dev      # local server
npm run build    # type check and build into dist/
npm run preview  # serve the build
```

Pushing to `v2` deploys through `.github/workflows/deploy.yml`. In the repository settings, Pages needs its source set to "GitHub Actions".

## Where things are

- `src/data/` holds the text: projects, CV entries, links.
- `src/scripts/stage.ts` is the crow and the paint.
- `src/styles/global.css` is the colours, type and layout.

## Performance

A small script in the page head picks a tier before anything is drawn:

- `0`: reduced motion or data saver. Nothing moves.
- `1`: weaker devices. Coarser paint, lighter shadows.
- `2`: everything.

While the crow is flying, the frame time is watched. If frames get slow, the paint squares get bigger, and then the paint switches off.
