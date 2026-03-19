"use client";

interface CanvasViewProps {
  onPageDoubleClick: (pageId: string) => void;
}

/**
 * 무한 캔버스 뷰.
 * Konva.js(react-konva)로 페이지 썸네일과 맥락 링을 렌더링한다.
 * 줌/패닝, 페이지 드래그, 링 생성·편집을 처리한다.
 *
 * TODO:
 * - react-konva Stage/Layer 셋업
 * - 뷰포트 렌더링 (화면 밖 노드 스킵)
 * - LOD: 줌 레벨별 썸네일/실제 콘텐츠 전환
 * - 링 라운드 박스 렌더링 + 다단계 중첩
 * - 링 맥락 텍스트 편집 UI
 * - 페이지 드래그 & 링 안팎 이동
 * - 미니맵
 * - Y.js 연동: 캔버스 상태(페이지·링 위치) 실시간 동기화
 * - 협업 커서 표시
 */
export function CanvasView({ onPageDoubleClick }: CanvasViewProps) {
  return (
    <div className="relative h-full w-full bg-gray-50">
      <div className="flex h-full items-center justify-center text-gray-400">
        <div className="text-center">
          <p className="text-lg font-medium">Canvas View</p>
          <p className="mt-1 text-sm">
            react-konva 기반 무한 캔버스가 여기에 렌더링됩니다
          </p>
        </div>
      </div>
    </div>
  );
}
