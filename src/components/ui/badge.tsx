import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[2px] border border-slate-600 bg-slate-800 px-2 py-0.5 text-xs text-slate-100",
        className,
      )}
      {...props}
    />
  );
}
