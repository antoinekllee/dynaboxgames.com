"use client";

import { useEffect, useState } from "react";
import type { NavItem } from "@/lib/site";

/**
 * Header links with an underline on the section currently in view. Sections
 * opt in with a `data-nav` attribute holding the matching link's href.
 */
export function DesktopNav({ items }: { items: readonly NavItem[] }) {
  const [active, setActive] = useState<string>(items[0].href);

  useEffect(() => {
    // A zero-height line just above the middle of the viewport: whichever
    // section crosses it is the one being read.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive((entry.target as HTMLElement).dataset.nav ?? "");
          }
        }
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    document
      .querySelectorAll("[data-nav]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Site">
      <ul className="flex text-sm">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              aria-current={item.href === active ? "location" : undefined}
              className="group relative block px-3 py-2 text-white/75 transition-colors duration-300 hover:text-white aria-[current]:text-white"
            >
              {item.label}
              <span
                aria-hidden
                className="absolute inset-x-3 bottom-0.5 h-px origin-left scale-x-0 bg-coral transition-transform duration-500 ease-soft group-hover:scale-x-100 group-aria-[current]:scale-x-100"
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
