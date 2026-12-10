import { FaItchIo } from "react-icons/fa";
import demoBackground from "@/assets/images/demo.jpg";
import { ButtonLink } from "@/components/button-link";
import { ParallaxBackground } from "@/components/parallax-background";
import { links } from "@/lib/site";

export function Demo() {
  return (
    <section
      id="demo"
      data-nav="#demo"
      className="parallax parallax-zoom relative flex min-h-[26rem] scroll-mt-16 items-center overflow-clip bg-ink text-white lg:min-h-[900px] lg:scroll-mt-[76px]"
    >
      <ParallaxBackground src={demoBackground} alt="Archesis Gameplay" />
      {/* Scrim: darkens the side the text sits on. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(90deg,rgb(40_40_53/0.72),rgb(40_40_53/0.35)_55%,rgb(40_40_53/0.05))]"
      />
      <div className="relative w-full px-gutter py-20">
        <div data-reveal className="max-w-[560px]">
          <h2 className="max-w-[520px] text-display-lg">Play the free demo</h2>
          <p className="mt-4 text-xl leading-[1.67] lg:mt-6">
            Play the free demo now on itch.io!
          </p>
          <ButtonLink
            href={links.itch}
            external
            variant="coral"
            size="lg"
            className="mt-8 lg:mt-11"
          >
            <FaItchIo aria-hidden className="size-5" />
            Play on itch.io
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
