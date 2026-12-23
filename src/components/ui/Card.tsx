import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardProps = {
  as?: "div" | "article" | "li";
  featured?: boolean;
  wash?: boolean;
  padded?: boolean;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
};

// Signature 5: tray card. An outer tray shell holds a solid card face.
// Featured cards use the sky gradient and never carry the tint wash.
export function Card({
  as: Tag = "div",
  featured = false,
  wash = true,
  padded = true,
  className,
  innerClassName,
  children,
}: CardProps) {
  const showWash = wash && !featured;
  return (
    <Tag className={cn("rounded-xl bg-surface-tray p-2", className)}>
      <div
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-lg border",
          padded && "p-6 md:p-8",
          featured
            ? "border-transparent bg-linear-to-b from-sky-top to-sky text-on-sky"
            : "border-hairline bg-surface-card text-on-surface",
          innerClassName,
        )}
      >
        {showWash ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[45%] bg-linear-to-t from-tint via-tint/50 to-transparent"
          />
        ) : null}
        <div className="relative z-10 flex h-full flex-col">{children}</div>
      </div>
    </Tag>
  );
}
