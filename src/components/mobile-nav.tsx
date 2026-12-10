"use client";

import { useRef, type ReactNode } from "react";
import type { NavItem } from "@/lib/site";
import { CloseIcon, MenuIcon } from "./icons";

type MobileNavProps = {
  items: readonly NavItem[];
  /** Extra content shown under the links (buttons, social icons). */
  children?: ReactNode;
};

export function MobileNav({ items, children }: MobileNavProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="-mr-2.5 flex size-11 items-center justify-center text-white"
      >
        <MenuIcon className="size-7" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site navigation"
        // Close when a link inside is followed, so the page can scroll to it.
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) {
            event.currentTarget.close();
          }
        }}
        className="fade-dialog h-dvh max-h-none w-screen max-w-none bg-ink text-white open:flex open:flex-col"
      >
        <div className="flex h-16 shrink-0 items-center justify-end px-gutter">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => dialogRef.current?.close()}
            className="-mr-2.5 flex size-11 items-center justify-center"
          >
            <CloseIcon className="size-7" />
          </button>
        </div>

        <nav
          aria-label="Site"
          className="flex grow flex-col items-center justify-center gap-10 px-gutter pb-16"
        >
          <ul className="flex flex-col items-center gap-5 font-display text-3xl uppercase">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block px-4 py-1 transition-colors duration-300 hover:text-coral"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          {children}
        </nav>
      </dialog>
    </div>
  );
}
