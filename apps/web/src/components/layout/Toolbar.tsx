"use client";

interface ToolbarProps {
  viewMode: "canvas" | "editor";
  onBackToCanvas: () => void;
  onToggleChat: () => void;
}

export function Toolbar({
  viewMode,
  onBackToCanvas,
  onToggleChat,
}: ToolbarProps) {
  return (
    <header className="flex h-12 items-center justify-between border-b border-gray-200 bg-white px-4">
      <div className="flex items-center gap-3">
        {viewMode === "editor" && (
          <button
            onClick={onBackToCanvas}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            ↩ 캔버스
          </button>
        )}
        <span className="text-sm font-medium text-gray-800">
          📄 새 문서
        </span>
        <span className="text-xs text-gray-400">☁️ 저장됨</span>
      </div>

      <div className="flex items-center gap-3">
        {/* 접속 중인 협업자 아바타 */}
        <div className="flex -space-x-1">
          <div className="h-6 w-6 rounded-full bg-blue-400 ring-2 ring-white" />
        </div>
        <button className="rounded-md border border-gray-300 px-3 py-1 text-xs font-medium text-gray-600 hover:bg-gray-50">
          공유
        </button>
        <button className="rounded-md border border-gray-300 px-3 py-1 text-xs font-medium text-gray-600 hover:bg-gray-50">
          익스포트
        </button>
        <button
          onClick={onToggleChat}
          className="rounded-md bg-geulria-600 px-3 py-1 text-xs font-medium text-white hover:bg-geulria-700"
        >
          AI
        </button>
      </div>
    </header>
  );
}
