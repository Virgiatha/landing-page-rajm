"use client";

import { useEffect, useRef } from "react";
import type { NavItem } from "@/content/site";
import { cn } from "@/lib/cn";

type MobileMenuProps = {
  id: string;
  open: boolean;
  items: NavItem[];
  cta: NavItem;
  activeHref: string;
  onClose: () => void;
};

export function MobileMenu({ id, open, items, cta, activeHref, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <div
      id={id}
      ref={panelRef}
      hidden={!open}
      className="border-t border-mist-200 bg-white lg:hidden"
    >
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
