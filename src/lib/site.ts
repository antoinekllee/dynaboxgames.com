export const site = {
  name: "Dynabox Games",
  url: "https://www.dynaboxgames.com",
  title: "Home | Dynabox Games",
  description:
    "Dynabox games is an indie game studio currently working on Archesis, a 2D bullet-hell metroidvania game where you can freeze time!",
  googleSiteVerification: "yqsZxHKf8IOD_XCGDbytSeECKe69RapX4y9Um8dm7iU",
} as const;

export const links = {
  steam: "https://store.steampowered.com/app/2369930/Archesis/",
  steamWidget: "https://store.steampowered.com/widget/2369930/",
  itch: "https://dynabox-games.itch.io/archesis",
  instagram: "https://www.instagram.com/dynaboxgames/",
  twitter: "https://twitter.com/DynaboxGames",
  facebook: "https://www.facebook.com/dynaboxgames",
} as const;

export const trailer = {
  youtubeId: "JJNQbAqPwI0",
  title: "Archesis - Early Trailer",
} as const;

/**
 * Header and footer navigation, in page order. Each `href` is also the value
 * sections put in `data-nav` so the header can highlight where you are.
 */
export const navItems = [
  { label: "Home", href: "#top" },
  { label: "Archesis", href: "#archesis" },
  { label: "Wishlist", href: "#wishlist" },
  { label: "Gallery", href: "#gallery" },
  { label: "Demo", href: "#demo" },
] as const;

export type NavItem = (typeof navItems)[number];
