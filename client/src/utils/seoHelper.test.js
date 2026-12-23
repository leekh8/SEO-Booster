import {
  stripHtml,
  extractTitle,
  extractDescription,
  extractKeywords,
  extractHeadings,
  calculateKeywordDensity,
  analyzeContent,
} from "./seoHelper";

describe("stripHtml", () => {
  test("태그와 엔티티를 제거하고 공백을 정규화한다", () => {
    expect(stripHtml("<p>hello&nbsp;<b>world</b></p>")).toBe("hello world");
  });
  test("인라인 태그는 단어를 나누지 않는다", () => {
    expect(stripHtml("<p>검<strong>색엔진</strong> 최적화</p>")).toBe("검색엔진 최적화");
  });
  test("엔티티를 한 번만 푼다", () => {
    expect(stripHtml("<p>&amp;lt;div&amp;gt;</p>")).toBe("&lt;div&gt;");
  });
  test("빈 입력은 빈 문자열", () => {
    expect(stripHtml("")).toBe("");
    expect(stripHtml(null)).toBe("");
  });
});

describe("extractKeywords", () => {
  test("빈도순 상위 키워드를 반환하고 불용어를 제외한다", () => {
    const kws = extractKeywords("react react seo the the the content");
    expect(kws[0]).toBe("react"); // 최빈
    expect(kws).not.toContain("the"); // 불용어 제외
  });
  test("한글 단어도 추출한다", () => {
    const kws = extractKeywords("검색엔진 최적화 검색엔진 콘텐츠");
    expect(kws).toContain("검색엔진");
  });
});

describe("extractTitle / extractDescription", () => {
  test("첫 유의미 줄이 제목, 이후가 설명", () => {
    const text = "제목 줄\n설명 문장입니다.";
    expect(extractTitle(text)).toBe("제목 줄");
    expect(extractDescription(text)).toBe("설명 문장입니다.");
  });
  test("제목은 60자로 제한", () => {
    expect(extractTitle("a".repeat(80)).length).toBe(60);
  });
});

describe("extractHeadings", () => {
  test("H1~H6 태그를 순서대로 추출한다", () => {
    const html = "<h1>제목</h1><h2>소제목</h2><h3>하위 항목</h3>";
    const r = extractHeadings(html);
    expect(r).toHaveLength(3);
    expect(r[0]).toEqual({ level: 1, text: "제목" });
    expect(r[1]).toEqual({ level: 2, text: "소제목" });
    expect(r[2]).toEqual({ level: 3, text: "하위 항목" });
  });
  test("빈 입력은 빈 배열", () => {
    expect(extractHeadings("")).toEqual([]);
    expect(extractHeadings(null)).toEqual([]);
  });
  test("태그 안 인라인 HTML을 제거한다", () => {
    const html = "<h1><strong>굵은 제목</strong></h1><h2><em>기울임</em> 소제목</h2>";
    const r = extractHeadings(html);
    expect(r[0].text).toBe("굵은 제목");
    expect(r[1].text).toBe("기울임 소제목");
  });
});

describe("calculateKeywordDensity", () => {
  test("키워드 출현 횟수와 밀도를 반환한다", () => {
    const text = "react react react seo seo content";
    const result = calculateKeywordDensity(text, ["react", "seo"]);
    expect(result["react"].count).toBe(3);
    expect(result["react"].density).toBeCloseTo((3 / 6) * 100, 1);
    expect(result["seo"].count).toBe(2);
  });
  test("빈 입력은 빈 객체", () => {
    expect(calculateKeywordDensity("", ["react"])).toEqual({});
    expect(calculateKeywordDensity("text", [])).toEqual({});
  });
  test("대소문자 무시(소문자화 후 계산)", () => {
    const text = "React react REACT";
    const result = calculateKeywordDensity(text, ["react"]);
    expect(result["react"].count).toBe(3);
  });
});

describe("analyzeContent", () => {
  test("빈 콘텐츠는 낮은 점수와 다수 제안", () => {
    const r = analyzeContent("");
    expect(r.score).toBe(0);
    expect(r.suggestions.length).toBeGreaterThan(0);
  });

  test("가중치 합은 100 (모두 통과 시 만점 도달 가능)", () => {
    const total = analyzeContent("").checks.reduce((s, c) => s + c.weight, 0);
    expect(total).toBe(100);
  });

  test("풍부한 콘텐츠는 만점", () => {
    // 제목(10~60자) + 고유 100+ 단어 + 300+ 단어 + 5+ 문장 + 설명 50~160자
    const title = "검색 엔진 최적화를 위한 콘텐츠 작성 완벽 가이드";
    const uniqueWords = Array.from({ length: 320 }, (_, i) => `word${i}`);
    // 문장 5개 이상 + 설명 길이 확보
    const body =
      "이 글은 SEO 콘텐츠 작성 방법을 설명합니다. 검색 노출을 높이는 실전 팁을 다룹니다. " +
      "제목과 설명 길이를 맞추는 방법도 포함합니다. 키워드 배치 전략을 소개합니다. 마지막으로 점검 체크리스트를 제공합니다. " +
      uniqueWords.join(" ");
    const html = `${title}\n${body}`;
    const r = analyzeContent(html);
    expect(r.score).toBe(100);
    expect(r.suggestions.length).toBe(0);
  });

  test("제목이 너무 길면 title 체크 실패", () => {
    const r = analyzeContent("a".repeat(70) + "\n짧은 본문");
    const titleCheck = r.checks.find((c) => c.id === "title");
    expect(titleCheck.passed).toBe(false);
  });
});
