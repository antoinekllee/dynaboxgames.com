import Image from "next/image";
import { FaSteam } from "react-icons/fa";
import logo from "@/assets/images/logo.png";
import { links, navItems, site } from "@/lib/site";
import { ButtonLink } from "./button-link";
import { DesktopNav } from "./desktop-nav";
import { HeaderShell } from "./header-shell";
import { MobileNav } from "./mobile-nav";
import { SocialLinks } from "./social-links";

export function SiteHeader() {
  return (
    <HeaderShell>
      <div className="pointer-events-auto flex h-16 items-center justify-between bg-ink px-gutter text-white transition-[height,box-shadow] duration-500 ease-soft group-data-[scrolled=true]/header:shadow-[0_10px_30px_-12px_rgb(0_0_0/0.5)] lg:h-[120px] lg:group-data-[scrolled=true]/header:h-[76px]">
        <a href="#top" aria-label={`${site.name} home`} className="block">
          <Image
            src={logo}
            alt={site.name}
            preload
            sizes="(min-width: 80rem) 242px, (min-width: 64rem) 210px, 150px"
            className="h-auto w-[150px] transition-[width] duration-500 ease-soft lg:w-[210px] lg:group-data-[scrolled=true]/header:w-[170px] xl:w-[242px]"
          />
        </a>

        <div className="hidden items-center gap-5 lg:flex">
          <DesktopNav items={navItems} />
          <SocialLinks />
          <ButtonLink href={links.steam} external variant="coral" size="sm">
            <FaSteam aria-hidden className="size-4" />
            Wishlist
          </ButtonLink>
        </div>

        <MobileNav items={navItems}>
          <div className="flex flex-col items-center gap-3">
            <ButtonLink
              href={links.steam}
              external
              variant="coral"
              className="w-60"
            >
              <FaSteam aria-hidden className="size-5" />
              Wishlist on Steam
            </ButtonLink>
            <ButtonLink
              href={links.itch}
              external
              variant="glass"
              className="w-60"
            >
              Play the free demo
            </ButtonLink>
          </div>
          <SocialLinks className="gap-3" iconClassName="size-6" />
        </MobileNav>
      </div>
    </HeaderShell>
  );
}
