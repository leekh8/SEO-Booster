# SEO Booster — In-Editor Content SEO Analyzer

> A browser-based writing editor that scores your content's SEO and suggests improvements as you type.

## Why

Most SEO tools analyze a page *after* it's published. The idea here is to shift that feedback left: give writers an editor that evaluates SEO quality *while drafting*, so problems (thin content, missing keywords, overlong titles/descriptions) are fixed before publishing rather than audited afterward. The goal is a lightweight, no-backend tool to help improve and analyze content SEO directly in the writing flow.

## Status

🔵 Prototype — a working client-side React app. The **SEO analysis engine was reworked (2026-07-13)** into a single unified, weighted 0–100 scorer that also surfaces the extracted title/description/keywords in the UI (previously computed but never rendered). Several dependencies remain installed ahead of features that aren't wired up yet (see Stack).

## Stack

**Implemented**
- React 18 + **Vite 5** (migrated from CRA/`react-scripts` on 2026-07-13) — Vitest for tests
- `react-quill` — rich-text editor used as the writing surface
- `styled-components` — global styles
- **Unified SEO engine** in `client/src/utils/seoHelper.js` — `analyzeContent(html)` returns a weighted 0–100 score, per-check pass/fail with Korean hints, and extracted `{title, description, keywords}`. Unicode-aware tokenizer (handles Korean). Covered by unit tests (`seoHelper.test.js`)
- `SEOAnalyzer` renders the engine result (score + checks + extracted tags); `KeywordHighlighter` highlights the **auto-extracted** keywords (no longer hardcoded)
- `localStorage` autosave (drafts saved every 5s, restored on load)

> Note: unused deps (`redux`, `react-redux`, `react-router-dom`, `react-helmet`, `axios`, `dotenv`, `react-dnd`, `tui-editor`, `web-vitals`) were removed in the CRA→Vite migration (they were never imported). Re-add them when a feature actually needs them.

## Structure

```
SEO-Booster/
└── client/                     # Vite frontend (no backend yet)
    ├── index.html              # Vite entry (app root)
    ├── vite.config.js          # Vite + Vitest config
    ├── public/                 # favicon, logo (static assets)
    └── src/
        ├── App.jsx             # app shell → HomePage
        ├── index.jsx
        ├── pages/
        │   └── HomePage.jsx    # Header + Editor + Footer
        ├── components/
        │   ├── Editor.jsx             # ReactQuill editor; calls the engine (useMemo) + autosave
        │   ├── SEOAnalyzer.jsx        # presentational — renders engine result (score/checks/tags)
        │   ├── KeywordHighlighter.jsx # <mark> highlights auto-extracted keywords (regex-escaped)
        │   ├── Header.jsx
        │   └── Footer.jsx
        ├── utils/
        │   ├── seoHelper.js       # unified analysis engine (score + checks + tag extraction) — pure JS
        │   └── seoHelper.test.js  # engine unit tests (Vitest)
        └── styles/
            └── GlobalStyles.js
```

Note: the project root contains only the `client/` folder despite the name — there is no server yet.

### Run

```bash
cd client
npm install
npm run dev      # dev server → http://localhost:3000
npm run build    # production build → build/
npm test         # unit tests (Vitest)
```

## Roadmap

- [x] Move SEO scoring toward a weighted ruleset — done: 7 weighted checks summing to 100 (`analyzeContent`)
- [x] Auto-extract keywords instead of hardcoding — done: frequency-based, Unicode-aware
- [ ] Wire `react-helmet` (→ `react-helmet-async`) to inject the generated title/description/keyword tags so users can preview real meta output
- [ ] Surface keyword **density/placement** feedback (extraction done; density scoring pending)
- [ ] Modernize toolchain: CRA → Vite, drop unused deps (`axios`, `redux`, `react-dnd`, `tui-editor`, …)
- [ ] Add a backend to fetch live signals — readability scoring, keyword volume, or URL-based crawling

## Changelog

### 2026-07-13 — CRA → Vite 현대화
- 빌드/개발 서버 `react-scripts` → **Vite 5**, 테스트 러너 → **Vitest** (엔진 테스트 10종 그대로 통과)
- JSX 포함 파일 8개를 `.jsx`로 정리(Vite/Rollup JSX 파싱), `public/index.html` → 루트 `index.html`(`%PUBLIC_URL%` 제거·없는 파일 참조 정리)
- **미사용 의존성 9개 제거**(redux, react-redux, react-router-dom, react-helmet, axios, dotenv, react-dnd, tui-editor, web-vitals) — 설치 경량화
- 출력 경로 `build/` 유지(배포 호환), 검증: 빌드 성공 + dev 서버 라이브 렌더(점수·체크·추출 태그·키워드 하이라이트 정상)

### 2026-07-13 — 분석 엔진 통합·수리
- 유령 출력 수정: `Editor`가 계산만 하고 렌더하지 않던 제목/설명/키워드 개선점을 `SEOAnalyzer`에 표시
- 점수 재설계: 최대 80점(→`/100` 오표기)이던 것을 가중치 합 100의 통합 스코어로 교체(메타+콘텐츠)
- 키워드 하드코딩(`["SEO","React","content"]`) 제거 → 콘텐츠 기반 자동 추출(정규식 이스케이프)
- 한글 대응 토크나이저, 제안 문구 한글 통일, 제목 상한 경고 도달 가능하도록 원본 길이로 판정
- `seoHelper.test.js` 단위 테스트 추가 (엔진 로직 15종 검증)
