import { FaInstagram, FaTwitter } from "react-icons/fa";
import { ButtonLink } from "@/components/button-link";
import { links } from "@/lib/site";

export function Social() {
  return (
    <section data-nav="" className="bg-white px-gutter py-section">
      <div data-reveal className="mx-auto max-w-[780px] lg:text-center">
        <h2 className="text-display-md text-coral">
          Follow us&nbsp;on social media
        </h2>
        <p className="mt-5 text-lg leading-[1.75] lg:mt-7">
          Follow Dynabox Games on social media! We post regular progress updates
          and share important announcements.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 sm:gap-4 lg:mt-11 lg:justify-center">
          <ButtonLink href={links.instagram} external variant="coral">
            <FaInstagram aria-hidden className="size-5" />
            Instagram
          </ButtonLink>
          <ButtonLink href={links.twitter} external variant="coral-outline">
            <FaTwitter aria-hidden className="size-5" />
            Twitter
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
