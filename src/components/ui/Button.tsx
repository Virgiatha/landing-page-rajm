import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";
type Tone = "light" | "sky";

const base =
  "inline-flex min-h-12 items-center justify-center rounded-pill text-button font-medium transition-[background-color,border-color,color,box-shadow] duration-160 ease-system focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed min-w-[120px]";

const variants: Record<Tone, Record<Variant, string>> = {
  light: {
    primary:
      "gap-4 bg-primary pl-6 pr-2 text-on-primary shadow-glow hover:bg-primary-hover active:bg-primary-pressed disabled:bg-surface-tray disabled:text-on-surface-variant disabled:shadow-none disabled:pr-6 focus-visible:outline-primary",
    secondary:
      "border border-hairline-strong bg-surface-card px-6 text-on-surface hover:bg-surface-tray active:border-on-surface focus-visible:outline-primary disabled:border-transparent disabled:bg-surface-tray disabled:text-on-surface-variant",
  },
  sky: {
    primary:
      "gap-4 bg-inverse-surface pl-6 pr-2 text-inverse-on-surface hover:bg-inverse-surface-hover active:bg-inverse-surface focus-visible:outline-on-sky disabled:bg-surface-tray disabled:text-on-surface-variant disabled:pr-6",
    secondary:
      "border border-transparent bg-surface-card px-6 text-on-surface hover:bg-surface-tray active:border-on-surface focus-visible:outline-on-sky disabled:bg-surface-tray disabled:text-on-surface-variant",
  },
};

type CommonProps = {
  variant?: Variant;
  tone?: Tone;
  className?: string;
  children: ReactNode;
  showArrow?: boolean;
};

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

function ArrowDisc({ tone, disabled }: { tone: Tone; disabled?: boolean }) {
  if (disabled) return null;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-on-primary text-primary transition-transform duration-160 ease-system group-hover:translate-x-0.5",
        tone === "sky" && "bg-surface-card text-on-surface",
      )}
    >
      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
    </span>
  );
}

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const {
    variant = "primary",
    tone = "light",
    className,
    children,
    showArrow = true,
    ...rest
  } = props;
  const hasArrow = variant === "primary" && showArrow;
  const classes = cn(
    base,
    "group",
    variants[tone][variant],
    hasArrow && "pr-2",
    className,
  );

  if ("href" in rest && typeof rest.href === "string") {
    const { href, ...anchorProps } = rest;
    return (
      <a href={href} className={classes} {...anchorProps}>
        <span>{children}</span>
        {hasArrow ? <ArrowDisc tone={tone} /> : null}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  const disabled = Boolean(buttonProps.disabled);
  return (
    <button className={classes} {...buttonProps}>
      <span>{children}</span>
      {hasArrow ? <ArrowDisc tone={tone} disabled={disabled} /> : null}
    </button>
  );
}

export function buttonVariants({
  variant = "primary",
  tone = "light",
  className,
}: {
  variant?: Variant;
  tone?: Tone;
  className?: string;
} = {}) {
  return cn(base, variants[tone][variant], className);
}
