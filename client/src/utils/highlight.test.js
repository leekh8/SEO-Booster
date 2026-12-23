import { highlightSegments } from "./highlight";

describe("highlightSegments", () => {
  test("키워드를 대소문자 무시하고 조각으로 나눈다", () => {
    expect(highlightSegments("React and react", ["react"])).toEqual([
      { text: "React", hit: true },
      { text: " and ", hit: false },
      { text: "react", hit: true },
    ]);
  });

  test("HTML 처럼 보이는 텍스트도 문자열 조각으로만 남는다", () => {
    const segs = highlightSegments('<img src=x onerror="alert(1)"> strong', ["strong"]);
    expect(segs[0]).toEqual({ text: '<img src=x onerror="alert(1)"> ', hit: false });
    expect(segs[1]).toEqual({ text: "strong", hit: true });
  });

  test("정규식 특수문자 키워드도 그대로 맞춘다", () => {
    expect(highlightSegments("c++ is c", ["c++"])[0]).toEqual({ text: "c++", hit: true });
  });

  test("긴 키워드를 먼저 맞춘다", () => {
    const segs = highlightSegments("검색엔진", ["검색", "검색엔진"]);
    expect(segs).toEqual([{ text: "검색엔진", hit: true }]);
  });

  test("단어 안쪽은 칠하지 않는다(밀도 계산과 같은 기준)", () => {
    const hits = highlightSegments("react react reactive", ["react"]).filter((s) => s.hit);
    expect(hits).toHaveLength(2);
  });

  test("빈 입력", () => {
    expect(highlightSegments("", ["a"])).toEqual([]);
    expect(highlightSegments("abc", [])).toEqual([{ text: "abc", hit: false }]);
  });
});
