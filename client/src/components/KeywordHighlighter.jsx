// 콘텐츠에서 주요 키워드를 <mark>로 강조 표시.
// 예전에는 에디터 HTML 문자열에 <mark> 를 끼워 dangerouslySetInnerHTML 로 그렸다.
// 키워드가 strong, href 처럼 태그, 속성 이름과 같으면 마크업이 깨졌고,
// 붙여 넣은 HTML 이 그대로 DOM 에 들어가는 통로이기도 했다. 이제 텍스트만 그린다.
import React from "react";
import { stripHtml } from "../utils/seoHelper";
import { highlightSegments } from "../utils/highlight";

const KeywordHighlighter = ({ content, keywords = [] }) => {
  const segments = highlightSegments(stripHtml(content || ""), keywords);
  return (
    <div>
      {segments.map((seg, i) => (seg.hit ? <mark key={i}>{seg.text}</mark> : seg.text))}
    </div>
  );
};

export default KeywordHighlighter;
