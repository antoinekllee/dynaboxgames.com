"use client";

import Image, { type StaticImageData } from "next/image";
import {
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
  type UIEvent,
} from "react";
import { GalleryLightbox } from "./gallery-lightbox";
import { ArrowLeftIcon, ArrowRightIcon, ExpandIcon } from "./icons";

export type GalleryImage = { src: StaticImageData; alt: string };

type GalleryProps = {
  title: string;
  images: readonly GalleryImage[];
};

const arrowButton =
  "flex size-12 items-center justify-center border border-plum/25 text-plum transition-[background-color,border-color,color,opacity] duration-300 hover:border-plum hover:bg-plum hover:text-white disabled:pointer-events-none disabled:opacity-30";

/** How far the mouse must travel before a press counts as a drag, not a click. */
const DRAG_THRESHOLD = 6;

const pad = (value: number) => String(value).padStart(2, "0");

/** Distance between the left edges of two neighbouring slides. */
function slideStep(track: HTMLElement) {
  const first = track.children[0] as HTMLElement | undefined;
  const second = track.children[1] as HTMLElement | undefined;
  if (!first) return 1;
  return second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
}

export function Gallery({ title, images }: GalleryProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, scrollLeft: 0 });

  const [index, setIndex] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  function onScroll(event: UIEvent<HTMLUListElement>) {
    const track = event.currentTarget;
    const max = track.scrollWidth - track.clientWidth;
    const end = track.scrollLeft >= max - 4;
    setAtEnd(end);
    setIndex(
      end
        ? images.length - 1
        : Math.min(
            images.length - 1,
            Math.round(track.scrollLeft / slideStep(track)),
          ),
    );
    // Written straight to the DOM: it changes on every scroll frame. The bar
    // is 1/n of the rail wide, so it travels (n - 1) of its own widths.
    if (progressRef.current) {
      const progress = max > 0 ? track.scrollLeft / max : 0;
      progressRef.current.style.transform = `translateX(${progress * (images.length - 1) * 100}%)`;
    }
  }

  function scrollToSlide(target: number, behavior: ScrollBehavior = "smooth") {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(images.length - 1, target));
    track.scrollTo({ left: clamped * slideStep(track), behavior });
  }

  // Click-and-drag scrolling for mouse users. Touch and trackpads already
  // scroll the track natively.
  function onPointerDown(event: PointerEvent<HTMLUListElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      scrollLeft: event.currentTarget.scrollLeft,
    };
  }

  function onPointerMove(event: PointerEvent<HTMLUListElement>) {
    const state = drag.current;
    if (!state.active) return;
    const delta = event.clientX - state.startX;
    if (!state.moved) {
      if (Math.abs(delta) < DRAG_THRESHOLD) return;
      state.moved = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    event.currentTarget.scrollLeft = state.scrollLeft - delta;
  }

  function onPointerEnd(event: PointerEvent<HTMLUListElement>) {
    const state = drag.current;
    if (!state.active) return;
    state.active = false;
    if (!state.moved) return;
    setDragging(false);
    // Settle on a slide, as scroll snapping would have. Dragging more than a
    // sixth of a slide is enough to carry on to the next one.
    const track = event.currentTarget;
    const position = track.scrollLeft / slideStep(track);
    const forwards = track.scrollLeft > state.scrollLeft;
    scrollToSlide(
      forwards ? Math.ceil(position - 1 / 6) : Math.floor(position + 1 / 6),
    );
  }

  function onClickCapture(event: MouseEvent<HTMLUListElement>) {
    // The click that ends a drag should not open the lightbox.
    if (drag.current.moved) {
      drag.current.moved = false;
      event.preventDefault();
      event.stopPropagation();
    }
  }

  function open(target: number) {
    setActive(target);
    dialogRef.current?.showModal();
  }

  function onLightboxClose() {
    // Leave the carousel on the screenshot that was being viewed.
    if (active !== null) scrollToSlide(active, "instant");
    setActive(null);
  }

  return (
    <>
      <div
        data-reveal
        className="flex items-end justify-between gap-6 px-gutter"
      >
        <h2 className="text-display-md text-coral">{title}</h2>
        <div className="flex items-center gap-5">
          <p className="hidden text-sm tracking-[0.12em] tabular-nums sm:block">
            <span className="sr-only">Screenshot </span>
            <span className="font-semibold">{pad(index + 1)}</span>
            <span aria-hidden className="mx-2 text-plum/40">
              /
            </span>
            <span className="sr-only"> of </span>
            <span className="text-plum/60">{pad(images.length)}</span>
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous screenshot"
              disabled={index === 0}
              onClick={() => scrollToSlide(index - 1)}
              className={arrowButton}
            >
              <ArrowLeftIcon className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next screenshot"
              disabled={atEnd}
              onClick={() => scrollToSlide(index + 1)}
              className={arrowButton}
            >
              <ArrowRightIcon className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        data-reveal
        style={{ "--reveal-delay": "120ms" } as CSSProperties}
      >
        <ul
          ref={trackRef}
          onScroll={onScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onClickCapture={onClickCapture}
          onDragStart={(event) => event.preventDefault()}
          className={`no-scrollbar mt-8 flex gap-3 overflow-x-auto overscroll-x-contain scroll-px-gutter px-gutter select-none lg:mt-12 lg:gap-5 ${
            dragging ? "cursor-grabbing" : "snap-x snap-mandatory"
          }`}
        >
          {images.map((image, slide) => (
            <li
              key={image.src.src}
              className="w-[86%] shrink-0 snap-start sm:w-[72%] lg:w-[min(1067px,74vw)]"
            >
              <button
                type="button"
                onClick={() => open(slide)}
                aria-label={`View ${image.alt} full screen`}
                className={`group relative block w-full overflow-hidden bg-ink ${
                  dragging ? "pointer-events-none" : "cursor-zoom-in"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  sizes="(min-width: 64rem) min(1067px, 74vw), (min-width: 40rem) 72vw, 86vw"
                  quality={90}
                  placeholder="blur"
                  draggable={false}
                  className="aspect-video h-auto w-full object-cover transition-transform duration-[900ms] ease-soft group-hover:scale-[1.035] group-focus-visible:scale-[1.035]"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgb(40_40_53/0.55),transparent_45%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden
                  className="absolute right-4 bottom-4 flex translate-y-2 items-center gap-2.5 bg-white px-4 py-2.5 text-sm font-medium text-ink opacity-0 transition-[opacity,translate] duration-500 ease-soft group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 lg:right-6 lg:bottom-6"
                >
                  <ExpandIcon className="size-4" />
                  View
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mx-gutter mt-6 h-px overflow-hidden bg-plum/15 lg:mt-10">
          <div
            ref={progressRef}
            className="h-full bg-coral"
            style={{ width: `${100 / images.length}%` }}
          />
        </div>
      </div>

      <GalleryLightbox
        ref={dialogRef}
        images={images}
        active={active}
        onChange={setActive}
        onClose={onLightboxClose}
      />
    </>
  );
}
