"use client";

/**
 * 좌측 사이드바.
 * 도구 패널 (줌, 페이지 추가, 링 생성, 템플릿)과
 * 문서 구조 트리 (링·페이지 목록)를 표시한다.
 *
 * TODO:
 * - 줌 조절 슬라이더
 * - 페이지 추가 / 링 생성 / 템플릿 선택 버튼
 * - 문서 구조 트리 (드래그로 순서 변경)
 * - 히스토리 / 협업 현황 바로가기
 */
export function Sidebar() {
  return (
    <aside className="flex w-56 flex-col border-r border-gray-200 bg-gray-50">
      {/* 도구 */}
      <div className="border-b border-gray-200 p-3">
        <div className="space-y-1">
          <button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-100">
            📄 페이지 추가
          </button>
          <button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-100">
            ⭕ 링 생성
          </button>
          <button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-100">
            📋 템플릿
          </button>
        </div>
      </div>

      {/* 문서 구조 */}
      <div className="flex-1 overflow-y-auto p-3">
        <p className="mb-2 text-xs font-medium uppercase text-gray-400">
          문서 구조
        </p>
        <div className="space-y-1 text-sm text-gray-600">
          <p className="text-xs text-gray-400">
            링·페이지 트리가 여기에 표시됩니다
          </p>
        </div>
      </div>

      {/* 하단 */}
      <div className="border-t border-gray-200 p-3">
        <button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-gray-500 hover:bg-gray-100">
          🕐 히스토리
        </button>
        <button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-gray-500 hover:bg-gray-100">
          👥 협업 현황
        </button>
      </div>
    </aside>
  );
}
