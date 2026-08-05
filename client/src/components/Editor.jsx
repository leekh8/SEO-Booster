import React, { useState, useEffect, useMemo } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { analyzeContent } from "../utils/seoHelper";
import KeywordHighlighter from "./KeywordHighlighter";
import SEOAnalyzer from "./SEOAnalyzer";

const MarkdownEditor = () => {
  const [content, setContent] = useState(
    () => localStorage.getItem("markdownContent") || ""
  );

  const analysis = useMemo(() => analyzeContent(content), [content]);

  useEffect(() => {
    const interval = setInterval(() => {
      localStorage.setItem("markdownContent", content);
    }, 5000);
    return () => clearInterval(interval);
  }, [content]);

  return (
    <div
      style={{
        display: "flex",
        gap: "1.25rem",
        alignItems: "flex-start",
        flexWrap: "wrap",
      }}
    >
      {/* 에디터 패널 */}
      <div style={{ flex: "1 1 55%", minWidth: "280px" }}>
        <ReactQuill
          value={content}
          onChange={setContent}
          theme="snow"
          placeholder="글을 작성하세요..."
        />
        {analysis.tags.keywords.length > 0 && (
          <div style={{ marginTop: "1rem" }}>
            <p
              style={{
                fontSize: "0.8rem",
                color: "#9ca3af",
                marginBottom: "0.25rem",
              }}
            >
              키워드 하이라이트
            </p>
            <div
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: "4px",
                padding: "0.75rem",
                fontSize: "0.9rem",
                lineHeight: "1.6",
                maxHeight: "120px",
                overflowY: "auto",
              }}
            >
              <KeywordHighlighter
                content={content}
                keywords={analysis.tags.keywords}
              />
            </div>
          </div>
        )}
      </div>

      {/* SEO 분석 패널 */}
      <div
        style={{
          flex: "1 1 35%",
          minWidth: "240px",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "1rem",
          position: "sticky",
          top: "1rem",
        }}
      >
        <SEOAnalyzer analysis={analysis} />
      </div>
    </div>
  );
};

export default MarkdownEditor;
