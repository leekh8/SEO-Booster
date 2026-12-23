// 텍스트를 키워드 기준으로 잘라 [{ text, hit }] 조각 배열로 만든다.
// 화면은 이 조각을 React 노드로 그린다. HTML 문자열을 만들지 않으므로
// 키워드가 태그 이름이나 속성(strong, href 등)과 겹쳐도 마크업이 깨지지 않는다.

// 추출 키워드가 정규식 특수문자를 포함할 수 있으므로 이스케이프.
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const highlightSegments = (text, keywords = []) => {
  const src = text || "";
  // 긴 키워드를 먼저 맞춰 짧은 키워드가 긴 것의 일부를 먼저 잡지 않게 한다.
  const words = [...new Set((keywords || []).filter(Boolean))].sort((a, b) => b.length - a.length);
  if (!src || words.length === 0) return src ? [{ text: src, hit: false }] : [];

  // 분석 엔진(tokenize)은 단어 단위로 센다. 하이라이트도 앞뒤가 글자, 숫자가 아닌 곳만 맞춘다
  // (react 가 reactive 안에서 칠해져 밀도 수치와 어긋나지 않게).
  const regex = new RegExp(
    `(?<![\\p{L}\\p{N}])(${words.map(escapeRegExp).join("|")})(?![\\p{L}\\p{N}])`,
    "giu"
  );
  // 캡처 그룹으로 split 하면 홀수 칸이 일치한 키워드다.
  return src
    .split(regex)
    .map((part, i) => ({ text: part, hit: i % 2 === 1 }))
    .filter((seg) => seg.text !== "");
};
