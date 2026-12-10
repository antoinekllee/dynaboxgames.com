"use client";

import { useRef, type ReactNode } from "react";

type MobileNavProps = {
  items: readonly { label: string; href: string }[];
  /** Extra content shown under the links (the social icons). */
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
        className="flex size-11 items-center justify-center text-white"
      >
        <svg
          aria-hidden
          viewBox="0 0 28 22"
          className="h-[22px] w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M0 1h28M0 11h28M0 21h28" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site navigation"
        className="h-dvh max-h-none w-screen max-w-none bg-ink text-white open:flex open:flex-col"
      >
        <div className="flex h-20 shrink-0 items-center justify-end px-5">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => dialogRef.current?.close()}
            className="flex size-11 items-center justify-center"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M2 2l20 20M22 2L2 22" />
            </svg>
          </button>
        </div>

        <nav
          aria-label="Site"
          className="flex grow flex-col items-center justify-center gap-10 pb-20"
        >
          <ul className="flex flex-col items-center gap-6 text-2xl">
            {items.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => dialogRef.current?.close()}
                  className="block px-4 py-1 transition-colors duration-[400ms] hover:text-coral"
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
