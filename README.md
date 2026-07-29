# Global Academy — Website

A React + Vite website for Global Academy, Bardibas-1, Mahottari, Nepal.

## Run it locally

You'll need [Node.js](https://nodejs.org) 18 or newer installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`) in your browser.

## Build for production

```bash
npm run build
```

This outputs a static, deployable site into the `dist/` folder. You can upload
that folder to any static host — Netlify, Vercel, GitHub Pages, cPanel, etc.

To preview the production build locally:

```bash
npm run preview
```

## Project structure

```
global-academy-website/
├── index.html            # HTML entry point
├── package.json          # dependencies & scripts
├── vite.config.js        # build tool config
├── public/
│   └── favicon.jpg       # browser tab icon (school emblem)
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx           # the entire website (all sections)
    ├── index.css          # minimal global reset
    └── assets/
        ├── hero-campus.jpg   # courtyard group photo
        └── emblem.jpg        # school emblem
```

## Where to edit content

Everything lives in `src/App.jsx`. Near the top of the file you'll find a few
arrays that hold most of the editable copy:

- `wings` — the three academic wing cards (Basic Level, Secondary Level, Arts & Culture)
- `pillars` — the four "why us" cards under About
- `admissionSteps` — the four-step admissions timeline
- `testimonials` — the three parent/alumni quotes

The contact details (address, phone, email) appear in the **Contact** and
**Footer** sections further down the same file — search for
`+977 980-1674620` to find every place it's used.

## Notes

- Colors, fonts, and all styling live in a single `<style>` block inside
  `App.jsx` — search for the CSS variable names (`--blue`, `--magenta`,
  `--marigold`) to retheme the site.
- Icons come from [lucide-react](https://lucide.dev/) — swap any icon by
  importing a different one from that package.
- The photos in `src/assets/` are the ones supplied for this project. Replace
  them with higher-resolution or additional photos any time — just keep the
  same filenames, or update the `import` lines at the top of `App.jsx`.
