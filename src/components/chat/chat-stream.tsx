"use client";

import { motion } from "framer-motion";
import { RollingNumber } from "@/components/ai/rolling-number";
import { Timeline } from "@/components/ai/timeline";
import { DecisionCard } from "@/components/card/decision-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useWorkflowStore } from "@/stores/workflow";

export function ChatStream() {
  const timeline = useWorkflowStore((s) => s.timeline);
  const score = useWorkflowStore((s) => s.score);
  const cards = useWorkflowStore((s) => s.cards);

  return (
    <div className="grid h-full grid-rows-[auto_1fr] gap-3">
      <Card>
        <CardHeader>
          <CardTitle>推理时间线</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="text-sm text-slate-300">
            风险评分：<RollingNumber value={score} />
          </div>
          <Progress value={score * 100} />
          <Timeline items={timeline.slice(-6)} />
        </CardContent>
      </Card>
      <div className="space-y-3 overflow-auto">
        {cards.map((card, i) => (
          <motion.div
            key={card.traceId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            transition={{ delay: i * 0.05 }}
          >
            <DecisionCard data={card} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
