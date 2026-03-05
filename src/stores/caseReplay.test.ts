import { describe, expect, it } from "vitest";
import { useCaseReplayStore } from "@/stores/caseReplay";

describe("caseReplayStore", () => {
  it("控制播放状态", () => {
    useCaseReplayStore.getState().setCaseId("case_x");
    useCaseReplayStore.getState().setSpeed(2);
    useCaseReplayStore.getState().setFrame(15);
    useCaseReplayStore.getState().play();
    expect(useCaseReplayStore.getState().playing).toBe(true);
    useCaseReplayStore.getState().pause();
    expect(useCaseReplayStore.getState().playing).toBe(false);
    expect(useCaseReplayStore.getState().caseId).toBe("case_x");
    expect(useCaseReplayStore.getState().speed).toBe(2);
    expect(useCaseReplayStore.getState().frame).toBe(15);
  });
});
