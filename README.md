# dynaboxgames.com

Website for [Dynabox Games](https://www.dynaboxgames.com), the studio behind
[Archesis](https://store.steampowered.com/app/2369930/Archesis/).

A single static page built with [Next.js](https://nextjs.org) (App Router),
TypeScript and Tailwind CSS. It is a rebuild of the studio's original Wix site.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # production build
```

## Where things live

| Path                        | What                                              |
| --------------------------- | ------------------------------------------------- |
| `src/app/page.tsx`          | The page: which sections appear, in what order    |
| `src/components/sections/`  | One file per section (hero, about, features, ...) |
| `src/components/`           | Header, footer, gallery, trailer and other pieces |
| `src/app/layout.tsx`        | Fonts and SEO metadata                            |
| `src/app/globals.css`       | Colours, type scale, animations, scroll effects   |
| `src/lib/site.ts`           | Site name, description, links and nav items       |
| `src/lib/features.ts`       | "Game features" copy (taken from the Steam page)  |
| `src/lib/gallery-images.ts` | Gallery screenshots, in display order             |
| `src/assets/images/`        | Original full-resolution artwork and screenshots  |
| `src/app/icon.png` etc.     | Favicon, Apple touch icon and social share image  |

To change a link (Steam, itch.io, socials, trailer) edit `src/lib/site.ts`.
To add a screenshot, drop it in `src/assets/images/gallery/` and add it to
`src/lib/gallery-images.ts`.

## Fonts

Body text is Raleway (self-hosted through `next/font`). Headings use Avenir
Heavy where the visitor's device has it (macOS, iOS) and fall back to Albert
Sans elsewhere. Avenir is a commercial typeface, so it is not bundled; with a
web licence, load it via `next/font/local` in `src/app/layout.tsx` and put it
first in `--font-display` in `src/app/globals.css`.
