import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UiState {
  rightPanelOpen: boolean;
  rightPanelWidth: number;
  toggleRightPanel: () => void;
  setRightPanelWidth: (width: number) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      rightPanelOpen: true,
      rightPanelWidth: 360,
      toggleRightPanel: () => set((state) => ({ rightPanelOpen: !state.rightPanelOpen })),
      setRightPanelWidth: (width) => set({ rightPanelWidth: Math.max(280, Math.min(width, 560)) }),
    }),
    {
      name: "safeflow-ui-pref",
      partialize: (state) => ({
        rightPanelOpen: state.rightPanelOpen,
        rightPanelWidth: state.rightPanelWidth,
      }),
    },
  ),
);
