// 분석 엔진(seoHelper.analyzeContent)의 결과를 표시만 하는 컴포넌트.
import React from "react";

const SEOAnalyzer = ({ analysis }) => {
  if (!analysis) return null;
  const { score, checks, tags } = analysis;

  return (
    <div className="seo-analyzer">
      <h3>SEO 점수: {score}/100</h3>

      <ul className="seo-checks">
        {checks.map((c) => (
          <li key={c.id} className={c.passed ? "seo-check--pass" : "seo-check--fail"}>
            <span aria-hidden="true">{c.passed ? "✅" : "⚠️"}</span> {c.label}
            {!c.passed && <span className="seo-check-hint"> — {c.hint}</span>}
          </li>
        ))}
      </ul>

      <div className="seo-tags">
        <h4>추출된 메타 태그</h4>
        <p>
          <strong>제목</strong> ({tags.title.length}자): {tags.title || "—"}
        </p>
        <p>
          <strong>설명</strong> ({tags.description.length}자): {tags.description || "—"}
        </p>
        <p>
          <strong>키워드</strong>: {tags.keywords.length ? tags.keywords.join(", ") : "—"}
        </p>
      </div>
    </div>
  );
};

export default SEOAnalyzer;
