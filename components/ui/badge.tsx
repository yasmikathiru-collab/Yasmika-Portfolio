import * as React from "react";

import { cn } from "@/lib/utils";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "blue" | "cyan" | "lavender" | "slate" | "green";
};

const tones = {
  blue: "border-sky-200 bg-sky-50 text-sky-700",
  cyan: "border-cyan-200 bg-cyan-50 text-cyan-700",
  lavender: "border-violet-200 bg-violet-50 text-violet-700",
  slate: "border-slate-200 bg-white/70 text-slate-700",
  green: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

export function Badge({ className, tone = "slate", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
