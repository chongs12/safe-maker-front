export type WorkflowIntent = "generate-rule" | "replay-sample" | "export-version";

export type StepStatus = "idle" | "running" | "done" | "error";

export interface TimelineStep {
  id: string;
  name: string;
  status: StepStatus;
  detail: string;
  ts: number;
}

export interface WorkflowEvent {
  type: "step" | "score" | "rule-hit" | "final";
  payload: Record<string, string | number | boolean>;
}

export interface DecisionCardData {
  action: "allow" | "block" | "review";
  confidence: number;
  reason: string;
  evidence: string;
  traceId: string;
}

export interface SessionItem {
  id: string;
  title: string;
  status: "active" | "waiting" | "done";
  updatedAt: string;
}

export interface CaseReplayNode {
  id: string;
  label: string;
  durationMs: number;
  status: "success" | "running" | "error";
  errorCode?: string;
}
