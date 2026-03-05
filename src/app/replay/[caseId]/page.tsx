"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { ReplayControls } from "@/components/replay/replay-controls";
import { ReplayGraph } from "@/components/replay/replay-graph";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCaseReplayStore } from "@/stores/caseReplay";

export default function ReplayPage() {
  const params = useParams<{ caseId: string }>();
  const setCaseId = useCaseReplayStore((s) => s.setCaseId);
  const frame = useCaseReplayStore((s) => s.frame);

  useEffect(() => {
    setCaseId(params.caseId ?? "demo");
  }, [params.caseId, setCaseId]);

  return (
    <div className="p-3">
      <Card data-testid="f5-replay-page">
        <CardHeader>
          <CardTitle>案例回放：{params.caseId}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <ReplayControls />
          <ReplayGraph />
          <div data-testid="replay-frame" className="text-sm text-slate-300">
            当前帧：{frame}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
