import Image, { type StaticImageData } from "next/image";

type ParallaxBackgroundProps = {
  src: StaticImageData;
  alt: string;
  /** Preload the image and ease it in on page load. Use for the hero only. */
  hero?: boolean;
};

/**
 * Full-bleed section background with the scroll effect defined in globals.css.
 * The parent section needs the `parallax` class (add `parallax-zoom` for the
 * zoom-in variant) plus `relative overflow-clip`.
 */
export function ParallaxBackground({
  src,
  alt,
  hero = false,
}: ParallaxBackgroundProps) {
  return (
    <div className="parallax-outer">
      <div className="parallax-inner">
        <div className="parallax-image">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="100vw"
            quality={90}
            placeholder="blur"
            preload={hero}
            fetchPriority={hero ? "high" : undefined}
            className={`object-cover ${hero ? "animate-settle" : ""}`}
          />
        </div>
      </div>
    </div>
  );
}
