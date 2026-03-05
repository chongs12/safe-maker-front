"use client";

import { useMemo } from "react";
import type { WorkflowIntent } from "@/lib/types";

export interface AgentCommandResult {
  intent: WorkflowIntent;
  endpoint: string;
  title: string;
}

export function useAgentCmd(input: string): AgentCommandResult {
  const normalized = input.trim().toLowerCase();
  return useMemo(() => {
    if (normalized.includes("回放") || normalized.includes("样本") || normalized.includes("/replay")) {
      return {
        intent: "replay-sample",
        endpoint: "/api/sse/workflow?intent=replay-sample",
        title: "回放样本",
      };
    }
    if (normalized.includes("导出") || normalized.includes("版本") || normalized.includes("/export")) {
      return {
        intent: "export-version",
        endpoint: "/api/sse/workflow?intent=export-version",
        title: "导出版本",
      };
    }
    return {
      intent: "generate-rule",
      endpoint: "/api/sse/workflow?intent=generate-rule",
      title: "生成规则",
    };
  }, [normalized]);
}
