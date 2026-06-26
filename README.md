# SEO Booster — In-Editor Content SEO Analyzer

> A browser-based writing editor that scores your content's SEO and suggests improvements as you type.

## Why

Most SEO tools analyze a page *after* it's published. The idea here is to shift that feedback left: give writers an editor that evaluates SEO quality *while drafting*, so problems (thin content, missing keywords, overlong titles/descriptions) are fixed before publishing rather than audited afterward. The goal is a lightweight, no-backend tool to help improve and analyze content SEO directly in the writing flow.

## Status

🔵 Prototype — a working client-side React app, but rough and feature-thin. Several dependencies are installed ahead of features that aren't wired up yet (see Stack). Last activity: 2024-11-08.

## Stack

**Implemented**
- React 18 (Create React App / `react-scripts`)
- `react-quill` — rich-text editor used as the writing surface
- `styled-components` — global styles
- Plain-JS SEO logic in `client/src/utils/seoHelper.js` (title/description/keyword extraction + improvement checks)
- `localStorage` autosave (drafts saved every 5s)

**Installed but not yet used / partially wired (planned)**
- `redux` / `react-redux` — state management (no store wired up yet)
- `react-router-dom` — routing (app currently renders a single page)
- `react-helmet` — for injecting generated `<title>`/meta tags into the document head
- `axios`, `dotenv` — point to a future backend/API (none exists yet)
- `react-dnd`, `tui-editor` — alternative editor/UX experiments

## Structure

```
SEO-Booster/
└── client/                     # Create React App frontend (no backend yet)
    ├── public/                 # index.html, favicon, logo
    └── src/
        ├── App.js              # app shell → HomePage
        ├── index.js
        ├── pages/
        │   └── HomePage.js     # Header + Editor + Footer
        ├── components/
        │   ├── Editor.js              # ReactQuill editor; drives analysis + autosave
        │   ├── SEOAnalyzer.js         # computes a 0–100 SEO score + suggestions
        │   ├── KeywordHighlighter.js  # <mark> highlights target keywords in content
        │   ├── Header.js
        │   └── Footer.js
        ├── utils/
        │   └── seoHelper.js    # title/description/keyword extraction + length checks
        └── styles/
            └── GlobalStyles.js
```

Note: the project root contains only the `client/` folder despite the name — there is no server yet.

### Run

```bash
cd client
npm install
npm start        # dev server (CRA)
npm run build    # production build
```

## Roadmap

- [ ] Move SEO scoring from hardcoded heuristics (word count, sentence count, unique-word count) toward a configurable, weighted ruleset
- [ ] Wire `react-helmet` to inject the generated title/description/keyword tags so users can preview real meta output
- [ ] Add a backend (the `axios`/`dotenv` deps hint at this) to fetch live signals — readability scoring, keyword volume, or URL-based crawling of an existing page
- [ ] Let users define their own target keywords (currently hardcoded in `Editor.js`) and surface keyword density/placement feedback
