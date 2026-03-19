"use client";

interface PageEditorProps {
  pageId: string;
}

/**
 * 페이지 편집 뷰.
 * TipTap 에디터로 개별 페이지의 리치 텍스트 콘텐츠를 편집한다.
 * 좌측에 기여자별 색상 바가 표시된다.
 *
 * TODO:
 * - TipTap 에디터 셋업 (StarterKit + 확장)
 * - 기여자 색상 바 (블록 단위 author_id 기반)
 * - 링 맥락 바 (상단, 접기 가능)
 * - Y.js Collaboration 연동 (실시간 동시 편집)
 * - CollaborationCursor (참여자 커서 표시)
 * - 이미지, 표, 차트 블록 지원
 * - 페이지 내 멀티 컬럼 레이아웃
 * - 이전/다음 페이지 네비게이션
 */
export function PageEditor({ pageId }: PageEditorProps) {
  return (
    <div className="flex h-full flex-col">
      {/* 링 맥락 바 */}
      <div className="border-b border-gray-200 bg-green-50 px-4 py-2 text-sm text-green-800">
        <span className="font-medium">🟢 본론 링 맥락:</span> 이 링의 맥락
        설명이 여기에 표시됩니다
      </div>

      {/* 에디터 영역 */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-gray-400">
            TipTap 에디터가 여기에 마운트됩니다 (pageId: {pageId})
          </p>
        </div>
      </div>

      {/* 하단 네비게이션 */}
      <div className="flex items-center justify-between border-t border-gray-200 px-4 py-2 text-sm text-gray-500">
        <button className="hover:text-gray-700">← 이전 페이지</button>
        <span>1 / 5 (본론 링 내)</span>
        <button className="hover:text-gray-700">다음 페이지 →</button>
      </div>
    </div>
  );
}
