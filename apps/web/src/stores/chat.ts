import { create } from "zustand";
import type { ChatMessage, HistoryEntry } from "@/types/document";

interface ChatState {
  messages: ChatMessage[];
  history: HistoryEntry[];
  isLoading: boolean;

  addMessage: (message: ChatMessage) => void;
  addHistoryEntry: (entry: HistoryEntry) => void;
  setLoading: (loading: boolean) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>()((set) => ({
  messages: [],
  history: [],
  isLoading: false,

  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),

  addHistoryEntry: (entry) =>
    set((state) => ({ history: [entry, ...state.history] })),

  setLoading: (loading) => set({ isLoading: loading }),

  clearMessages: () => set({ messages: [] }),
}));
