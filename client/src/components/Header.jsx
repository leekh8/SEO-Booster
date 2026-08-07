import React, { useEffect, useState } from "react";
import styled from "styled-components";

const Bar = styled.header`
  display: flex;
  align-items: baseline;
  gap: var(--sp-3);
  flex-wrap: wrap;
  padding-bottom: var(--sp-4);
  margin-bottom: var(--sp-6);
  border-bottom: 1px solid var(--line);
`;

const Title = styled.h1`
  font-size: var(--fs-xl);
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--ink);
`;

const Tagline = styled.p`
  margin: 0;
  font-size: var(--fs-sm);
  color: var(--ink-muted);
  flex: 1 1 auto;
`;

const ThemeButton = styled.button`
  flex-shrink: 0;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink-muted);
  font-family: inherit;
  font-size: var(--fs-xs);
  padding: var(--sp-1) var(--sp-3);
  border-radius: var(--radius);
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;

  &:hover {
    border-color: var(--line-strong);
    color: var(--ink);
  }
`;

/** OS 설정을 기본으로 두되, 사용자가 고르면 그 선택을 기억한다. */
const useTheme = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme"));

  useEffect(() => {
    const root = document.documentElement;
    if (theme) {
      root.setAttribute("data-theme", theme);
      localStorage.setItem("theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
  }, [theme]);

  const toggle = () => {
    const current =
      theme ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(current === "dark" ? "light" : "dark");
  };

  return [theme, toggle];
};

const Header = () => {
  const [theme, toggle] = useTheme();
  const isDark =
    theme === "dark" ||
    (!theme &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  return (
    <Bar>
      <Title>SEO Booster</Title>
      <Tagline>글을 쓰는 동안 SEO 점수가 실시간으로 따라옵니다.</Tagline>
      <ThemeButton type="button" onClick={toggle}>
        {isDark ? "밝게 보기" : "어둡게 보기"}
      </ThemeButton>
    </Bar>
  );
};

export default Header;
