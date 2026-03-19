"use client";

import type { Ring } from "@/types/document";

interface ContextRingProps {
  ring: Ring;
  isSelected: boolean;
  onSelect: (ringId: string) => void;
  onEditContext: (ringId: string) => void;
}

/**
 * 맥락 링 컴포넌트.
 * 라운드 코너 박스로 페이지들을 감싸는 시각적 컨테이너.
 * 캔버스(Konva) 위에서 렌더링된다.
 *
 * TODO:
 * - Konva Group + Rect(roundedCorners)로 렌더링
 * - 링 색상·라벨 표시
 * - 맥락 텍스트 오버레이
 * - 크기 조절 핸들
 * - 접기/펼치기 토글
 * - 중첩 링 내부 패딩 계산
 */
export function ContextRing({
  ring,
  isSelected,
  onSelect,
  onEditContext,
}: ContextRingProps) {
  return null;
}
