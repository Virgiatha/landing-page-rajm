import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type IconTileProps = {
  children: ReactNode;
  className?: string;
};

// 36px primary tile. The glyph is decorative; the adjacent heading names the item.
export function IconTile({ children, className }: IconTileProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-primary text-on-primary",
        className,
      )}
    >
      {children}
    </span>
  );
}
