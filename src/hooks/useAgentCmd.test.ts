import { describe, expect, it } from "vitest";
import { renderHook } from "@testing-library/react";
import { useAgentCmd } from "@/hooks/useAgentCmd";

describe("useAgentCmd", () => {
  it("识别生成规则意图", () => {
    const { result } = renderHook(() => useAgentCmd("请帮我生成规则"));
    expect(result.current.intent).toBe("generate-rule");
  });

  it("识别回放样本意图", () => {
    const { result } = renderHook(() => useAgentCmd("回放样本"));
    expect(result.current.intent).toBe("replay-sample");
  });

  it("识别导出版本意图", () => {
    const { result } = renderHook(() => useAgentCmd("导出版本"));
    expect(result.current.intent).toBe("export-version");
  });
});
