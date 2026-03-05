"use client";

import { useCallback, useMemo, useState } from "react";
import { AgentCommandBar } from "@/components/ai/agent-command-bar";
import { ChatStream } from "@/components/chat/chat-stream";
import { SessionList } from "@/components/chat/session-list";
import { MetricChart } from "@/components/flow/metric-chart";
import { StrategyFlow } from "@/components/flow/strategy-flow";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSSE } from "@/hooks/useSSE";
import { nowId } from "@/lib/utils";
import { useUiStore } from "@/stores/ui";
import { useWorkflowStore } from "@/stores/workflow";
import type { WorkflowEvent } from "@/lib/types";

export default function WorkbenchPage() {
  const [streamUrl, setStreamUrl] = useState("");
  const setScore = useWorkflowStore((s) => s.setScore);
  const pushStep = useWorkflowStore((s) => s.pushStep);
  const setHit = useWorkflowStore((s) => s.setHighlightedRule);
  const pushCard = useWorkflowStore((s) => s.pushCard);
  const highlighted = useWorkflowStore((s) => s.highlightedRule);
  const rightPanelOpen = useUiStore((s) => s.rightPanelOpen);
  const width = useUiStore((s) => s.rightPanelWidth);
  const setWidth = useUiStore((s) => s.setRightPanelWidth);
  const [dragging, setDragging] = useState(false);

  const onEvent = useCallback(
    (evt: WorkflowEvent) => {
      if (evt.type === "step") {
        pushStep({
          id: nowId("step"),
          name: String(evt.payload.name),
          status: "done",
          detail: String(evt.payload.detail),
          ts: Date.now(),
        });
      } else if (evt.type === "score") {
        setScore(Number(evt.payload.value));
      } else if (evt.type === "rule-hit") {
        setHit(String(evt.payload.rule));
      } else if (evt.type === "final") {
        pushCard({
          action: String(evt.payload.action) as "allow" | "block" | "review",
          confidence: Number(evt.payload.confidence),
          reason: String(evt.payload.reason),
          evidence: String(evt.payload.evidence),
          traceId: String(evt.payload.traceId),
        });
      }
    },
    [pushCard, pushStep, setHit, setScore],
  );

  const { connected } = useSSE({ url: streamUrl, enabled: !!streamUrl, onEvent });

  const rightStyle = useMemo(() => ({ width: rightPanelOpen ? width : 0 }), [rightPanelOpen, width]);

  return (
    <div className="h-[calc(100vh-24px)] overflow-hidden" data-testid="f1-workbench">
      <div className="mb-2 text-xs text-slate-400">实时通道：{connected ? "已连接" : "未连接"}</div>
      <div className="grid h-full grid-cols-[280px_1fr_auto] gap-2 overflow-hidden">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>任务/会话</CardTitle>
          </CardHeader>
          <CardContent className="h-[calc(100%-56px)]">
            <SessionList />
          </CardContent>
        </Card>
        <div className="grid h-full grid-rows-[auto_1fr] gap-2 overflow-hidden">
          <Card>
            <CardContent className="pt-4">
              <AgentCommandBar onRun={(endpoint) => setStreamUrl(`${endpoint}&ts=${Date.now()}`)} />
            </CardContent>
          </Card>
          <ChatStream />
        </div>
        <div className="relative flex h-full" style={rightStyle}>
          <button
            className="absolute left-0 top-0 z-30 h-full w-1 cursor-col-resize bg-slate-700/50"
            onMouseDown={() => setDragging(true)}
            onMouseUp={() => setDragging(false)}
            onMouseMove={(e) => {
              if (!dragging) return;
              const next = window.innerWidth - e.clientX - 8;
              setWidth(next);
            }}
          />
          {rightPanelOpen && (
            <Card className="ml-1 h-full w-full overflow-hidden">
              <CardHeader>
                <CardTitle>证据与策略面板</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <StrategyFlow highlighted={highlighted} />
                <MetricChart />
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
