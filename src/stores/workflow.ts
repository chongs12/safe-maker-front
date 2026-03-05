import { create } from "zustand";
import type { DecisionCardData, SessionItem, TimelineStep, WorkflowIntent } from "@/lib/types";

interface WorkflowState {
  sessions: SessionItem[];
  activeSessionId: string;
  timeline: TimelineStep[];
  score: number;
  highlightedRule: string;
  cards: DecisionCardData[];
  intent: WorkflowIntent;
  setIntent: (intent: WorkflowIntent) => void;
  setActiveSession: (id: string) => void;
  pushStep: (step: TimelineStep) => void;
  setScore: (score: number) => void;
  setHighlightedRule: (rule: string) => void;
  pushCard: (card: DecisionCardData) => void;
}

const initialSessions: SessionItem[] = [
  { id: "s1", title: "广告文本审核", status: "active", updatedAt: "刚刚" },
  { id: "s2", title: "图片合规巡检", status: "waiting", updatedAt: "2分钟前" },
  { id: "s3", title: "批量样本复核", status: "done", updatedAt: "15分钟前" },
];

export const useWorkflowStore = create<WorkflowState>((set) => ({
  sessions: initialSessions,
  activeSessionId: "s1",
  timeline: [],
  score: 0.74,
  highlightedRule: "",
  cards: [],
  intent: "generate-rule",
  setIntent: (intent) => set({ intent }),
  setActiveSession: (id) => set({ activeSessionId: id }),
  pushStep: (step) => set((state) => ({ timeline: [...state.timeline, step] })),
  setScore: (score) => set({ score }),
  setHighlightedRule: (rule) => set({ highlightedRule: rule }),
  pushCard: (card) => set((state) => ({ cards: [card, ...state.cards].slice(0, 24) })),
}));
