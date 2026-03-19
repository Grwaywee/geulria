export interface Document {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  ownerId: string;
  rings: Ring[];
  pages: Page[];
  contributors: Contributor[];
  canvas: CanvasState;
}

export interface Ring {
  id: string;
  name: string;
  color: string;
  context: string;
  parentRingId: string | null;
  pageIds: string[];
  childRingIds: string[];
  position: Position;
  size: Size;
  collapsed: boolean;
}

export interface Page {
  id: string;
  title: string;
  ringId: string | null;
  templateId: string | null;
  blocks: Block[];
  position: Position;
  status: "draft" | "review" | "complete";
}

export interface Block {
  id: string;
  type: "paragraph" | "heading" | "image" | "table" | "chart" | "code" | "divider";
  content: unknown;
  authorId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Contributor {
  id: string;
  name: string;
  color: string;
  isAI: boolean;
  avatarUrl?: string;
}

export interface CanvasState {
  viewport: Position;
  zoom: number;
}

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface ChatMessage {
  id: string;
  authorId: string;
  authorName: string;
  isAI: boolean;
  content: string;
  timestamp: string;
  relatedPageIds?: string[];
  relatedRingIds?: string[];
  actions?: ChatAction[];
}

export interface ChatAction {
  type: "view_diff" | "revert";
  label: string;
  historyEntryId: string;
}

export interface HistoryEntry {
  id: string;
  authorId: string;
  authorName: string;
  authorColor: string;
  isAI: boolean;
  timestamp: string;
  summary: string;
  affectedPageIds: string[];
  affectedRingIds: string[];
}

export interface PageTemplate {
  id: string;
  name: string;
  category: "layout" | "composition" | "industry" | "custom";
  thumbnail: string;
  blocks: Omit<Block, "id" | "authorId" | "createdAt" | "updatedAt">[];
}
