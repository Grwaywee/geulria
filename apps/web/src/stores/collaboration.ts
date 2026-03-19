import { create } from "zustand";

interface Collaborator {
  id: string;
  name: string;
  color: string;
  isAI: boolean;
  cursor: { x: number; y: number } | null;
  currentPageId: string | null;
}

interface CollaborationState {
  collaborators: Map<string, Collaborator>;
  isConnected: boolean;

  setConnected: (connected: boolean) => void;
  updateCollaborator: (collaborator: Collaborator) => void;
  removeCollaborator: (id: string) => void;
}

export const useCollaborationStore = create<CollaborationState>()((set) => ({
  collaborators: new Map(),
  isConnected: false,

  setConnected: (connected) => set({ isConnected: connected }),

  updateCollaborator: (collaborator) =>
    set((state) => {
      const next = new Map(state.collaborators);
      next.set(collaborator.id, collaborator);
      return { collaborators: next };
    }),

  removeCollaborator: (id) =>
    set((state) => {
      const next = new Map(state.collaborators);
      next.delete(id);
      return { collaborators: next };
    }),
}));
