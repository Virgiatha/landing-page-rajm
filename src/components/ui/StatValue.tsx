"use client";

import { useEffect, useRef, useState } from "react";

const SCRAMBLE_INTERVAL_MS = 60;
const SCRAMBLE_DURATION_MS = 800;

function scramble(value: string) {
  const match = value.match(/\d+/);
  if (!match || match.index === undefined) return value;

  const target = Number(match[0]);
  const ceiling = Number.isFinite(target) && target > 0 ? target : 99;
  const rolled = Math.floor(Math.random() * (ceiling + 1));

  return `${value.slice(0, match.index)}${rolled}${value.slice(match.index + match[0].length)}`;
}

export function StatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    let interval: ReturnType<typeof setInterval> | undefined;
    let timeout: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        interval = setInterval(() => setDisplay(scramble(value)), SCRAMBLE_INTERVAL_MS);
        timeout = setTimeout(() => {
          clearInterval(interval);
          setDisplay(value);
        }, SCRAMBLE_DURATION_MS);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [value]);

  return <span ref={ref}>{display}</span>;
}
