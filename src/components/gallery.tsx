"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState, type KeyboardEvent, type UIEvent } from "react";

type GalleryProps = {
  images: readonly { src: StaticImageData; alt: string }[];
};

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 23 39"
      className={`h-[39px] w-[23px] fill-white drop-shadow-[0_1px_4px_rgb(0_0_0/0.45)] ${className}`}
    >
      <path d="M2.005 1.479 3.5 0l18.124 18L3.497 36l-1.49-1.48L18.638 18Z" />
    </svg>
  );
}

const arrowButton =
  "absolute top-1/2 flex size-12 -translate-y-1/2 items-center justify-center transition-opacity duration-300 hover:opacity-70 disabled:pointer-events-none disabled:opacity-0";

export function Gallery({ images }: GalleryProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  function onScroll(event: UIEvent<HTMLUListElement>) {
    const el = event.currentTarget;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }

  function scrollByItem(direction: 1 | -1) {
    const track = trackRef.current;
    const item = track?.firstElementChild;
    if (!track || !item) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (item.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  }

  function open(index: number) {
    setActive(index);
    dialogRef.current?.showModal();
  }

  function step(direction: 1 | -1) {
    setActive((current) =>
      current === null
        ? current
        : (current + direction + images.length) % images.length,
    );
  }

  function onDialogKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  }

  const current = active === null ? null : images[active];

  return (
    <div className="relative">
      <ul
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar flex snap-x snap-mandatory scroll-px-3 gap-3 overflow-x-auto overscroll-x-contain px-3 lg:scroll-px-0 lg:gap-5 lg:px-0"
      >
        {images.map((image, index) => (
          <li
            key={image.src.src}
            className="w-[88%] shrink-0 snap-start lg:w-[min(1067px,83.36%)]"
          >
            <button
              type="button"
              onClick={() => open(index)}
              aria-label={`View ${image.alt} full screen`}
              className="block w-full cursor-zoom-in"
            >
              <Image
                src={image.src}
                alt={image.alt}
                sizes="(min-width: 64rem) min(1067px, 75vw), 88vw"
                quality={90}
                placeholder="blur"
                className="aspect-video h-auto w-full object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        aria-label="Previous Item"
        disabled={atStart}
        onClick={() => scrollByItem(-1)}
        className={`${arrowButton} left-2.5`}
      >
        <Chevron className="-scale-x-100" />
      </button>
      <button
        type="button"
        aria-label="Next Item"
        disabled={atEnd}
        onClick={() => scrollByItem(1)}
        className={`${arrowButton} right-2.5`}
      >
        <Chevron />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Screenshot viewer"
        onClose={() => setActive(null)}
        onClick={(event) => {
          // Clicks on the backdrop land on the dialog element itself.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={onDialogKeyDown}
        className="h-dvh max-h-none w-screen max-w-none bg-black/95 text-white backdrop:bg-transparent"
      >
        {current && (
          <div className="pointer-events-none flex size-full items-center justify-center p-4 lg:p-16">
            <Image
              src={current.src}
              alt={current.alt}
              sizes="100vw"
              quality={90}
              className="pointer-events-auto max-h-full w-auto max-w-full object-contain"
            />
          </div>
        )}

        <button
          type="button"
          aria-label="Close"
          onClick={() => dialogRef.current?.close()}
          className="absolute top-3 right-3 flex size-12 items-center justify-center transition-opacity hover:opacity-70"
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
        <button
          type="button"
          aria-label="Previous screenshot"
          onClick={() => step(-1)}
          className={`${arrowButton} left-1 lg:left-3`}
        >
          <Chevron className="-scale-x-100" />
        </button>
        <button
          type="button"
          aria-label="Next screenshot"
          onClick={() => step(1)}
          className={`${arrowButton} right-1 lg:right-3`}
        >
          <Chevron />
        </button>
      </dialog>
    </div>
  );
}
