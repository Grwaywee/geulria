import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import type { Document, Ring, Page, CanvasState } from "@/types/document";

interface DocumentState {
  document: Document | null;
  selectedPageId: string | null;
  selectedRingId: string | null;
  viewMode: "canvas" | "editor";
  contributorColorsVisible: boolean;
  contributorFilter: string | null;

  setDocument: (doc: Document) => void;
  selectPage: (pageId: string | null) => void;
  selectRing: (ringId: string | null) => void;
  setViewMode: (mode: "canvas" | "editor") => void;
  toggleContributorColors: () => void;
  setContributorFilter: (authorId: string | null) => void;

  addPage: (page: Page) => void;
  updatePage: (pageId: string, updates: Partial<Page>) => void;
  removePage: (pageId: string) => void;

  addRing: (ring: Ring) => void;
  updateRing: (ringId: string, updates: Partial<Ring>) => void;
  removeRing: (ringId: string) => void;

  updateCanvas: (canvas: Partial<CanvasState>) => void;
}

export const useDocumentStore = create<DocumentState>()(
  immer((set) => ({
    document: null,
    selectedPageId: null,
    selectedRingId: null,
    viewMode: "canvas",
    contributorColorsVisible: true,
    contributorFilter: null,

    setDocument: (doc) =>
      set((state) => {
        state.document = doc;
      }),

    selectPage: (pageId) =>
      set((state) => {
        state.selectedPageId = pageId;
      }),

    selectRing: (ringId) =>
      set((state) => {
        state.selectedRingId = ringId;
      }),

    setViewMode: (mode) =>
      set((state) => {
        state.viewMode = mode;
      }),

    toggleContributorColors: () =>
      set((state) => {
        state.contributorColorsVisible = !state.contributorColorsVisible;
      }),

    setContributorFilter: (authorId) =>
      set((state) => {
        state.contributorFilter = authorId;
      }),

    addPage: (page) =>
      set((state) => {
        state.document?.pages.push(page);
      }),

    updatePage: (pageId, updates) =>
      set((state) => {
        const page = state.document?.pages.find((p) => p.id === pageId);
        if (page) Object.assign(page, updates);
      }),

    removePage: (pageId) =>
      set((state) => {
        if (!state.document) return;
        state.document.pages = state.document.pages.filter(
          (p) => p.id !== pageId
        );
      }),

    addRing: (ring) =>
      set((state) => {
        state.document?.rings.push(ring);
      }),

    updateRing: (ringId, updates) =>
      set((state) => {
        const ring = state.document?.rings.find((r) => r.id === ringId);
        if (ring) Object.assign(ring, updates);
      }),

    removeRing: (ringId) =>
      set((state) => {
        if (!state.document) return;
        state.document.rings = state.document.rings.filter(
          (r) => r.id !== ringId
        );
      }),

    updateCanvas: (canvas) =>
      set((state) => {
        if (!state.document) return;
        Object.assign(state.document.canvas, canvas);
      }),
  }))
);
