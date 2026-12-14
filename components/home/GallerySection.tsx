import { ArrowUpRight } from "lucide-react";
import { images } from "@/data/homeData";
import { ImageCard } from "@/components/ui/ImageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const col1 = [
  { src: images.gallery1, alt: "Beautiful mountain landscape" },
  { src: images.bali, alt: "Bali coastline" },
  { src: images.gallery4, alt: "Beautiful nature destination" },
];

const col2 = [
  { src: images.gallery2, alt: "Snowy mountain scenery" },
  { src: images.switzerland, alt: "Swiss Alps" },
  { src: images.gallery5, alt: "Tropical beach destination" },
];

const col3 = [
  { src: images.gallery3, alt: "Beautiful ocean coast" },
  { src: images.maldives, alt: "Maldives island" },
  { src: images.thailand, alt: "Thailand temple" },
];

export function GallerySection() {
  return (
    <section id="gallery" className="py-14 text-white lg:py-20">
      <div className="mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-20">
        <div className="mb-12">
          <SectionHeading
            eyebrow="POSTCARDS FROM THE WORLD"
            title="A glimpse of what's waiting."
            description="A collection of places, people and moments that make us fall in love with travelling."
            light
          />
        </div>

        <div className="relative grid h-[440px] grid-cols-1 gap-4 overflow-hidden rounded-2xl sm:grid-cols-3">
          {/* Column 1 - Up */}
          <div className="overflow-hidden">
            <div className="animate-marquee-up flex flex-col gap-4">
              {[...col1, ...col1].map((item, idx) => (
                <div
                  key={idx}
                  className="image-zoom relative h-56 w-full shrink-0 overflow-hidden rounded-2xl"
                >
                  <ImageCard src={item.src} alt={item.alt} />
                </div>
              ))}
            </div>
          </div>

          {/* Column 2 - Down */}
          <div className="hidden overflow-hidden sm:block">
            <div className="animate-marquee-down flex flex-col gap-4">
              {[...col2, ...col2].map((item, idx) => (
                <div
                  key={idx}
                  className="image-zoom relative h-56 w-full shrink-0 overflow-hidden rounded-2xl"
                >
                  <ImageCard src={item.src} alt={item.alt} />
                </div>
              ))}
            </div>
          </div>

          {/* Column 3 - Up */}
          <div className="hidden overflow-hidden sm:block">
            <div className="animate-marquee-up flex flex-col gap-4">
              {[...col3, ...col3].map((item, idx) => (
                <div
                  key={idx}
                  className="image-zoom relative h-56 w-full shrink-0 overflow-hidden rounded-2xl"
                >
                  <ImageCard src={item.src} alt={item.alt} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="#contact" variant="secondary" surface="dark" size="md">
            Start your own story <ArrowUpRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}
