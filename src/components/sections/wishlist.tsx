import Image from "next/image";
import { FaSteam } from "react-icons/fa";
import steamWishlist from "@/assets/images/steam-wishlist.png";
import { ButtonLink } from "@/components/button-link";
import { links } from "@/lib/site";

export function Wishlist() {
  return (
    <section
      id="wishlist"
      data-nav="#wishlist"
      className="scroll-mt-16 bg-ink px-gutter py-section text-white lg:scroll-mt-[76px]"
    >
      <div data-reveal className="mx-auto max-w-[940px]">
        <h2 className="text-display-lg text-balance lg:text-center">
          Wishlist Archesis now on Steam!
        </h2>
        <iframe
          src={links.steamWidget}
          title="Archesis on Steam"
          loading="lazy"
          className="mt-10 hidden h-[190px] w-full sm:block lg:mt-14"
        />
        {/* Steam's widget needs more room than a phone has. */}
        <ButtonLink
          href={links.steam}
          external
          variant="coral"
          size="lg"
          className="mt-8 sm:hidden"
        >
          <FaSteam aria-hidden className="size-5" />
          Wishlist on Steam
        </ButtonLink>
      </div>

      <a
        data-reveal
        href={links.steam}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Add Archesis to your wishlist on Steam"
        className="group mx-auto mt-10 block max-w-[1080px] overflow-hidden shadow-[0_40px_90px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/10 lg:mt-14"
      >
        <Image
          src={steamWishlist}
          alt="The Archesis store page on Steam, with arrows pointing at the “Add to your wishlist” button"
          sizes="(min-width: 80rem) 1080px, 100vw"
          quality={90}
          placeholder="blur"
          className="h-auto w-full transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.02]"
        />
      </a>
    </section>
  );
}
