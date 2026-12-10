import Image from "next/image";
import logo from "@/assets/images/logo.png";
import { navItems, site } from "@/lib/site";
import { MobileNav } from "./mobile-nav";
import { SocialLinks } from "./social-links";

export function SiteHeader() {
  return (
    <header className="relative flex h-20 items-center justify-center bg-ink px-5 text-white lg:h-[120px] lg:justify-between lg:px-20 lg:pt-2.5">
      <a href="#top" aria-label={`${site.name} home`} className="block">
        <Image
          src={logo}
          alt={site.name}
          preload
          sizes="(min-width: 64rem) 242px, 150px"
          className="h-auto w-[150px] lg:w-[242px]"
        />
      </a>

      <div className="hidden items-center lg:flex">
        <nav aria-label="Site">
          <ul className="flex text-sm leading-[30px]">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="block px-2.5 transition-colors duration-[400ms] hover:text-coral"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks className="ml-[15px] gap-2.5" />
      </div>

      <div className="absolute top-1/2 right-4 -translate-y-1/2">
        <MobileNav items={navItems}>
          <SocialLinks className="gap-6" iconClassName="size-6" />
        </MobileNav>
      </div>
    </header>
  );
}
