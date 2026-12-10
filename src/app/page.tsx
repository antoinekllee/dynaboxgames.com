import Image from "next/image";
import demoBackground from "@/assets/images/demo.jpg";
import heroBackground from "@/assets/images/hero.jpg";
import steamWishlist from "@/assets/images/steam-wishlist.png";
import { ButtonLink } from "@/components/button-link";
import { Gallery } from "@/components/gallery";
import { ParallaxBackground } from "@/components/parallax-background";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { galleryImages } from "@/lib/gallery-images";
import { links } from "@/lib/site";

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />

      <main>
        {/* Welcome */}
        <section className="parallax relative overflow-clip bg-mist text-white">
          <ParallaxBackground src={heroBackground} alt="" preload />
          <div className="relative mx-auto max-w-[820px] px-12 pt-[clamp(6.5rem,15.56vw,14rem)] pb-[clamp(7rem,15.5vw,13.9375rem)] lg:px-0 lg:text-center">
            <h1 className="text-display-xl text-balance">Welcome to Dynabox Games</h1>
            <p className="mt-4 text-2xl leading-[1.41] lg:mt-[34px] lg:text-[22px]">
              Working on Archesis!
            </p>
            <p className="mt-4 text-lg leading-[1.75] lg:mt-[30px]">
              A 2D metroidvania game where you can freeze time!
            </p>
            <div className="mt-4 flex flex-col items-start gap-5 lg:mt-[50px] lg:flex-row lg:justify-center">
              <ButtonLink
                href="#wishlist"
                variant="plum"
                className="w-[200px] text-lg lg:w-auto"
              >
                Wishlist on Steam
              </ButtonLink>
              <ButtonLink
                href="#demo"
                variant="plum-outline"
                className="w-[200px] text-lg lg:w-auto"
              >
                Try the free demo
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* Trailer + about the game */}
        <section
          id="archesis"
          className="flex flex-col bg-white px-3 pt-14 pb-14 lg:px-6 lg:pt-[100px] lg:pb-[116px]"
        >
          <div className="order-2 mx-auto mt-11 aspect-video w-full max-w-[940px] bg-black lg:order-1 lg:mt-0">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${links.trailerId}?rel=0`}
              title="Archesis - Early Trailer"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="size-full"
            />
          </div>
          <div className="order-1 mx-auto max-w-[780px] px-3 text-center lg:order-2 lg:mt-[65px] lg:px-0">
            <h2 className="text-display-md text-coral">Archesis</h2>
            <p className="mt-3.5 text-lg leading-[1.75] lg:mt-[26px]">
              Save the kingdom of Archesis in this unique 2D metroidvania game
              where you can freeze time! Traverse a vast kingdom packed with
              exciting encounters, unlock new abilities, and overcome its
              various obstacles! Skillfully harness the power of time, as time
              only moves when you move.
            </p>
          </div>
        </section>

        {/* Wishlist */}
        <section
          id="wishlist"
          className="bg-ink px-3 pt-14 pb-14 text-white lg:px-6 lg:pt-[101px] lg:pb-[120px]"
        >
          <div className="mx-auto max-w-[940px]">
            <h2 className="text-display-lg lg:text-center">
              Wishlist Archesis now on Steam!
            </h2>
            <iframe
              src={links.steamWidget}
              title="Archesis on Steam"
              loading="lazy"
              className="mt-11 hidden h-[190px] w-full sm:block lg:mt-[69px]"
            />
            {/* Steam's widget needs more room than a phone has. */}
            <ButtonLink
              href={links.steam}
              external
              variant="coral"
              className="mt-8 text-lg sm:hidden"
            >
              Wishlist on Steam
            </ButtonLink>
          </div>
        </section>

        <a
          href={links.steam}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Add Archesis to your wishlist on Steam"
          className="block bg-mist"
        >
          <Image
            src={steamWishlist}
            alt="The Archesis store page on Steam, with arrows pointing at the “Add to your wishlist” button"
            sizes="100vw"
            quality={90}
            placeholder="blur"
            className="aspect-[4/3] h-auto w-full object-cover md:aspect-auto md:h-[min(900px,62.5vw)]"
          />
        </a>

        {/* Gallery */}
        <section
          id="gallery"
          aria-label="Gallery"
          className="bg-white py-9 lg:px-20 lg:py-20"
        >
          <Gallery images={galleryImages} />
        </section>

        {/* Demo */}
        <section
          id="demo"
          className="parallax parallax-zoom relative overflow-clip bg-mist text-white"
        >
          <ParallaxBackground src={demoBackground} alt="Archesis Gameplay" />
          <div className="relative mx-auto max-w-[780px] px-3 py-[clamp(5rem,19.3vw,17.375rem)] lg:px-0">
            <div className="max-w-[520px]">
              <h2 className="text-display-lg">Play the free demo</h2>
              <p className="mt-3.5 text-xl leading-[1.67] lg:mt-[26px]">
                Play the free demo now on itch.io!
              </p>
              <ButtonLink
                href={links.itch}
                external
                variant="plum"
                className="mt-4 text-[15px] lg:mt-[60px]"
              >
                Play
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* Social */}
        <section
          id="social"
          className="bg-white px-3 pt-14 pb-14 lg:px-6 lg:pt-[100px] lg:pb-[100px]"
        >
          <div className="mx-auto max-w-[780px] lg:text-center">
            <h2 className="text-display-md text-coral">
              Follow us&nbsp;on social media
            </h2>
            <p className="mt-3.5 text-lg leading-[1.75] lg:mt-[26px]">
              Follow Dynabox Games on social media! We post regular progress
              updates and share important announcements.
            </p>
            <div className="mt-4 flex gap-5 lg:mt-[59px] lg:justify-center">
              <ButtonLink
                href={links.instagram}
                external
                variant="coral"
                className="text-sm"
              >
                Instagram
              </ButtonLink>
              <ButtonLink
                href={links.twitter}
                external
                variant="coral-outline"
                className="text-sm"
              >
                Twitter
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
