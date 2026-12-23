import type { ReactNode } from "react";
import { ArrowRight, ArrowUp } from "lucide-react";
import { cn } from "@/lib/cn";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  arrow?: "right" | "up" | "none";
  tone?: "light" | "sky";
  className?: string;
  onClick?: () => void;
};

export function TextLink({
  href,
  children,
  arrow = "right",
  tone = "light",
  className,
  onClick,
}: TextLinkProps) {
  const onSky = tone === "sky";
  const Arrow = arrow === "up" ? ArrowUp : ArrowRight;
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex min-h-11 items-center gap-1.5 rounded-xs text-button font-medium transition-colors duration-160 ease-system focus-visible:outline-2 focus-visible:outline-offset-2",
        onSky
          ? "text-on-sky hover:text-on-sky focus-visible:outline-on-sky"
          : "text-primary hover:text-primary-hover active:text-primary-pressed focus-visible:outline-primary",
        className,
      )}
    >
      <span className="underline-offset-4 group-hover:underline">{children}</span>
      {arrow !== "none" ? (
        <Arrow
          aria-hidden="true"
          className={cn(
            "h-4 w-4 transition-transform duration-160 ease-system",
            arrow === "right" && "group-hover:translate-x-1",
            arrow === "up" && "group-hover:-translate-y-0.5",
          )}
          strokeWidth={1.75}
        />
      ) : null}
    </a>
  );
}
