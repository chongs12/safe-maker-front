"use client";

import { useEffect, useMemo, useState } from "react";
import { Command, WandSparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAgentCmd } from "@/hooks/useAgentCmd";
import { useWorkflowStore } from "@/stores/workflow";

const presets = ["/generate-rule", "/replay-sample", "/export-version"];

export function AgentCommandBar({ onRun }: { onRun: (endpoint: string) => void }) {
  const [value, setValue] = useState("");
  const [openHint, setOpenHint] = useState(false);
  const { endpoint, intent, title } = useAgentCmd(value);
  const setIntent = useWorkflowStore((s) => s.setIntent);
  const hints = useMemo(() => (value.startsWith("/") ? presets.filter((p) => p.includes(value)) : []), [value]);

  useEffect(() => {
    const onKey = (evt: KeyboardEvent) => {
      if (evt.ctrlKey && evt.key.toLowerCase() === "k") {
        evt.preventDefault();
        document.getElementById("agent-cmd")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Input
            id="agent-cmd"
            value={value}
            placeholder="输入指令或自然语言，如：生成规则 / 回放样本 / 导出版本"
            onChange={(e) => {
              setValue(e.target.value);
              setOpenHint(e.target.value.startsWith("/"));
            }}
            data-testid="agent-cmd-input"
          />
          {openHint && hints.length > 0 && (
            <div className="absolute z-20 mt-1 w-full rounded-[2px] border border-slate-700 bg-slate-900 p-1 text-xs">
              {hints.map((h) => (
                <button key={h} onClick={() => setValue(h)} className="block w-full rounded-[2px] px-2 py-1 text-left hover:bg-slate-800">
                  {h}
                </button>
              ))}
            </div>
          )}
        </div>
        <Button
          onClick={() => {
            setIntent(intent);
            onRun(endpoint);
          }}
          data-testid="agent-run-btn"
        >
          <WandSparkles className="h-4 w-4" />
          {title}
        </Button>
      </div>
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Command className="h-3 w-3" />
        Ctrl+K 呼起命令台
      </div>
    </div>
  );
}
