import { createGlobalStyle } from "styled-components";

/**
 * 토큰 한 벌로 라이트·다크를 함께 운영한다.
 * 컴포넌트는 반드시 var(--*)만 참조하고, 색을 직접 쓰지 않는다.
 *
 * accent(잉크 남색)는 의도적으로 조용하다. 이 도구의 주인공은 점수이며,
 * semantic 4단계(good/fair/warn/poor)가 시선을 가져가야 한다.
 */
const GlobalStyles = createGlobalStyle`
  :root {
    /* 표면 */
    --ground:        #f2f5f7;
    --surface:       #ffffff;
    --surface-sunken: #eef2f5;

    /* 텍스트 */
    --ink:           #16202c;
    --ink-muted:     #5a6b7b;
    --ink-faint:     #8695a3;

    /* 선 */
    --line:          #d9e1e7;
    --line-strong:   #bcc9d2;

    /* accent — 물러나 있는 잉크 남색 */
    --accent:        #2f5d7c;
    --accent-weak:   #eaf1f6;

    /* semantic — 점수 4단계. accent와 별개 축이다. */
    --good:          #15794a;
    --fair:          #8a6300;
    --warn:          #b8510c;
    --poor:          #b52a30;

    /* 타입 스케일 — 5단계 (이전 0.72~0.9rem 9단계 난립을 정리) */
    --fs-xs:         0.75rem;
    --fs-sm:         0.8125rem;
    --fs-base:       0.875rem;
    --fs-xl:         1.375rem;

    /* 간격 */
    --sp-1:          0.25rem;
    --sp-2:          0.5rem;
    --sp-3:          0.75rem;
    --sp-4:          1rem;
    --sp-6:          1.5rem;

    --radius:        6px;
    --radius-lg:     10px;
    --shadow:        0 1px 2px rgba(22, 32, 44, 0.06), 0 4px 12px rgba(22, 32, 44, 0.05);

    --font-sans:     -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans KR",
                     "Malgun Gothic", Roboto, "Helvetica Neue", sans-serif;
    --font-mono:     ui-monospace, SFMono-Regular, Menlo, Consolas, "Courier New", monospace;
  }

  @media (prefers-color-scheme: dark) {
    :root {
      --ground:        #121a22;
      --surface:       #1a242e;
      --surface-sunken: #141d25;

      --ink:           #e6edf3;
      --ink-muted:     #9fb0be;
      --ink-faint:     #75879a;

      --line:          #2b3945;
      --line-strong:   #3d4e5c;

      --accent:        #7fb0d0;
      --accent-weak:   #1e2c38;

      /* 어두운 바탕에서 대비를 확보하도록 명도를 올린다 */
      --good:          #4ec98a;
      --fair:          #dcb04a;
      --warn:          #f0894a;
      --poor:          #f27279;

      --shadow:        0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.3);
    }
  }

  /* 사용자가 토글로 고른 테마는 OS 설정을 양방향으로 덮는다 */
  :root[data-theme="light"] {
    --ground: #f2f5f7;  --surface: #ffffff;  --surface-sunken: #eef2f5;
    --ink: #16202c;     --ink-muted: #5a6b7b; --ink-faint: #8695a3;
    --line: #d9e1e7;    --line-strong: #bcc9d2;
    --accent: #2f5d7c;  --accent-weak: #eaf1f6;
    --good: #15794a;    --fair: #8a6300;      --warn: #b8510c;  --poor: #b52a30;
    --shadow: 0 1px 2px rgba(22, 32, 44, 0.06), 0 4px 12px rgba(22, 32, 44, 0.05);
  }

  :root[data-theme="dark"] {
    --ground: #121a22;  --surface: #1a242e;  --surface-sunken: #141d25;
    --ink: #e6edf3;     --ink-muted: #9fb0be; --ink-faint: #75879a;
    --line: #2b3945;    --line-strong: #3d4e5c;
    --accent: #7fb0d0;  --accent-weak: #1e2c38;
    --good: #4ec98a;    --fair: #dcb04a;      --warn: #f0894a;  --poor: #f27279;
    --shadow: 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.3);
  }

  *, *::before, *::after { box-sizing: border-box; }

  html { -webkit-text-size-adjust: 100%; }

  body {
    margin: 0;
    background-color: var(--ground);
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: var(--fs-base);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6 { margin: 0; text-wrap: balance; }

  a {
    color: var(--accent);
    text-decoration: none;
  }
  a:hover { text-decoration: underline; }

  code, kbd, samp { font-family: var(--font-mono); }

  /* 키보드 사용자에게 초점을 반드시 보여준다 (이전엔 focus 스타일이 없었다) */
  :focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
    border-radius: 3px;
  }

  /* 화면에는 없지만 스크린리더는 읽어야 하는 문구 */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }

  /* react-quill-new 표면을 토큰에 맞춘다 */
  .ql-toolbar.ql-snow,
  .ql-container.ql-snow {
    border-color: var(--line);
  }
  .ql-toolbar.ql-snow {
    background: var(--surface-sunken);
    border-radius: var(--radius) var(--radius) 0 0;
  }
  .ql-container.ql-snow {
    background: var(--surface);
    border-radius: 0 0 var(--radius) var(--radius);
    font-family: var(--font-sans);
    font-size: var(--fs-base);
  }
  .ql-editor { min-height: 320px; color: var(--ink); }
  .ql-editor.ql-blank::before { color: var(--ink-faint); font-style: normal; }
  .ql-snow .ql-stroke { stroke: var(--ink-muted); }
  .ql-snow .ql-fill   { fill: var(--ink-muted); }
  .ql-snow .ql-picker { color: var(--ink-muted); }
`;

export default GlobalStyles;
