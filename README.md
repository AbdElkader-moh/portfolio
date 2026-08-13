# Portfolio — Abdelkader Abouakkada

Personal portfolio site, built with Angular (standalone components, SCSS,
scroll-reveal animations, dark/light theme toggle). Deployed to GitHub Pages.

Live: https://AbdElkader-moh.github.io/portfolio/

## Development

```bash
npm install
ng serve
```

Open `http://localhost:4200/`.

## Build

```bash
ng build --configuration=production --base-href=/portfolio/
```

Output goes to `dist/portfolio-app/browser/`.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
app and publishes it to GitHub Pages via GitHub Actions. In the repo's
**Settings → Pages**, set **Source** to **GitHub Actions** once, and every
push to `main` after that redeploys automatically.
