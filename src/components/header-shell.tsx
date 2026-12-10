"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Sticky header wrapper. Sets `data-scrolled` once the page has moved, which
 * the header bar uses (via `group-data-[scrolled=true]/header:`) to slim down.
 *
 * The wrapper keeps its full height in the page flow so nothing jumps when
 * the bar inside it shrinks; the leftover strip lets clicks through.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) =>
      setScrolled(!entry.isIntersecting),
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 h-10 w-px"
      />
      <header
        data-scrolled={scrolled}
        className="group/header pointer-events-none sticky top-0 z-40 h-16 lg:h-[120px]"
      >
        {children}
      </header>
    </>
  );
}
