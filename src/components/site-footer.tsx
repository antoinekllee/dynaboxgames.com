import Image from "next/image";
import logo from "@/assets/images/logo.png";
import { navItems, site } from "@/lib/site";
import { ArrowUpIcon } from "./icons";
import { SocialLinks } from "./social-links";

export function SiteFooter() {
  return (
    <footer className="bg-ink-deep px-gutter text-white/70">
      <div className="flex flex-col items-center gap-8 py-14 lg:flex-row lg:justify-between lg:py-16">
        <a href="#top" aria-label={`${site.name} home`}>
          <Image
            src={logo}
            alt={site.name}
            sizes="190px"
            className="h-auto w-[190px]"
          />
        </a>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm sm:gap-x-7">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors duration-300 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinks className="gap-1 text-white" />
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-sm sm:flex-row">
        <p>© 2022–2026 Dynabox Games.</p>
        <a
          href="#top"
          className="group inline-flex items-center gap-2 transition-colors duration-300 hover:text-white"
        >
          Back to top
          <ArrowUpIcon className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
