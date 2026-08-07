// SEO 분석 결과 표시 — 게이지 + 항목별 체크 + 제목 구조 트리
import React from "react";
import styled from "styled-components";

/** 점수를 semantic 토큰 이름으로 옮긴다. 색값을 컴포넌트에 두지 않기 위함. */
const scoreTone = (score) => {
  if (score >= 80) return "good";
  if (score >= 60) return "fair";
  if (score >= 40) return "warn";
  return "poor";
};

/** 키워드 밀도 0.5~3%가 적정. 벗어난 정도에 따라 단계를 매긴다. */
const densityTone = (density) => {
  if (density >= 0.5 && density <= 3) return "good";
  if ((density >= 0.1 && density < 0.5) || (density > 3 && density <= 5)) return "fair";
  return "poor";
};

const Panel = styled.div`
  font-size: var(--fs-base);
`;

/* 게이지를 보지 않아도 주변시로 상태가 읽히도록, 패널 머리에 상태 띠를 둔다. */
const Stripe = styled.div`
  height: 3px;
  border-radius: 2px;
  background: var(--${(p) => p.$tone});
  margin-bottom: var(--sp-3);
`;

const GaugeWrap = styled.div`
  text-align: center;
  margin: var(--sp-2) 0 var(--sp-1);

  svg { display: block; margin: 0 auto; }
`;

const GaugeArc = styled.circle`
  transition: stroke-dashoffset 0.4s ease;
`;

const GaugeLabel = styled.p`
  font-size: var(--fs-xs);
  color: var(--ink-faint);
  margin: 0;
`;

const Stats = styled.p`
  text-align: center;
  font-size: var(--fs-xs);
  color: var(--ink-faint);
  margin: 0 0 var(--sp-4);
  font-variant-numeric: tabular-nums;
`;

const Section = styled.section`
  margin-bottom: var(--sp-4);

  &:last-child { margin-bottom: 0; }
`;

const SectionTitle = styled.h4`
  font-size: var(--fs-sm);
  color: var(--ink-muted);
  font-weight: 600;
  letter-spacing: 0.02em;
  border-bottom: 1px solid var(--line);
  padding-bottom: var(--sp-1);
  margin: 0 0 var(--sp-2);
`;

const CheckList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

const CheckItem = styled.li`
  margin-bottom: var(--sp-2);

  &:last-child { margin-bottom: 0; }
`;

const CheckHead = styled.div`
  display: flex;
  justify-content: space-between;
  gap: var(--sp-2);
  font-size: var(--fs-sm);
  color: var(--ink);
`;

const Mark = styled.span`
  color: var(--${(p) => (p.$passed ? "good" : "poor")});
  font-weight: 700;
  margin-right: var(--sp-1);
`;

const Weight = styled.span`
  color: var(--ink-faint);
  font-size: var(--fs-xs);
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
`;

const Hint = styled.p`
  font-size: var(--fs-xs);
  color: var(--ink-muted);
  margin: var(--sp-1) 0 0 1.1em;
`;

const HeadingRow = styled.div`
  display: flex;
  gap: var(--sp-2);
  font-size: var(--fs-sm);
  color: var(--${(p) => (p.$level === 1 ? "ink" : "ink-muted")});
  font-weight: ${(p) => (p.$level <= 2 ? 600 : 400)};
  margin-left: ${(p) => (p.$level - 1) * 14}px;
  margin-bottom: 3px;
`;

const HeadingTag = styled.span`
  color: var(--ink-faint);
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
`;

const Empty = styled.p`
  font-size: var(--fs-sm);
  color: var(--ink-faint);
  margin: 0;
`;

const DensityRow = styled.div`
  margin-bottom: var(--sp-2);
`;

const DensityHead = styled.div`
  display: flex;
  justify-content: space-between;
  gap: var(--sp-2);
  font-size: var(--fs-sm);
  margin-bottom: 2px;
`;

const DensityValue = styled.span`
  color: var(--${(p) => p.$tone});
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
`;

const Bar = styled.div`
  background: var(--surface-sunken);
  border-radius: 2px;
  height: 4px;
  overflow: hidden;
`;

const BarFill = styled.div`
  width: ${(p) => p.$width}%;
  height: 100%;
  background: var(--${(p) => p.$tone});
  border-radius: 2px;
  transition: width 0.3s ease;
`;

const TagLine = styled.p`
  margin: 0 0 var(--sp-1);
  font-size: var(--fs-sm);
  word-break: break-word;

  &:last-child { margin-bottom: 0; }
`;

const Faint = styled.span`
  color: var(--ink-faint);
  font-variant-numeric: tabular-nums;
`;

