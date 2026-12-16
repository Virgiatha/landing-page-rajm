import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardProps = {
  as?: "div" | "article" | "li";
  className?: string;
  children: ReactNode;
};

export function Card({ as: Tag = "div", className, children }: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-card border border-mist-200 bg-white p-6 shadow-soft transition-[transform,box-shadow,border-color] duration-300 ease-out motion-safe:hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
