# John Ray Siglos - Portfolio

React, TypeScript, and Tailwind CSS portfolio with project details, courses and certificates, and a downloadable CV.

## Local development

```sh
npm ci
npm run dev
```

Vite uses `/My-Portfolio/` as the base path. Open the URL printed by the dev server.

## Production build

```sh
npm run build
```

The build checks TypeScript and writes the site to `dist/`. The GitHub Pages workflow in `.github/workflows/deploy.yml` builds and deploys pushes to `main`.

## Update content

- Edit `src/data/portfolioData.ts` for projects, skills, contact details, and certificate links.
- Keep industry work first and personal projects last in the projects array.
- Store project previews under `public/projects/`; prefer WebP below 200 KB.
- The customizer wireframe is an illustration, not an employer screenshot.

## Rebuild the CV

The editable CV source is `scripts/build_resume.py`. It generates text in reading order instead of overlaying edits onto an existing PDF.

```sh
python -m pip install reportlab
python scripts/build_resume.py
```

Render and visually inspect `public/resume.pdf` before publishing. Run `npm run build` afterwards to include it in `dist/`.

The testing entry refers to Jasmine/Karma tests in the separate [Movie Diary project](https://github.com/John-Ray05/Movie-Diary-Full-Stack), not to production testing experience or a test suite in this portfolio.
