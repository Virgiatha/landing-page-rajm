import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { LabelPill } from "./LabelPill";

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  icon: ReactNode;
  title: string;
  highlight?: string;
  description?: string;
  className?: string;
};

function HeadingText({ title, highlight }: { title: string; highlight?: string }) {
  if (!highlight || !title.includes(highlight)) return <>{title}</>;
  const start = title.indexOf(highlight);
  const before = title.slice(0, start);
  const after = title.slice(start + highlight.length);
  return (
    <>
      {before}
      <span className="whitespace-nowrap text-primary">{highlight}</span>
      {after}
    </>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  icon,
  title,
  highlight,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("reveal mx-auto flex max-w-[760px] flex-col items-center text-center", className)}>
      <LabelPill icon={icon}>{eyebrow}</LabelPill>
      <h2
        id={id}
        className="mt-4 text-balance font-display text-headline font-medium text-on-surface"
      >
        <HeadingText title={title} highlight={highlight} />
      </h2>
      {description ? (
        <p className="mt-4 max-w-[560px] text-pretty text-body-lg text-on-surface-variant">
          {description}
        </p>
      ) : null}
    </div>
  );
}
