/** .gla 파일 매니페스트 */
export interface GlaManifest {
  version: string;
  title: string;
  author: string;
  createdAt: string;
  updatedAt: string;
}

/** 기여자 */
export interface Contributor {
  id: string;
  name: string;
  color: string;
  isAI: boolean;
}

/** 링 */
export interface RingData {
  id: string;
  name: string;
  color: string;
  context: string;
  parentRingId: string | null;
  pageIds: string[];
  childRingIds: string[];
  position: { x: number; y: number };
  size: { width: number; height: number };
}

/** 페이지 */
export interface PageData {
  id: string;
  title: string;
  ringId: string | null;
  templateId: string | null;
  status: "draft" | "review" | "complete";
  position: { x: number; y: number };
}

/** 콘텐츠 블록 */
export interface BlockData {
  id: string;
  type: string;
  content: unknown;
  authorId: string;
  createdAt: string;
  updatedAt: string;
}

/** 채팅 메시지 */
export interface ChatMessageData {
  id: string;
  authorId: string;
  content: string;
  timestamp: string;
  relatedPageIds?: string[];
}

/** 히스토리 엔트리 */
export interface HistoryEntryData {
  id: string;
  authorId: string;
  timestamp: string;
  summary: string;
  affectedPageIds: string[];
  diff?: unknown;
}
