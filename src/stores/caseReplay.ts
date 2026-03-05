import { create } from "zustand";
import type { CaseReplayNode } from "@/lib/types";

interface CaseReplayState {
  caseId: string;
  speed: number;
  frame: number;
  playing: boolean;
  droppedFrames: number;
  nodes: CaseReplayNode[];
  setCaseId: (caseId: string) => void;
  setSpeed: (speed: number) => void;
  setFrame: (frame: number) => void;
  play: () => void;
  pause: () => void;
}

const defaultNodes: CaseReplayNode[] = [
  { id: "gateway", label: "Gateway", durationMs: 82, status: "success" },
  { id: "rule", label: "Rule Engine", durationMs: 45, status: "success" },
  { id: "llm", label: "LLM Agent", durationMs: 210, status: "success" },
  { id: "image", label: "Image Mod", durationMs: 164, status: "success" },
];

export const useCaseReplayStore = create<CaseReplayState>((set) => ({
  caseId: "demo",
  speed: 1,
  frame: 0,
  playing: false,
  droppedFrames: 0,
  nodes: defaultNodes,
  setCaseId: (caseId) => set({ caseId }),
  setSpeed: (speed) => set({ speed }),
  setFrame: (frame) => set({ frame }),
  play: () => set({ playing: true }),
  pause: () => set({ playing: false }),
}));
