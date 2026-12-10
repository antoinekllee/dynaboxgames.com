import { Gallery } from "@/components/gallery";
import { RevealObserver } from "@/components/reveal-observer";
import { About } from "@/components/sections/about";
import { Demo } from "@/components/sections/demo";
import { Features } from "@/components/sections/features";
import { Hero } from "@/components/sections/hero";
import { Social } from "@/components/sections/social";
import { Wishlist } from "@/components/sections/wishlist";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { galleryImages } from "@/lib/gallery-images";

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />

      <main>
        <Hero />
        <About />
        <Features />
        <Wishlist />
        <section
          id="gallery"
          data-nav="#gallery"
          className="scroll-mt-16 overflow-hidden bg-white py-section lg:scroll-mt-[76px]"
        >
          <Gallery title="Gallery" images={galleryImages} />
        </section>
        <Demo />
        <Social />
      </main>

      <SiteFooter />
      <RevealObserver />
    </div>
  );
}
