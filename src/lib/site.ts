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
  trailerId: "JJNQbAqPwI0",
  instagram: "https://www.instagram.com/dynaboxgames/",
  twitter: "https://twitter.com/DynaboxGames",
  facebook: "https://www.facebook.com/dynaboxgames",
} as const;

export const navItems = [
  { label: "Home", href: "#top" },
  { label: "Archesis", href: "#archesis" },
  { label: "Wishlist", href: "#wishlist" },
  { label: "Demo", href: "#demo" },
  { label: "Gallery", href: "#gallery" },
] as const;
