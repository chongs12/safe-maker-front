"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  Activity,
  Bot,
  HeartPulse,
  ImageIcon,
  LayoutDashboard,
  ListChecks,
  Route,
  ScrollText,
  Shield,
  WandSparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/stores/ui";

const links = [
  { href: "/console/workbench", label: "工作台", icon: LayoutDashboard },
  { href: "/console/batch", label: "批量审核", icon: ListChecks },
  { href: "/console/rules", label: "规则管理", icon: Shield },
  { href: "/console/audits", label: "审计日志", icon: ScrollText },
  { href: "/console/image", label: "图片审核", icon: ImageIcon },
  { href: "/console/ai-rules", label: "AI助手", icon: Bot },
  { href: "/console/versions", label: "版本中心", icon: WandSparkles },
  { href: "/console/prompts", label: "Prompt策略", icon: WandSparkles },
  { href: "/console/monitor", label: "监控总览", icon: Activity },
  { href: "/console/health", label: "服务健康", icon: HeartPulse },
  { href: "/console/tracing", label: "链路追踪", icon: Route },
];

export default function ConsoleLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const toggle = useUiStore((s) => s.toggleRightPanel);

  useEffect(() => {
    const onKey = (evt: KeyboardEvent) => {
      if (evt.key === "Escape") toggle();
      if (evt.ctrlKey && evt.shiftKey && evt.key.toLowerCase() === "r") {
        window.location.href = "/replay/demo-case";
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  return (
    <div className="grid min-h-screen grid-cols-[220px_1fr]">
      <aside className="border-r border-slate-700 bg-slate-950/80 p-3">
        <div className="mb-3 text-sm font-semibold text-cyan-300">SafeFlow AI Console</div>
        <nav className="space-y-1">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-[2px] px-2 py-2 text-sm",
                  pathname === item.href ? "bg-slate-800 text-cyan-300" : "text-slate-300 hover:bg-slate-900",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="overflow-hidden p-3">{children}</main>
    </div>
  );
}
