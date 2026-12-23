"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { NavItem } from "@/content/site";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";

type MobileMenuProps = {
  id: string;
  open: boolean;
  items: NavItem[];
  cta: NavItem;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

export function MobileMenu({ id, open, items, cta, onClose, triggerRef }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((element) => element.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      trigger?.focus({ preventScroll: true });
    };
  }, [open, onClose, triggerRef]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[70] transition-opacity duration-[320ms] ease-system",
        open ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-hidden={!open}
      inert={!open}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-scrim" />
      <div
        ref={panelRef}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "relative flex min-h-full flex-col bg-surface px-4 pb-8 pt-4 transition-transform duration-[320ms] ease-system md:px-12",
          open ? "translate-y-0" : "-translate-y-2",
        )}
      >
        <div className="flex h-14 items-center justify-between gap-4">
          <a
            href="#home"
            onClick={onClose}
            aria-label={site.company.name}
            className="inline-flex min-h-11 items-center rounded-pill bg-surface-card px-3 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Image
              src="/logo-rajm.svg"
              alt={site.company.name}
              width={1130}
              height={310}
              className="h-9 w-auto"
            />
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-hairline-strong bg-surface-card px-4 text-button font-medium text-on-surface transition-colors duration-160 ease-system hover:bg-surface-tray focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            <span>Close</span>
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-10 flex-1">
          <ul className="divide-y divide-hairline">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={onClose}
                  className="flex min-h-14 items-center rounded-xs px-2 text-title font-display font-medium text-on-surface transition-colors duration-160 ease-system hover:bg-surface-tray focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:bg-surface-tray"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button
          href={cta.href}
          variant="primary"
          tone="light"
          onClick={onClose}
          className="mt-8 w-full"
        >
          {cta.label}
        </Button>
      </div>
    </div>
  );
}
