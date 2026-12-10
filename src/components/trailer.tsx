"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { PlayIcon } from "./icons";

type TrailerProps = {
  youtubeId: string;
  title: string;
  poster: StaticImageData;
};

/**
 * Trailer poster that swaps to the YouTube player on click, so YouTube's
 * scripts are only loaded for visitors who actually watch.
 */
export function Trailer({ youtubeId, title, poster }: TrailerProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden bg-black shadow-[0_40px_80px_-40px_rgb(52_52_68/0.6)]">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 size-full cursor-pointer text-left text-white"
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 80rem) 1080px, 100vw"
            quality={90}
            placeholder="blur"
            className="object-cover transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.04]"
          />
          <span
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_top,rgb(40_40_53/0.75),transparent_45%)] transition-opacity duration-500 group-hover:opacity-80"
          />
          <span className="absolute bottom-5 left-5 flex items-center gap-4 lg:bottom-8 lg:left-8 lg:gap-5">
            <span className="flex size-14 items-center justify-center rounded-full bg-coral shadow-lg transition-[scale,background-color] duration-300 ease-soft group-hover:scale-110 group-hover:bg-coral-deep lg:size-[72px]">
              <PlayIcon className="size-6 translate-x-px lg:size-8" />
            </span>
            <span className="hidden sm:block">
              <span className="block font-display text-lg uppercase lg:text-2xl">
                Watch the trailer
              </span>
              <span className="mt-0.5 block text-sm text-white/80 lg:text-base">
                {title}
              </span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
