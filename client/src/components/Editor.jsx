import React, { useState, useEffect, useMemo } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { analyzeContent } from "../utils/seoHelper";
import KeywordHighlighter from "./KeywordHighlighter";
import SEOAnalyzer from "./SEOAnalyzer";

const MarkdownEditor = () => {
  const [content, setContent] = useState(
    () => localStorage.getItem("markdownContent") || ""
  );

  // 분석 엔진 1회 호출 → 점수·태그·키워드 모두 여기서 파생
  const analysis = useMemo(() => analyzeContent(content), [content]);

  useEffect(() => {
    const saveContent = () => {
      localStorage.setItem("markdownContent", content);
    };
    const interval = setInterval(saveContent, 5000);
    return () => clearInterval(interval);
  }, [content]);

  return (
    <div>
      <ReactQuill
        value={content}
        onChange={setContent}
        theme="snow"
        placeholder="Start writing your markdown..."
      />
      <div>
        <h3>키워드 하이라이트:</h3>
        <KeywordHighlighter content={content} keywords={analysis.tags.keywords} />
      </div>
      <div>
        <h3>SEO 분석:</h3>
        <SEOAnalyzer analysis={analysis} />
      </div>
    </div>
  );
};

export default MarkdownEditor;
