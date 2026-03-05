import { describe, expect, it } from "vitest";
import { useWorkflowStore } from "@/stores/workflow";

describe("workflowStore", () => {
  it("写入时间线与评分", () => {
    useWorkflowStore.getState().setScore(0.8);
    useWorkflowStore.getState().setIntent("export-version");
    useWorkflowStore.getState().setActiveSession("s2");
    useWorkflowStore.getState().setHighlightedRule("llm");
    useWorkflowStore.getState().pushStep({
      id: "t1",
      name: "step",
      status: "done",
      detail: "ok",
      ts: Date.now(),
    });
    useWorkflowStore.getState().pushCard({
      action: "review",
      confidence: 0.7,
      reason: "ok",
      evidence: "test",
      traceId: "trace_1",
    });
    expect(useWorkflowStore.getState().score).toBe(0.8);
    expect(useWorkflowStore.getState().intent).toBe("export-version");
    expect(useWorkflowStore.getState().activeSessionId).toBe("s2");
    expect(useWorkflowStore.getState().highlightedRule).toBe("llm");
    expect(useWorkflowStore.getState().cards.length).toBeGreaterThan(0);
    expect(useWorkflowStore.getState().timeline.length).toBeGreaterThan(0);
  });
});
