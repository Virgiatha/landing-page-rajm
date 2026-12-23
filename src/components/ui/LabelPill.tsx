import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type LabelPillProps = {
  icon: ReactNode;
  children: ReactNode;
  tone?: "light" | "sky";
  className?: string;
};

// Signature 3: one label pill opens every section heading block. Not interactive.
export function LabelPill({ icon, children, tone = "light", className }: LabelPillProps) {
  const onSky = tone === "sky";
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-2 rounded-pill pl-1.5 pr-3.5 text-label font-medium md:h-8",
        onSky ? "bg-sky-glass text-on-sky" : "bg-surface-tray text-on-surface",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex h-5 w-5 items-center justify-center rounded-pill",
          onSky ? "bg-surface-card text-primary" : "bg-primary text-on-primary",
        )}
      >
        {icon}
      </span>
      <span>{children}</span>
    </span>
  );
}
