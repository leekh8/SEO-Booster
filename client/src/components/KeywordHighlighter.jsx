// 콘텐츠에서 주요 키워드를 <mark>로 강조 표시.
import React from "react";

// 추출 키워드가 정규식 특수문자를 포함할 수 있으므로 이스케이프.
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const KeywordHighlighter = ({ content, keywords = [] }) => {
  const highlighted = (keywords || []).reduce((acc, keyword) => {
    if (!keyword) return acc;
    const regex = new RegExp(`(${escapeRegExp(keyword)})`, "gi");
    return acc.replace(regex, "<mark>$1</mark>");
  }, content || "");

  return <div dangerouslySetInnerHTML={{ __html: highlighted }} />;
};

export default KeywordHighlighter;
