import { FaSteam } from "react-icons/fa";
import heroBackground from "@/assets/images/hero.jpg";
import { ButtonLink } from "@/components/button-link";
import { ArrowRightIcon } from "@/components/icons";
import { ParallaxBackground } from "@/components/parallax-background";

export function Hero() {
  return (
    <section
      data-nav="#top"
      className="parallax relative flex min-h-[calc(100svh-4rem)] items-center overflow-clip bg-ink text-white lg:min-h-[max(40rem,calc(100svh-120px))]"
    >
      <ParallaxBackground src={heroBackground} alt="" hero />
      {/* Scrim: keeps the white type readable over the bright artwork. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(40_40_53/0.5),rgb(40_40_53/0.28)_45%,rgb(40_40_53/0.62))]"
      />

      <div className="relative mx-auto w-full max-w-[920px] px-gutter py-24 lg:px-6 lg:text-center">
        <h1 className="animate-rise text-display-xl text-balance [text-shadow:0_2px_30px_rgb(40_40_53/0.35)]">
          Welcome to Dynabox Games
        </h1>
        <p className="mt-5 animate-rise text-[22px] leading-[1.4] font-medium [animation-delay:140ms] lg:mt-7">
          Working on Archesis!
        </p>
        <p className="mt-2 animate-rise text-lg leading-[1.75] text-white/90 [animation-delay:240ms] lg:mt-3">
          A 2D metroidvania game where you can freeze time!
        </p>
        <div className="mt-8 flex animate-rise flex-col items-start gap-3 [animation-delay:360ms] sm:flex-row sm:gap-4 lg:mt-11 lg:justify-center">
          <ButtonLink href="#wishlist" variant="coral" size="lg">
            <FaSteam aria-hidden className="size-5" />
            Wishlist on Steam
          </ButtonLink>
          <ButtonLink href="#demo" variant="glass" size="lg">
            Try the free demo
            <ArrowRightIcon className="size-5 transition-transform duration-300 group-hover/button:translate-x-1" />
          </ButtonLink>
        </div>
      </div>

      <a
        href="#archesis"
        aria-label="Scroll to the game"
        className="absolute bottom-0 left-1/2 hidden h-20 w-10 -translate-x-1/2 animate-fade justify-center [animation-delay:1200ms] lg:flex"
      >
        <span className="h-full w-px animate-cue bg-white/80" />
      </a>
    </section>
  );
}