const ScoreGauge = ({ score }) => {
  const r = 40;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);
  const tone = scoreTone(score);

  return (
    <GaugeWrap>
      <svg
        width="100"
        height="100"
        viewBox="0 0 100 100"
        role="img"
        aria-label={`SEO 점수 100점 만점에 ${score}점`}
      >
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--line)" strokeWidth="8" />
        <GaugeArc
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={`var(--${tone})`}
          strokeWidth="8"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
        />
        <text
          x="50"
          y="47"
          textAnchor="middle"
          fill={`var(--${tone})`}
          fontSize="22"
          fontWeight="700"
        >
          {score}
        </text>
        <text x="50" y="62" textAnchor="middle" fill="var(--ink-faint)" fontSize="10">
          /100
        </text>
      </svg>
      <GaugeLabel>SEO 점수</GaugeLabel>
    </GaugeWrap>
  );
};

const CheckRow = ({ check }) => (
  <CheckItem>
    <CheckHead>
      <span>
        <Mark $passed={check.passed} aria-hidden="true">
          {check.passed ? "✓" : "✗"}
        </Mark>
        <span className="sr-only">{check.passed ? "통과: " : "미흡: "}</span>
        {check.label}
      </span>
      <Weight>{check.weight}pt</Weight>
    </CheckHead>
    {!check.passed && <Hint>{check.hint}</Hint>}
  </CheckItem>
);

const HeadingTree = ({ headings }) => {
  if (!headings || headings.length === 0) {
    return <Empty>제목 태그(H1~H6) 없음</Empty>;
  }
  return (
    <div>
      {headings.map((h, i) => (
        <HeadingRow key={i} $level={h.level}>
          <HeadingTag>H{h.level}</HeadingTag>
          <span>{h.text.length > 52 ? h.text.slice(0, 52) + "…" : h.text}</span>
        </HeadingRow>
      ))}
    </div>
  );
};

const KeywordDensityRow = ({ keyword, count, density }) => {
  const tone = densityTone(density);
  const barWidth = Math.min(density * 20, 100); // 5%를 100%로 정규화
  return (
    <DensityRow>
      <DensityHead>
        <span>{keyword}</span>
        <DensityValue $tone={tone}>
          {count}회 · {density.toFixed(2)}%
        </DensityValue>
      </DensityHead>
      <Bar>
        <BarFill $width={barWidth} $tone={tone} />
      </Bar>
    </DensityRow>
  );
};

const GROUPS = [
  { label: "콘텐츠 품질", ids: ["content", "length", "sentences", "variety"] },
  { label: "메타 정보", ids: ["title", "description", "keywords"] },
];

const SEOAnalyzer = ({ analysis }) => {
  if (!analysis) return null;
  const { score, checks, tags, headings, stats, keywordDensity } = analysis;

  return (
    <Panel aria-label="SEO 분석 결과">
      <Stripe $tone={scoreTone(score)} aria-hidden="true" />
      <ScoreGauge score={score} />

      <Stats>
        {stats.wordCount}단어 · {stats.sentenceCount}문장 · {stats.uniqueCount}고유어
      </Stats>

      {GROUPS.map((g) => {
        const groupChecks = checks.filter((c) => g.ids.includes(c.id));
        return (
          <Section key={g.label}>
            <SectionTitle>{g.label}</SectionTitle>
            <CheckList>
              {groupChecks.map((c) => (
                <CheckRow key={c.id} check={c} />
              ))}
            </CheckList>
          </Section>
        );
      })}

      <Section>
        <SectionTitle>제목 구조 (H1~H6)</SectionTitle>
        <HeadingTree headings={headings} />
      </Section>

      {keywordDensity && Object.keys(keywordDensity).length > 0 && (
        <Section>
          <SectionTitle>키워드 밀도 (0.5~3% 적정)</SectionTitle>
          {Object.entries(keywordDensity).map(([kw, { count, density }]) => (
            <KeywordDensityRow key={kw} keyword={kw} count={count} density={density} />
          ))}
        </Section>
      )}

      <Section>
        <SectionTitle>추출된 메타 태그</SectionTitle>
        <TagLine>
          <strong>제목</strong> <Faint>({tags.title.length}자)</Faint>{" "}
          {tags.title || <Faint>없음</Faint>}
        </TagLine>
        <TagLine>
          <strong>설명</strong> <Faint>({tags.description.length}자)</Faint>{" "}
          {tags.description || <Faint>없음</Faint>}
        </TagLine>
        <TagLine>
          <strong>키워드</strong>{" "}
          {tags.keywords.length ? tags.keywords.join(", ") : <Faint>없음</Faint>}
        </TagLine>
      </Section>
    </Panel>
  );
};

export default SEOAnalyzer;
