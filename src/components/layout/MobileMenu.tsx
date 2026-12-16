"use client";

import { useEffect } from "react";
import type { RefObject } from "react";
import type { NavItem } from "@/content/site";
import { cn } from "@/lib/cn";

type MobileMenuProps = {
  id: string;
  open: boolean;
  items: NavItem[];
  cta: NavItem;
  activeHref: string;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

export function MobileMenu({ id, open, items, cta, activeHref, onClose, triggerRef }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      onClose();
      triggerRef.current?.focus();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose, triggerRef]);

  return (
    <div id={id} hidden={!open} className="border-t border-mist-200 bg-white lg:hidden">
      <nav aria-label="Mobile" className="mx-auto flex w-full max-w-[1200px] flex-col gap-1 px-5 py-4 sm:px-8">
        {items.map((item) => {
          const active = activeHref === item.href;
          return (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={active ? "location" : undefined}
              className={cn(
                "flex min-h-11 items-center rounded-lg px-3 text-base font-medium transition-colors",
                active
                  ? "bg-brand-50 text-brand-700"
                  : "text-ink-700 hover:bg-mist-50 hover:text-brand-700",
              )}
            >
              {item.label}
            </a>
          );
        })}
        <a
          href={cta.href}
          onClick={onClose}
          className="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg bg-accent-600 px-4 text-base font-semibold text-white transition-colors hover:bg-accent-700"
        >
          {cta.label}
        </a>
      </nav>
    </div>
  );
}
