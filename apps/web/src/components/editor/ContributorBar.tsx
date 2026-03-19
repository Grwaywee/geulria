"use client";

interface ContributorBarProps {
  authorId: string;
  authorColor: string;
  authorName: string;
  isAI: boolean;
}

/**
 * 기여자 색상 바.
 * 에디터 본문의 각 블록 좌측에 표시되는 세로 컬러 바.
 * 누가 해당 블록을 작성/생성했는지 시각적으로 구분한다.
 *
 * TODO:
 * - 블록 좌측 3px 컬러 바 렌더링
 * - 호버 시 기여자 이름 툴팁
 * - AI 생성 블록은 "AI 생성" 뱃지 추가
 * - 색상 바 ON/OFF 토글 연동
 */
export function ContributorBar({
  authorId,
  authorColor,
  authorName,
  isAI,
}: ContributorBarProps) {
  return (
    <div
      className="contributor-bar"
      style={{ backgroundColor: authorColor }}
      title={isAI ? `🤖 AI 생성` : authorName}
    />
  );
}
