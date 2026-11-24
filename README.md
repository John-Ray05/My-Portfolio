# Modern Bento Grid Developer Portfolio

A modern, high-performance developer portfolio built with **React**, **TypeScript**, and **Tailwind CSS**, designed around the **Modern Bento Grid** aesthetic (Linear & Vercel style).

---

## ⚡ Quick Start

### 1. Run Locally
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 2. Build for Production
```bash
npm run build
```

---

## 🛠️ How to Update Your Portfolio (No Backend Needed)

All content, projects, skills, status, and contact links are centralized in a single typed configuration file:

👉 **[`src/data/portfolioData.ts`](file:///C:/Users/johnr/Documents/My-Portfolio/src/data/portfolioData.ts)**

Whenever you want to add or modify:
- **Personal info & bio**: Update `personal`
- **Projects**: Add/edit items in `projects` (set `featured: true` for the 2-column flagship card)
- **Skills**: Add/edit items in `skills`
- **Resume**: Drop your `resume.pdf` into the `public/` directory
- **Status widget**: Update `nowPlayingOrDoing`

---

## 🚀 1-Click Free Deployment (Auto-Updates on Push)

1. Push this repository to **GitHub**.
2. Go to [Vercel](https://vercel.com) or [Netlify](https://netlify.com) and import your GitHub repository.
3. Framework preset: **Vite** (Build command: `npm run build`, Output directory: `dist`).
4. Click **Deploy**.

Any future commit or edit to `portfolioData.ts` on GitHub will automatically trigger a rebuild and update your live site in ~20 seconds.

---

## 🎨 Key Features Included

- **Dynamic Mouse-Following Radial Spotlight**: Interactive borders that react to cursor position.
- **Interactive Command Palette (`Cmd + K` / `Ctrl + K`)**: Quick keyboard navigation for recruiters and developers.
- **1-Click Copy Email**: Instant visual feedback without clunky forms.
- **ATS Resume Download Card**: Prominent one-click PDF download tile.
- **Live Clock & Status Widget**: Real-time timezone calculation and availability ping badge.
- **"Behind the Code" Deep Dive**: Expandable engineering case study detailing problem-solving and profiling results.
