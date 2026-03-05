"use client";

import ReactFlow, { type Edge, type Node } from "reactflow";
import "reactflow/dist/style.css";
import { useCaseReplayStore } from "@/stores/caseReplay";
import { formatMs } from "@/lib/utils";

export function ReplayGraph() {
  const nodesData = useCaseReplayStore((s) => s.nodes);
  const nodes: Node[] = nodesData.map((item, index) => ({
    id: item.id,
    position: { x: 80 + index * 230, y: 80 },
    data: { label: `${item.label} ${formatMs(item.durationMs)} ${item.errorCode ?? ""}` },
    style: {
      background: item.status === "error" ? "#7f1d1d" : "#1e293b",
      color: "#e2e8f0",
      border: item.status === "running" ? "1px solid #22d3ee" : "1px solid #475569",
      width: 180,
    },
  }));
  const edges: Edge[] = nodes.slice(0, -1).map((n, i) => ({
    id: `${n.id}_${nodes[i + 1].id}`,
    source: n.id,
    target: nodes[i + 1].id,
    animated: true,
  }));

  return (
    <div className="h-[420px] w-full border border-slate-700" data-testid="replay-flow">
      <ReactFlow nodes={nodes} edges={edges} fitView />
    </div>
  );
}
