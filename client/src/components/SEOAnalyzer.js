// 사용자가 작성한 콘텐츠의 SEO 점수를 계산하고 개선사항을 제안
import React, { useEffect, useState } from "react";

// ReactQuill이 넘기는 HTML 문자열에서 순수 텍스트만 추출한다.
// (마크업 <p>/<br>/태그명이 단어·문장·글자 수에 섞여 점수가 왜곡되던 문제 수정)
const stripHtml = (html) => {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ") // 태그 → 공백
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
};

const SEOAnalyzer = ({ content }) => {
  const [seoScore, setSeoScore] = useState(0);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const analyzeContent = () => {
      let score = 0;
      let suggestionsList = [];

      const text = stripHtml(content);
      const words = text ? text.split(/\s+/) : [];

      // 콘텐츠가 있는지 확인하여 기본 점수를 부여
      if (text.length > 0) {
        score += 10;
      } else {
        suggestionsList.push("Add more content to improve SEO.");
      }

      // 단어 수에 따라 점수 계산 (300+)
      if (words.length > 300) {
        score += 30;
      } else {
        suggestionsList.push("Content should be at least 300 words.");
      }

      // 문장 수에 대한 점수 계산 (5+)
      const sentenceCount = text
        ? text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length
        : 0;
      if (sentenceCount > 5) {
        score += 20;
      } else {
        suggestionsList.push("Add more sentences to make the content richer.");
      }

      // 고유 단어 수에 대한 점수 계산 (100+)
      const uniqueWords = new Set(words.map((w) => w.toLowerCase())).size;
      if (uniqueWords > 100) {
        score += 20;
      } else {
        suggestionsList.push(
          "Use a wider variety of words to improve content quality."
        );
      }

      setSeoScore(score);
      setSuggestions(suggestionsList);
    };

    analyzeContent();
  }, [content]);

  return (
    <div>
      <h3>SEO Score: {seoScore}/100</h3>
      <ul>
        {suggestions.map((suggestion, index) => (
          <li key={index}>{suggestion}</li>
        ))}
      </ul>
    </div>
  );
};

export default SEOAnalyzer;
