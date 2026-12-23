import React from "react";
import styled from "styled-components";

const Bar = styled.footer`
  display: flex;
  justify-content: space-between;
  gap: var(--sp-3);
  flex-wrap: wrap;
  margin-top: var(--sp-6);
  padding-top: var(--sp-4);
  border-top: 1px solid var(--line);
  font-size: var(--fs-xs);
  color: var(--ink-faint);
`;

const Footer = () => (
  <Bar>
    <span>작성 중인 글은 이 브라우저에 자동 저장됩니다(입력이 1초 멈추거나 탭을 닫을 때).</span>
    <a
      href="https://github.com/leekh8/SEO-Booster"
      target="_blank"
      rel="noreferrer noopener"
    >
      GitHub
    </a>
  </Bar>
);

export default Footer;
