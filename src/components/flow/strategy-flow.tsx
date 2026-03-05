"use client";

import ReactFlow, { Background, Controls, MiniMap, type Edge, type Node } from "reactflow";
import "reactflow/dist/style.css";

const baseNodes: Node[] = [
  { id: "gateway", position: { x: 20, y: 60 }, data: { label: "Gateway" }, style: { background: "#1e293b", color: "#e2e8f0" } },
  { id: "rule", position: { x: 210, y: 60 }, data: { label: "Rule Engine" }, style: { background: "#1e293b", color: "#e2e8f0" } },
  { id: "llm", position: { x: 410, y: 60 }, data: { label: "LLM Agent" }, style: { background: "#1e293b", color: "#e2e8f0" } },
  { id: "image", position: { x: 610, y: 60 }, data: { label: "Image Mod" }, style: { background: "#1e293b", color: "#e2e8f0" } },
];

const edges: Edge[] = [
  { id: "e1", source: "gateway", target: "rule", animated: true },
  { id: "e2", source: "rule", target: "llm", animated: true },
  { id: "e3", source: "llm", target: "image", animated: true },
];

export function StrategyFlow({ highlighted }: { highlighted: string }) {
  const nodes = baseNodes.map((n) => ({
    ...n,
    style: {
      ...(n.style ?? {}),
      border: n.id === highlighted ? "1px solid #22d3ee" : "1px solid #475569",
    },
  }));

  return (
    <div className="h-56 w-full" data-testid="strategy-flow">
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}
