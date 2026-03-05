"use client";

import { useState } from "react";
import { CheckCircle2, Copy, ShieldAlert, ShieldCheck, ShieldQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DecisionCardData } from "@/lib/types";

function Ring({ confidence }: { confidence: number }) {
  const normalized = Math.max(0, Math.min(100, confidence * 100));
  return (
    <div className="relative grid h-12 w-12 place-items-center rounded-full bg-slate-800 text-xs">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `conic-gradient(#22d3ee ${normalized}%, #1f2937 ${normalized}% 100%)`,
        }}
      />
      <div className="z-10 grid h-9 w-9 place-items-center rounded-full bg-slate-900">{Math.round(normalized)}%</div>
    </div>
  );
}

export function DecisionCard({ data }: { data: DecisionCardData }) {
  const [confirmed, setConfirmed] = useState(false);
  const low = data.confidence < 0.6;
  const icon =
    data.action === "allow" ? <ShieldCheck className="h-4 w-4" /> : data.action === "block" ? <ShieldAlert className="h-4 w-4" /> : <ShieldQuestion className="h-4 w-4" />;

  const onSuggest = () => {
    if (!low || confirmed || window.confirm("置信度较低，确认执行建议动作？")) {
      setConfirmed(true);
    }
  };

  return (
    <Card data-testid="decision-card">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          {icon}
          决策：{data.action}
        </CardTitle>
        <Ring confidence={data.confidence} />
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="grid grid-cols-[96px_1fr] gap-3">
          <div className="h-16 rounded-[2px] bg-slate-800" />
          <div className="space-y-1">
            <p className="text-slate-200">{data.reason}</p>
            <p className="text-xs text-slate-400">{data.evidence}</p>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Button
            variant={low && !confirmed ? "secondary" : "default"}
            className={low && !confirmed ? "opacity-60" : ""}
            onClick={onSuggest}
          >
            <CheckCircle2 className="h-4 w-4" />
            建议动作
          </Button>
          <Button
            variant="ghost"
            onClick={async () => {
              await navigator.clipboard.writeText(data.traceId);
            }}
          >
            <Copy className="h-4 w-4" />
            {data.traceId}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
