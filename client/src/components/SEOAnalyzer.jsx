// SEO 분석 결과 표시 — 게이지 + 항목별 체크 + 제목 구조 트리
import React from "react";

const getScoreColor = (score) => {
  if (score >= 80) return "#22c55e";
  if (score >= 60) return "#eab308";
  if (score >= 40) return "#f97316";
  return "#ef4444";
};

const ScoreGauge = ({ score }) => {
  const r = 40;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);
  const color = getScoreColor(score);
  return (
    <div style={{ textAlign: "center", margin: "0.5rem 0 0.25rem" }}>
      <svg width="100" height="100" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#e5e7eb" strokeWidth="8" />
        <circle
          cx="50" cy="50" r={r}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
          style={{ transition: "stroke-dashoffset 0.4s ease" }}
        />
        <text x="50" y="47" textAnchor="middle" fill={color} fontSize="20" fontWeight="bold">
          {score}
        </text>
        <text x="50" y="62" textAnchor="middle" fill="#9ca3af" fontSize="10">
          /100
        </text>
      </svg>
      <p style={{ fontSize: "0.78rem", color: "#9ca3af", margin: 0 }}>SEO 점수</p>
    </div>
  );
};

const CheckRow = ({ check }) => {
  const color = check.passed ? "#22c55e" : "#ef4444";
  return (
    <div style={{ marginBottom: "0.45rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.83rem" }}>
        <span style={{ color: "#374151" }}>
          <span style={{ color, fontWeight: "bold" }}>{check.passed ? "✓" : "✗"}</span>{" "}
          {check.label}
        </span>
        <span style={{ color: "#9ca3af", fontSize: "0.72rem", flexShrink: 0 }}>
          {check.weight}pt
        </span>
      </div>
      {!check.passed && (
        <p style={{ fontSize: "0.76rem", color: "#6b7280", margin: "2px 0 0 14px" }}>
          {check.hint}
        </p>
      )}
    </div>
  );
};

const HeadingTree = ({ headings }) => {
  if (!headings || headings.length === 0) {
    return (
      <p style={{ fontSize: "0.82rem", color: "#9ca3af" }}>제목 태그(H1~H6) 없음</p>
    );
  }
  return (
    <div>
      {headings.map((h, i) => (
        <div
          key={i}
          style={{
            marginLeft: `${(h.level - 1) * 14}px`,
            fontSize: "0.8rem",
            color: h.level === 1 ? "#1f2937" : "#6b7280",
            fontWeight: h.level <= 2 ? "600" : "normal",
            marginBottom: "3px",
            display: "flex",
            gap: "6px",
          }}
        >
          <span style={{ color: "#9ca3af", flexShrink: 0 }}>H{h.level}</span>
          <span>{h.text.length > 52 ? h.text.slice(0, 52) + "…" : h.text}</span>
        </div>
      ))}
    </div>
  );
};

const SectionTitle = ({ children }) => (
  <h4
    style={{
      fontSize: "0.83rem",
      color: "#374151",
      fontWeight: "600",
      borderBottom: "1px solid #e5e7eb",
      paddingBottom: "4px",
      margin: "0 0 0.5rem",
    }}
  >
    {children}
  </h4>
);

const GROUPS = [
  { label: "콘텐츠 품질", ids: ["content", "length", "sentences", "variety"] },
  { label: "메타 정보", ids: ["title", "description", "keywords"] },
];

const getDensityColor = (density) => {
  if (density >= 0.5 && density <= 3) return "#22c55e";
  if ((density >= 0.1 && density < 0.5) || (density > 3 && density <= 5)) return "#eab308";
  return "#ef4444";
};

const KeywordDensityRow = ({ keyword, count, density }) => {
  const color = getDensityColor(density);
  const barWidth = Math.min(density * 20, 100); // 5%를 100%로 정규화
  return (
    <div style={{ marginBottom: "0.5rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", marginBottom: "2px" }}>
        <span style={{ color: "#374151", fontWeight: "500" }}>{keyword}</span>
        <span style={{ color, fontFamily: "monospace", fontSize: "0.75rem" }}>
          {count}회 · {density.toFixed(2)}%
        </span>
      </div>
      <div style={{ background: "#f3f4f6", borderRadius: "2px", height: "4px" }}>
        <div
          style={{
            width: `${barWidth}%`,
            height: "100%",
            background: color,
            borderRadius: "2px",
            transition: "width 0.3s ease",
          }}
        />
      </div>
    </div>
  );
};

const SEOAnalyzer = ({ analysis }) => {
  if (!analysis) return null;
  const { score, checks, tags, headings, stats, keywordDensity } = analysis;

  return (
    <div style={{ fontFamily: "sans-serif", fontSize: "0.85rem" }}>
      <ScoreGauge score={score} />

      <p style={{ textAlign: "center", fontSize: "0.78rem", color: "#9ca3af", margin: "0 0 1rem" }}>
        {stats.wordCount}단어 · {stats.sentenceCount}문장 · {stats.uniqueCount}고유어
      </p>

      {GROUPS.map((g) => {
        const groupChecks = checks.filter((c) => g.ids.includes(c.id));
        return (
          <div key={g.label} style={{ marginBottom: "1.1rem" }}>
            <SectionTitle>{g.label}</SectionTitle>
            {groupChecks.map((c) => <CheckRow key={c.id} check={c} />)}
          </div>
        );
      })}

      <div style={{ marginBottom: "1.1rem" }}>
        <SectionTitle>제목 구조 (H1~H6)</SectionTitle>
        <HeadingTree headings={headings} />
      </div>

      {keywordDensity && Object.keys(keywordDensity).length > 0 && (
        <div style={{ marginBottom: "1.1rem" }}>
          <SectionTitle>키워드 밀도 (0.5~3% 적정)</SectionTitle>
          {Object.entries(keywordDensity).map(([kw, { count, density }]) => (
            <KeywordDensityRow key={kw} keyword={kw} count={count} density={density} />
          ))}
        </div>
      )}

      <div>
        <SectionTitle>추출된 메타 태그</SectionTitle>
        <p style={{ margin: "0 0 4px", fontSize: "0.8rem" }}>
          <strong>제목</strong>{" "}
          <span style={{ color: "#9ca3af" }}>({tags.title.length}자)</span>{" "}
          {tags.title || <em style={{ color: "#9ca3af" }}>없음</em>}
        </p>
        <p style={{ margin: "0 0 4px", fontSize: "0.8rem" }}>
          <strong>설명</strong>{" "}
          <span style={{ color: "#9ca3af" }}>({tags.description.length}자)</span>{" "}
          {tags.description || <em style={{ color: "#9ca3af" }}>없음</em>}
        </p>
        <p style={{ margin: 0, fontSize: "0.8rem" }}>
          <strong>키워드</strong>{" "}
          {tags.keywords.length ? tags.keywords.join(", ") : <em style={{ color: "#9ca3af" }}>없음</em>}
        </p>
      </div>
    </div>
  );
};

export default SEOAnalyzer;
