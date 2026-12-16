"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { MobileMenu } from "./MobileMenu";

const MENU_ID = "mobile-menu";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [...new Set([...site.nav.map((item) => item.href), "#why-us", "#contact"])].map(
      (href) => href.slice(1),
    );
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const close = useCallback(() => setOpen(false), []);

  const navActiveHref = site.nav.some((item) => item.href === activeHref) ? activeHref : "";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-[box-shadow,border-color] duration-300",
        scrolled ? "border-mist-200 shadow-soft" : "border-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 transition-[height] duration-300 sm:px-8",
          scrolled ? "h-16" : "h-20",
        )}
      >
        <a href="#home" aria-label={site.company.name} className="flex shrink-0 items-center">
          <Image
            src="/logo-rajm.svg"
            alt={site.company.name}
            width={1130}
            height={310}
            className="h-9 w-auto sm:h-11"
          />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {site.nav.map((item) => {
            const active = navActiveHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "relative rounded-md px-4 py-2 text-sm font-medium transition-colors",
                  active ? "text-brand-700" : "text-ink-600 hover:text-brand-700",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-600 transition-transform duration-200",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.cta.href}
            className="hidden min-h-11 items-center justify-center rounded-lg bg-accent-600 px-5 text-sm font-semibold text-white shadow-soft transition-[background-color,transform,box-shadow] duration-200 hover:bg-accent-700 motion-safe:hover:-translate-y-0.5 hover:shadow-lift sm:inline-flex"
          >
            {site.cta.label}
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-mist-200 text-ink-700 transition-colors hover:border-brand-300 hover:text-brand-700 lg:hidden"
          >
            {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <MobileMenu
        id={MENU_ID}
        open={open}
        items={site.nav}
        cta={site.cta}
        activeHref={navActiveHref}
        onClose={close}
        triggerRef={menuButtonRef}
      />
    </header>
  );
}
