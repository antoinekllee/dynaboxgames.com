import { SocialLinks } from "./social-links";

export function SiteFooter() {
  return (
    <footer className="flex flex-col items-center bg-white px-5 pt-10 pb-6 lg:pt-[60px] lg:pb-8">
      <SocialLinks className="gap-2.5 text-black" />
      <p className="mt-6 text-center text-sm leading-[25px] lg:mt-[43px]">
        ©2022 by Dynabox Games.
      </p>
    </footer>
  );
}
