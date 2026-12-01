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

## Portfolio CV

`public/resume.pdf` is the user-selected `John-Ray-Siglos-Resume.pdf`. All portfolio download buttons use this exact PDF. Replace it only with a newly selected or explicitly approved CV.

`scripts/build_resume.py` is an alternative draft generator, not the source of the selected CV; running it overwrites `public/resume.pdf`. Do not run it for routine portfolio updates. The normal `npm run build` copies the selected PDF into `dist/` without regenerating it.

The testing entry refers to Jasmine/Karma tests in the separate [Movie Diary project](https://github.com/John-Ray05/Movie-Diary-Full-Stack), not to production testing experience or a test suite in this portfolio.
