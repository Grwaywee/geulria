"use client";

import type { Page } from "@/types/document";

interface PageThumbnailProps {
  page: Page;
  onDoubleClick: (pageId: string) => void;
}

/**
 * 캔버스 위 페이지 썸네일.
 * 줌 레벨에 따라 썸네일 이미지 또는 간략 텍스트를 표시한다.
 *
 * TODO:
 * - Konva Rect + Image로 썸네일 렌더링
 * - 기여자 색상 테두리 표시
 * - 편집 중인 사용자 커서 아이콘
 * - 페이지 상태 뱃지 (작성 중/완료)
 * - 더블클릭 → 페이지 편집 뷰 전환
 */
export function PageThumbnail({ page, onDoubleClick }: PageThumbnailProps) {
  return null;
}
