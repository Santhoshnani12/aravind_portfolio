# Aravindh Thoti — Portfolio

An editorial-minimal personal portfolio. Built with React + Vite + Tailwind + Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Editing content

**All content lives in `src/portfolio.jsx` inside the `data` object at the top of the file.**

Things you can swap by editing only this object:
- Name, role, tagline, location
- About paragraphs
- Skills (grouped)
- Experience (jobs + bullets)
- Projects (add more featured/non-featured)
- Education
- Certifications (currently has placeholders — replace with real ones)
- Contact info, socials
- `photoUrl` — the hero portrait
- `resumeUrl` — path to your CV PDF

## Adding the hero photo

1. Drop your image into `public/` (e.g., `public/aravindh.jpg`)
2. In `src/portfolio.jsx`, change `photoUrl` to `"/aravindh.jpg"`

The duotone filter is applied automatically — any photo will look on-brand.

## Adding the resume PDF

1. Drop the file in `public/` and rename to `resume.pdf`
2. The download button already points to `/resume.pdf` — no code changes needed

## Deploy to Vercel

The fastest way:

1. Push this folder to GitHub (create a new repo on github.com, then):
   ```bash
   cd ~/Documents/DevOps/portfolio
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com), sign in with GitHub
3. Click "Add New Project" → Select your portfolio repo
4. Vercel auto-detects Vite. Just click **Deploy**.
5. Done — you'll get a `your-project.vercel.app` URL in ~1 minute.

To use a custom domain (e.g., `aravindhthoti.com`), add it in Vercel project settings.

## Easter egg

Click the logo (top left) **5 times in a row** to enable retro pixel mode.
Click it once again to exit.

## Theme toggle

Top-right circle. Smoothly transitions between warm-paper light and ink dark.

## Project structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf          ← drop your CV here
├── src/
│   ├── App.jsx             ← just imports Portfolio
│   ├── portfolio.jsx       ← MAIN FILE — all design + data
│   ├── index.css           ← Tailwind + cursor styles
│   └── main.jsx            ← React entrypoint
├── index.html              ← SEO meta tags
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── vercel.json
```
