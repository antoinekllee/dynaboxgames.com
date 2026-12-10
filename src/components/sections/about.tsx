import trailerPoster from "@/assets/images/trailer-poster.jpg";
import { Trailer } from "@/components/trailer";
import { trailer } from "@/lib/site";

export function About() {
  return (
    <section
      id="archesis"
      data-nav="#archesis"
      className="scroll-mt-16 bg-white px-gutter py-section lg:scroll-mt-[76px]"
    >
      <div data-reveal className="mx-auto max-w-[780px] lg:text-center">
        <h2 className="text-display-md text-coral">Archesis</h2>
        <p className="mt-5 text-lg leading-[1.75] lg:mt-7">
          Save the kingdom of Archesis in this unique 2D metroidvania game where
          you can freeze time! Traverse a vast kingdom packed with exciting
          encounters, unlock new abilities, and overcome its various obstacles!
          Skillfully harness the power of time, as time only moves when you
          move.
        </p>
      </div>
      <div data-reveal className="mx-auto mt-10 max-w-[1080px] lg:mt-16">
        <Trailer
          youtubeId={trailer.youtubeId}
          title={trailer.title}
          poster={trailerPoster}
        />
      </div>
    </section>
  );
}
