import React, { useState, useEffect, useMemo, useRef } from "react";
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

const SaveWarning = styled.p`
  margin: var(--sp-2) 0 0;
  font-size: var(--fs-sm);
  color: var(--poor);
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
  white-space: pre-wrap; /* 문단 줄바꿈 유지 */

  mark {
    background: var(--accent-weak);
    color: var(--accent);
    border-radius: 2px;
    padding: 0 2px;
  }
`;

const DRAFT_KEY = "markdownContent";

// 사생활 보호 모드나 저장 공간 초과에서는 localStorage 가 예외를 던진다. 편집은 계속되게 한다.
const loadDraft = () => {
  try {
    return localStorage.getItem(DRAFT_KEY) || "";
  } catch {
    return "";
  }
};

// 성공하면 true. 사생활 보호 모드, 저장 공간 초과에서는 false.
const saveDraft = (value) => {
  try {
    localStorage.setItem(DRAFT_KEY, value);
    return true;
  } catch {
    return false;
  }
};

const MarkdownEditor = () => {
  const [content, setContent] = useState(loadDraft);
  const [saveFailed, setSaveFailed] = useState(false);

  const analysis = useMemo(() => analyzeContent(content), [content]);

  // 입력이 1초 멈추면 저장하고, 탭을 닫거나 숨길 때도 바로 저장한다.
  // 예전에는 5초 interval 을 키 입력마다 다시 걸어서, 쉬지 않고 쓰는 동안에는 한 번도 저장되지 않았다.
  // 사용자가 이 탭에서 고친 내용만 저장한다(dirty). 그래야 손대지 않은 다른 탭이 닫히면서
  // 최신 초안을 옛 내용으로 덮어쓰거나, 읽기에 실패한 빈 화면이 기존 초안을 지우지 않는다.
  const latest = useRef(content);
  latest.current = content;
  const dirty = useRef(false);

  const handleChange = (value, _delta, source) => {
    if (source === "user") dirty.current = true;
    setContent(value);
  };

  const flush = useRef(() => {});
  flush.current = () => {
    if (!dirty.current) return;
    const ok = saveDraft(latest.current);
    if (ok) dirty.current = false;
    setSaveFailed(!ok);
  };

  useEffect(() => {
    const timer = setTimeout(() => flush.current(), 1000);
    return () => clearTimeout(timer);
  }, [content]);

  useEffect(() => {
    const onHide = () => flush.current();
    const onVisibility = () => document.visibilityState === "hidden" && onHide();
    window.addEventListener("pagehide", onHide);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pagehide", onHide);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <Layout>
      <EditorPane>
        <ReactQuill
          value={content}
          onChange={handleChange}
          theme="snow"
          placeholder="글을 작성하세요. 옆에서 점수가 바로 따라옵니다."
        />
        {saveFailed && (
          <SaveWarning role="alert">
            이 브라우저에 저장하지 못했습니다(저장 공간 부족 또는 사생활 보호 모드). 내용을 따로 복사해 두세요.
          </SaveWarning>
        )}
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
