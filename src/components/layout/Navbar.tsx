"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { MobileMenu } from "./MobileMenu";

const MENU_ID = "mobile-menu";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex items-center justify-between transition-[margin,height,width,max-width,padding,background-color,border-color,box-shadow] duration-[320ms] ease-system lg:grid lg:grid-cols-[1fr_auto_1fr]",
          scrolled
            ? "mt-2 h-[60px] w-[calc(100%-16px)] rounded-pill border border-[rgba(11,18,32,0.06)] bg-header-glass px-4 shadow-header backdrop-blur-[20px] backdrop-saturate-[1.4] md:mt-3.5 md:h-16 md:w-[calc(100%-48px)] md:max-w-[1120px] md:px-3"
            : "h-16 w-full border border-transparent px-5 md:h-20 md:px-8 min-[1200px]:px-12",
        )}
      >
        <a
          href="#home"
          aria-label={site.company.name}
          className={cn(
            "inline-flex min-h-11 items-center justify-self-start rounded-pill transition-[background-color,padding,color] duration-[320ms] ease-system focus-visible:outline-2 focus-visible:outline-offset-2",
            scrolled
              ? "bg-transparent px-0 py-0 focus-visible:outline-primary"
              : "bg-surface-card px-3 py-1 focus-visible:outline-on-sky",
          )}
        >
          <Image
            src="/logo-rajm.svg"
            alt={site.company.name}
            width={1130}
            height={310}
            priority
            className="h-9 w-auto md:h-11"
          />
        </a>

        <nav
          aria-label="Primary"
          className={cn(
            "hidden items-center rounded-pill p-1 transition-[background-color,border-color,box-shadow] duration-[320ms] ease-system lg:flex",
            scrolled
              ? "border border-transparent bg-transparent"
              : "border border-[rgba(255,255,255,0.22)] bg-nav-glass shadow-[inset_0_1px_0_rgba(255,255,255,0.26)] backdrop-blur-[12px]",
          )}
        >
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex min-h-11 items-center rounded-pill px-4 text-nav font-medium transition-colors duration-160 ease-system focus-visible:outline-2 focus-visible:outline-offset-2 active:underline active:underline-offset-4",
                scrolled
                  ? "text-on-surface hover:bg-surface-tray focus-visible:outline-primary"
                  : "text-on-sky hover:bg-[rgba(255,255,255,0.14)] focus-visible:outline-on-sky",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          <a
            href={site.cta.href}
            className={cn(
              "hidden min-h-11 items-center justify-center rounded-pill px-5 text-button font-medium transition-[background-color,color,box-shadow,border-color] duration-[320ms] ease-system focus-visible:outline-2 focus-visible:outline-offset-2 lg:inline-flex",
              scrolled
                ? "bg-primary text-on-primary shadow-glow hover:bg-primary-hover active:bg-primary-pressed focus-visible:outline-primary"
                : "border border-transparent bg-surface-card text-on-surface hover:bg-surface-tray active:border-on-surface focus-visible:outline-on-sky",
            )}
          >
            {site.cta.label}
          </a>

          <button
            ref={triggerRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => setOpen((value) => !value)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-pill bg-inverse-surface py-2 pl-2 pr-4 text-button font-medium text-inverse-on-surface transition-colors duration-160 ease-system hover:bg-inverse-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden",
              scrolled ? "focus-visible:outline-primary" : "focus-visible:outline-on-sky",
            )}
          >
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 items-center justify-center rounded-pill bg-surface-card text-on-surface"
            >
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <span>Menu</span>
          </button>
        </div>
      </div>

      <MobileMenu
        id={MENU_ID}
        open={open}
        items={site.nav}
        cta={site.cta}
        onClose={close}
        triggerRef={triggerRef}
      />
    </header>
  );
}
