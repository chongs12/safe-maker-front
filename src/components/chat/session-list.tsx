"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useWorkflowStore } from "@/stores/workflow";
import { cn } from "@/lib/utils";

export function SessionList() {
  const [keyword, setKeyword] = useState("");
  const sessions = useWorkflowStore((s) => s.sessions);
  const active = useWorkflowStore((s) => s.activeSessionId);
  const setActive = useWorkflowStore((s) => s.setActiveSession);
  const filtered = useMemo(
    () => sessions.filter((s) => s.title.toLowerCase().includes(keyword.toLowerCase())),
    [keyword, sessions],
  );

  return (
    <div className="flex h-full flex-col gap-3">
      <Input
        placeholder="搜索任务/会话"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        data-testid="session-search"
      />
      <div className="space-y-2 overflow-auto">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            onKeyDown={(e) => {
              if (e.altKey && e.key === String(idx + 1)) setActive(item.id);
            }}
            className={cn(
              "w-full rounded-[2px] border p-2 text-left text-sm",
              active === item.id ? "border-cyan-400 bg-slate-800" : "border-slate-700 bg-slate-900",
            )}
          >
            <div className="flex items-center justify-between">
              <span>{item.title}</span>
              <Badge>{item.status}</Badge>
            </div>
            <p className="mt-1 text-xs text-slate-400">{item.updatedAt}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
