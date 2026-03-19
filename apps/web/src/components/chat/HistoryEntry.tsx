"use client";

import type { HistoryEntry as HistoryEntryType } from "@/types/document";

interface HistoryEntryProps {
  entry: HistoryEntryType;
  onViewDiff: (entryId: string) => void;
  onRestore: (entryId: string) => void;
}

/**
 * 히스토리 탭의 개별 이력 항목.
 *
 * TODO:
 * - 기여자 색상 + 이름 + 타임스탬프
 * - 변경 요약 텍스트
 * - 관련 페이지·링 표시
 * - [diff 보기] [이 시점으로 복원] 버튼
 */
export function HistoryEntry({
  entry,
  onViewDiff,
  onRestore,
}: HistoryEntryProps) {
  return (
    <div className="rounded-lg border border-gray-200 p-3 text-sm">
      <div className="flex items-center gap-2">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: entry.authorColor }}
        />
        <span className="font-medium">{entry.authorName}</span>
        <span className="text-xs text-gray-400">{entry.timestamp}</span>
      </div>
      <p className="mt-1 text-gray-600">{entry.summary}</p>
      <div className="mt-2 flex gap-2">
        <button
          onClick={() => onViewDiff(entry.id)}
          className="text-xs text-geulria-600 hover:underline"
        >
          diff 보기
        </button>
        <button
          onClick={() => onRestore(entry.id)}
          className="text-xs text-gray-500 hover:underline"
        >
          이 시점으로 복원
        </button>
      </div>
    </div>
  );
}
