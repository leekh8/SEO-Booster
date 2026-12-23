// SEO 분석 엔진 — 순수 함수. 콘텐츠(HTML)를 받아 통합 점수·항목별 체크·추출 태그를 반환한다.
// UI(SEOAnalyzer)는 이 결과를 표시만 한다.

// ReactQuill이 넘기는 HTML 문자열에서 순수 텍스트만 추출한다.
// 블록 요소(<p>,<br> 등)는 줄바꿈으로 보존해 제목/설명(줄 단위) 추출이 가능하게 한다.
export const stripHtml = (html) => {
  if (!html) return "";
  return html
    .replace(/<\/(p|div|h[1-6]|li|blockquote|tr)\s*>/gi, "\n") // 블록 종료 → 줄바꿈
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(td|th)\s*>/gi, " ") // 표 칸 경계 → 공백
    // 나머지(인라인) 태그는 공백 없이 지운다. 공백으로 바꾸면 검<strong>색엔진</strong> 이 두 단어가 됐다.
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    // &amp; 는 마지막에 푼다. 먼저 풀면 &amp;lt; 가 &lt; 를 거쳐 < 로 두 번 풀렸다.
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&amp;/gi, "&")
    .replace(/[ \t\f\v]+/g, " ") // 가로 공백만 축약 (줄바꿈 보존)
    .replace(/\n[ \t]*\n+/g, "\n") // 빈 줄 축약
    .replace(/[ \t]*\n[ \t]*/g, "\n") // 줄 경계 공백 정리
    .trim();
};

// HTML에서 H1~H6 태그를 순서대로 추출 → [{level, text}]
export const extractHeadings = (html) => {
  if (!html) return [];
  const result = [];
  const regex = /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi;
  let m;
  while ((m = regex.exec(html)) !== null) {
    const text = m[2].replace(/<[^>]*>/g, "").replace(/&nbsp;/gi, " ").trim();
    if (text) result.push({ level: parseInt(m[1]), text });
  }
  return result;
};

// 흔한 불용어(영어) — 키워드 후보에서 제외
const STOPWORDS = new Set([
  "the", "and", "for", "are", "but", "not", "you", "your", "with", "this",
  "that", "from", "have", "has", "was", "were", "will", "can", "all", "any",
  "one", "our", "out", "use", "how", "why", "who", "その", "것", "수", "등",
]);

// 단어 토큰화 — 유니코드(한글 포함) 대응. 양끝 문장부호 제거, 소문자화.
const tokenize = (text) =>
  text
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ""))
    .filter(Boolean);

// 제목: 첫 유의미 줄(최대 60자)
export const extractTitle = (text) => {
  const first = text.split("\n").map((l) => l.trim()).find((l) => l.length > 0);
  return (first || "").slice(0, 60);
};

// 설명: 제목 이후 본문 앞부분(최대 160자)
export const extractDescription = (text) => {
  const parts = text.split("\n").map((l) => l.trim()).filter(Boolean);
  return parts.slice(1).join(" ").slice(0, 160);
};

// 키워드: 빈도 상위 N개(불용어·2자 미만 제외)
export const extractKeywords = (text, limit = 5) => {
  const counts = {};
  tokenize(text).forEach((w) => {
    if (w.length < 2 || STOPWORDS.has(w)) return;
    counts[w] = (counts[w] || 0) + 1;
  });
  return Object.keys(counts)
    .sort((a, b) => counts[b] - counts[a])
    .slice(0, limit);
};

// 키워드 밀도: 각 키워드의 출현 횟수·밀도(%) 반환
// 0.5~3%: 적정 / 3~5%: 과밀화 주의 / 5%+: 과밀화 경고
export const calculateKeywordDensity = (text, keywords) => {
  if (!text || !keywords.length) return {};
  const words = tokenize(text);
  const total = words.length;
  if (!total) return {};
  const result = {};
  keywords.forEach((kw) => {
    const count = words.filter((w) => w === kw).length;
    result[kw] = { count, density: (count / total) * 100 };
  });
  return result;
};

// 통합 분석: 점수(0~100) + 항목별 체크 + 추출 태그 + 통계 + 제목 구조
export const analyzeContent = (html) => {
  const text = stripHtml(html);
  const words = text ? text.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const sentenceCount = text
    ? text.split(/[.!?。]+/).filter((s) => s.trim().length > 0).length
    : 0;
  const uniqueCount = new Set(words.map((w) => w.toLowerCase())).size;

  // 원본 길이(체크용)와 잘라낸 태그 값(메타용)을 분리 —
  // 잘라낸 값으로 상한을 재면 "너무 김" 경고가 영원히 통과해버린다.
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const rawTitle = lines[0] || "";
  const rawDescription = lines.slice(1).join(" ");
  const title = rawTitle.slice(0, 60);
  const description = rawDescription.slice(0, 160);
  const keywords = extractKeywords(text);
  const headings = extractHeadings(html);
  const keywordDensity = calculateKeywordDensity(text, keywords);

  const checks = [
    {
      id: "content",
      label: "콘텐츠 존재",
      weight: 10,
      passed: wordCount > 0,
      hint: "내용을 입력해 SEO 분석을 시작하세요.",
    },
    {
      id: "length",
      label: "충분한 분량 (300+ 단어)",
      weight: 20,
      passed: wordCount >= 300,
      hint: `본문이 짧습니다. 최소 300단어를 권장합니다. (현재 ${wordCount}단어)`,
    },
    {
      id: "sentences",
      label: "문장 구성 (5+ 문장)",
      weight: 15,
      passed: sentenceCount >= 5,
      hint: "문장을 더 추가해 내용을 풍부하게 만드세요.",
    },
    {
      id: "variety",
      label: "어휘 다양성 (고유 100+ 단어)",
      weight: 15,
      passed: uniqueCount >= 100,
      hint: "더 다양한 표현을 사용해 콘텐츠 품질을 높이세요.",
    },
    {
      id: "title",
      label: "제목 길이 (10~60자)",
      weight: 15,
      passed: rawTitle.length >= 10 && rawTitle.length <= 60,
      hint:
        rawTitle.length < 10
          ? "제목(첫 줄)이 너무 짧습니다. 10자 이상을 권장합니다."
          : `제목이 60자를 넘습니다(${rawTitle.length}자). 검색결과에서 잘리니 줄이세요.`,
    },
    {
      id: "description",
      label: "설명 분량 (50자+)",
      weight: 15,
      passed: rawDescription.length >= 50,
      hint: "제목 다음 본문이 부족합니다. 설명이 될 문장을 50자 이상 작성하세요.",
    },
    {
      id: "keywords",
      label: "핵심 키워드 (3+)",
      weight: 10,
      passed: keywords.length >= 3,
      hint: "핵심 키워드가 부족합니다. 주제어를 더 포함해 보세요.",
    },
  ];

  const score = checks.filter((c) => c.passed).reduce((s, c) => s + c.weight, 0);
  const suggestions = checks.filter((c) => !c.passed).map((c) => c.hint);

  return {
    score,
    checks,
    suggestions,
    tags: { title, description, keywords },
    stats: { wordCount, sentenceCount, uniqueCount },
    headings,
    keywordDensity,
  };
};
