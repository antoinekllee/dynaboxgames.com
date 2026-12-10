"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  type KeyboardEvent,
  type PointerEvent,
  type Ref,
} from "react";
import type { GalleryImage } from "./gallery";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "./icons";

type GalleryLightboxProps = {
  ref: Ref<HTMLDialogElement>;
  images: readonly GalleryImage[];
  /** Index of the screenshot on show, or null while closed. */
  active: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
};

const control =
  "flex size-12 items-center justify-center text-white/80 transition-[background-color,color] duration-300 hover:bg-white/10 hover:text-white";

/** Horizontal distance a touch must travel to count as a swipe. */
const SWIPE_THRESHOLD = 50;

const pad = (value: number) => String(value).padStart(2, "0");

/** Full-screen screenshot viewer: arrows, keyboard, swipe and thumbnails. */
export function GalleryLightbox({
  ref,
  images,
  active,
  onChange,
  onClose,
}: GalleryLightboxProps) {
  const thumbsRef = useRef<HTMLUListElement>(null);
  const swipeStart = useRef<number | null>(null);

  // Keep the current thumbnail in view as the selection moves.
  useEffect(() => {
    if (active === null) return;
    thumbsRef.current?.children[active]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [active]);

  function step(direction: 1 | -1) {
    if (active === null) return;
    onChange((active + direction + images.length) % images.length);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    swipeStart.current = event.pointerType === "mouse" ? null : event.clientX;
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (swipeStart.current === null) return;
    const delta = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(delta) > SWIPE_THRESHOLD) step(delta < 0 ? 1 : -1);
  }

  const current = active === null ? null : images[active];
  const neighbours =
    active === null
      ? []
      : [
          images[(active + 1) % images.length],
          images[(active - 1 + images.length) % images.length],
        ];

  return (
    <dialog
      ref={ref}
      aria-label="Screenshot viewer"
      onClose={onClose}
      onKeyDown={onKeyDown}
      className="fade-dialog h-dvh max-h-none w-screen max-w-none bg-[#14141b]/97 text-white backdrop-blur-sm backdrop:bg-transparent open:flex open:flex-col"
    >
      <div className="flex h-16 shrink-0 items-center justify-between pr-2 pl-5 lg:pr-4 lg:pl-8">
        <p className="text-sm tracking-[0.12em] tabular-nums">
          {active !== null && (
            <>
              <span className="sr-only">Screenshot </span>
              <span className="font-semibold">{pad(active + 1)}</span>
              <span aria-hidden className="mx-2 text-white/40">
                /
              </span>
              <span className="sr-only"> of </span>
              <span className="text-white/60">{pad(images.length)}</span>
            </>
          )}
        </p>
        <button
          type="button"
          aria-label="Close"
          onClick={(event) => event.currentTarget.closest("dialog")?.close()}
          className={control}
        >
          <CloseIcon className="size-6" />
        </button>
      </div>

      <div className="flex min-h-0 grow items-center">
        <button
          type="button"
          aria-label="Previous screenshot"
          onClick={() => step(-1)}
          className={`${control} mx-1 hidden shrink-0 sm:flex lg:mx-4`}
        >
          <ArrowLeftIcon className="size-6" />
        </button>

        <div
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onClick={(event) => {
            // A click beside the picture, not on it, closes the viewer.
            if (event.target === event.currentTarget) {
              event.currentTarget.closest("dialog")?.close();
            }
          }}
          className="flex h-full min-w-0 grow touch-pinch-zoom items-center justify-center px-3 sm:px-0"
        >
          {current && (
            <Image
              // Remount on change so each screenshot fades in.
              key={current.src.src}
              src={current.src}
              alt={current.alt}
              sizes="100vw"
              quality={90}
              placeholder="blur"
              draggable={false}
              className="max-h-full w-auto max-w-full animate-fade object-contain shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)] select-none"
            />
          )}
        </div>

        <button
          type="button"
          aria-label="Next screenshot"
          onClick={() => step(1)}
          className={`${control} mx-1 hidden shrink-0 sm:flex lg:mx-4`}
        >
          <ArrowRightIcon className="size-6" />
        </button>
      </div>

      <ul
        ref={thumbsRef}
        aria-label="All screenshots"
        className="no-scrollbar flex shrink-0 gap-2 overflow-x-auto px-5 py-4 lg:justify-center lg:py-6"
      >
        {images.map((image, index) => (
          <li key={image.src.src} className="shrink-0">
            <button
              type="button"
              aria-label={`Show ${image.alt}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => onChange(index)}
              className="block opacity-40 outline-offset-2 transition-opacity duration-300 hover:opacity-80 aria-[current]:opacity-100 aria-[current]:outline aria-[current]:outline-2 aria-[current]:outline-coral"
            >
              <Image
                src={image.src}
                alt=""
                sizes="96px"
                className="aspect-video h-auto w-20 object-cover lg:w-24"
              />
            </button>
          </li>
        ))}
      </ul>

      {/* Fetch the screenshots either side so stepping through is instant. */}
      {neighbours.map((image) => (
        <Image
          key={image.src.src}
          src={image.src}
          alt=""
          sizes="100vw"
          quality={90}
          loading="eager"
          aria-hidden
          className="hidden"
        />
      ))}
    </dialog>
  );
}
