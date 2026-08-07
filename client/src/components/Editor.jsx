import React, { useState, useEffect, useMemo } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import styled from "styled-components";
import { analyzeContent } from "../utils/seoHelper";
import KeywordHighlighter from "./KeywordHighlighter";
import SEOAnalyzer from "./SEOAnalyzer";

/* 넓은 화면에서는 글과 점수를 나란히, 좁은 화면에서는 글이 먼저 온다. */
const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(260px, 1fr);
  gap: var(--sp-6);
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const EditorPane = styled.div`
  min-width: 0;
`;

const AnalysisPane = styled.aside`
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow);
  padding: var(--sp-4);
  position: sticky;
  top: var(--sp-4);

  @media (max-width: 900px) {
    position: static;
  }
`;

const HighlightBlock = styled.section`
  margin-top: var(--sp-4);
`;

const HighlightLabel = styled.h2`
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ink-faint);
  margin-bottom: var(--sp-1);
`;

const HighlightBody = styled.div`
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  padding: var(--sp-3);
  font-size: var(--fs-base);
  line-height: 1.7;
  max-height: 140px;
  overflow-y: auto;

  mark {
    background: var(--accent-weak);
    color: var(--accent);
    border-radius: 2px;
    padding: 0 2px;
  }
`;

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
    <Layout>
      <EditorPane>
        <ReactQuill
          value={content}
          onChange={setContent}
          theme="snow"
          placeholder="글을 작성하세요. 옆에서 점수가 바로 따라옵니다."
        />
        {analysis.tags.keywords.length > 0 && (
          <HighlightBlock>
            <HighlightLabel>키워드 하이라이트</HighlightLabel>
            <HighlightBody>
              <KeywordHighlighter
                content={content}
                keywords={analysis.tags.keywords}
              />
            </HighlightBody>
          </HighlightBlock>
        )}
      </EditorPane>

      <AnalysisPane aria-live="polite">
        <SEOAnalyzer analysis={analysis} />
      </AnalysisPane>
    </Layout>
  );
};

export default MarkdownEditor;
