"use client";

import { useState } from "react";

type ChatTab = "chat" | "history";

/**
 * AI 채팅 + 히스토리 패널.
 * 우측 사이드바에 위치하며, [채팅] / [히스토리] 탭으로 전환 가능.
 *
 * - 채팅 탭: AI Agent와 대화, 문서 편집 요청
 * - 히스토리 탭: 사람·AI 모든 변경 이력을 시간순 표시, diff 보기, 복원
 *
 * TODO:
 * - 채팅 메시지 렌더링 (사용자/AI 구분, 타임스탬프)
 * - 메시지 입력 + 전송
 * - AI 응답 스트리밍 표시
 * - [변경 내역 보기] [되돌리기] 인라인 액션
 * - 히스토리 탭: 시점별 스냅샷 목록
 * - diff 뷰어 모달
 * - 특정 시점으로 복원
 */
export function ChatPanel() {
  const [activeTab, setActiveTab] = useState<ChatTab>("chat");
  const [message, setMessage] = useState("");

  return (
    <aside className="flex w-80 flex-col border-l border-gray-200 bg-white">
      {/* 탭 헤더 */}
      <div className="flex border-b border-gray-200">
        <button
          className={`flex-1 px-4 py-2.5 text-sm font-medium transition-colors ${
            activeTab === "chat"
              ? "border-b-2 border-geulria-600 text-geulria-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("chat")}
        >
          💬 채팅
        </button>
        <button
          className={`flex-1 px-4 py-2.5 text-sm font-medium transition-colors ${
            activeTab === "history"
              ? "border-b-2 border-geulria-600 text-geulria-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("history")}
        >
          🕐 히스토리
        </button>
      </div>

      {/* 콘텐츠 영역 */}
      <div className="flex-1 overflow-y-auto p-3">
        {activeTab === "chat" ? (
          <div className="space-y-3">
            <p className="text-center text-xs text-gray-400">
              AI Agent와 대화하여 문서를 함께 만드세요
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-center text-xs text-gray-400">
              문서 변경 히스토리가 여기에 표시됩니다
            </p>
          </div>
        )}
      </div>

      {/* 입력 영역 (채팅 탭에서만) */}
      {activeTab === "chat" && (
        <div className="border-t border-gray-200 p-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="메시지를 입력하세요..."
              className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-geulria-500 focus:outline-none focus:ring-1 focus:ring-geulria-500"
            />
            <button className="rounded-lg bg-geulria-600 px-3 py-2 text-sm font-medium text-white hover:bg-geulria-700 transition-colors">
              전송
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
