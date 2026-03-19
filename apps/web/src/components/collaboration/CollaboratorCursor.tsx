"use client";

interface CollaboratorCursorProps {
  name: string;
  color: string;
  x: number;
  y: number;
}

/**
 * 협업자 실시간 커서.
 * 캔버스 뷰와 페이지 편집 뷰 모두에서 다른 참여자의 커서를 표시한다.
 *
 * TODO:
 * - Y.js awareness를 통해 커서 위치 수신
 * - 캔버스에서는 Konva 오버레이로, 에디터에서는 TipTap CollaborationCursor로 렌더
 * - 이름 라벨 + 색상 표시
 * - AI 커서도 동일하게 표시 (🤖 아이콘)
 */
export function CollaboratorCursor({
  name,
  color,
  x,
  y,
}: CollaboratorCursorProps) {
  return (
    <div
      className="pointer-events-none absolute z-50"
      style={{ left: x, top: y }}
    >
      <svg width="16" height="20" viewBox="0 0 16 20" fill={color}>
        <path d="M0 0L16 12L8 12L4 20L0 0Z" />
      </svg>
      <span
        className="ml-4 -mt-1 whitespace-nowrap rounded-md px-1.5 py-0.5 text-xs font-medium text-white"
        style={{ backgroundColor: color }}
      >
        {name}
      </span>
    </div>
  );
}
