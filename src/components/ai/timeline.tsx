"use client";

import type { TimelineStep } from "@/lib/types";

export function Timeline({ items }: { items: TimelineStep[] }) {
  return (
    <div className="space-y-2" data-testid="agent-timeline">
      {items.map((item) => (
        <div key={item.id} className="rounded-[2px] border border-slate-700 bg-slate-800 px-2 py-1 text-xs">
          <div className="font-medium text-slate-200">{item.name}</div>
          <div className="text-slate-400">{item.detail}</div>
        </div>
      ))}
    </div>
  );
}
