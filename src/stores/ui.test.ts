import { describe, expect, it } from "vitest";
import { useUiStore } from "@/stores/ui";

describe("uiStore", () => {
  it("切换右侧面板与宽度", () => {
    const before = useUiStore.getState().rightPanelOpen;
    useUiStore.getState().toggleRightPanel();
    expect(useUiStore.getState().rightPanelOpen).toBe(!before);
    useUiStore.getState().setRightPanelWidth(999);
    expect(useUiStore.getState().rightPanelWidth).toBeLessThanOrEqual(560);
  });
});
