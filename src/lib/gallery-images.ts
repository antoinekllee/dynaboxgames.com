import gallery01 from "@/assets/images/gallery/gallery-01.png";
import gallery02 from "@/assets/images/gallery/gallery-02.png";
import gallery03 from "@/assets/images/gallery/gallery-03.png";
import gallery04 from "@/assets/images/gallery/gallery-04.png";
import gallery05 from "@/assets/images/gallery/gallery-05.png";
import gallery06 from "@/assets/images/gallery/gallery-06.png";
import gallery07 from "@/assets/images/gallery/gallery-07.png";
import gallery08 from "@/assets/images/gallery/gallery-08.png";
import gallery09 from "@/assets/images/gallery/gallery-09.png";
import gallery10 from "@/assets/images/gallery/gallery-10.png";
import gallery11 from "@/assets/images/gallery/gallery-11.png";
import gallery12 from "@/assets/images/gallery/gallery-12.png";

// Same order as the gallery on the original site.
export const galleryImages = [
  gallery01,
  gallery02,
  gallery03,
  gallery04,
  gallery05,
  gallery06,
  gallery07,
  gallery08,
  gallery09,
  gallery10,
  gallery11,
  gallery12,
].map((src, index) => ({
  src,
  alt: `Archesis screenshot ${index + 1}`,
}));
