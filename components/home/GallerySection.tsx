import { ArrowUpRight } from "lucide-react";
import { images } from "@/data/homeData";
import { ImageCard } from "@/components/ui/ImageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const galleryColumns = [
  [
    { src: images.gallery1, alt: "Beautiful mountain landscape" },
    { src: images.bali, alt: "Bali coastline" },
  ],
  [
    { src: images.gallery2, alt: "Snowy mountain scenery" },
    { src: images.switzerland, alt: "Swiss Alps" },
  ],
  [
    { src: images.gallery3, alt: "Beautiful ocean coast" },
    { src: images.maldives, alt: "Maldives island" },
  ],
  [
    { src: images.gallery4, alt: "Beautiful nature destination" },
    { src: images.thailand, alt: "Thailand temple" },
  ],
  [
    { src: images.gallery5, alt: "Tropical beach destination" },
    { src: images.dubai, alt: "Dubai skyline" },
  ],
];

export function GallerySection() {
  return (
    <section
      id="gallery"
      className="bg-brand-paper py-14 text-brand-deep lg:py-20"
    >
      <div className="mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-20">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="POSTCARDS FROM THE WORLD"
            title="A glimpse of what's waiting."
            description="A collection of places, people and moments that make us fall in love with travelling."
            centered={false}
          />
          <Button
            href="#contact"
            variant="secondary"
            surface="light"
            size="md"
            className="shrink-0"
          >
            Start your own story <ArrowUpRight size={18} />
          </Button>
        </div>

        <div className="overflow-hidden rounded-2xl">
          <div className="animate-marquee-ltr flex w-max gap-4">
            {[...galleryColumns, ...galleryColumns].map((column, colIdx) => (
              <div
                key={colIdx}
                className="flex w-64 shrink-0 flex-col gap-4 sm:w-72"
              >
                {column.map((item, idx) => (
                  <div
                    key={idx}
                    className="image-zoom relative h-44 w-full overflow-hidden rounded-2xl"
                  >
                    <ImageCard src={item.src} alt={item.alt} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
